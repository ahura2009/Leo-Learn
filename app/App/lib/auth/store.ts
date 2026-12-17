"use client";

import {
  AuthApiError,
  type AuthUser,
  type Challenge,
  type ChallengePurpose,
} from "./types";
import { isPasswordValid } from "./validation";

/* انبار محلی احراز هویت — جایگزین سبکِ سرور auth برای اپ موبایل.
   حساب‌ها، چالش‌های کد تأیید و نشست فقط در localStorage همین مرورگر
   می‌مانند؛ هیچ درخواستی به سرور نمی‌رود. رمز فقط به شکل هش SHA-256
   (با شمارهٔ موبایل به‌عنوان نمک) ذخیره می‌شود و چون پیامکی در کار
   نیست، کد تأیید برای نمایش در صفحهٔ تأیید از همین‌جا خوانده می‌شود. */

export type AuthSession = {
  userId: string;
  signedInAt: string;
};

type StoredAccount = {
  id: string;
  name: string;
  phone: string;
  /** null یعنی حساب بدون رمز ساخته شده و باید از مسیر بازیابی رمز عبور کند */
  passwordHash: string | null;
  /** بعد از ثبت‌نام روشن است تا صفحهٔ ساخت رمز یک بار باز شود */
  passwordPromptPending?: boolean;
  createdAt: string;
};

type StoredChallenge = {
  id: string;
  purpose: ChallengePurpose;
  phone: string;
  name: string | null;
  code: string;
  expiresAt: number;
  lastSentAt: number;
  attemptsLeft: number;
};

export const ACCOUNTS_KEY = "leo-learn:auth:accounts:v1";
export const CHALLENGES_KEY = "leo-learn:auth:challenges:v1";
export const SESSION_KEY = "leo-learn:auth:session:v1";

const OTP_LENGTH = 6;
const OTP_TTL_MS = 5 * 60 * 1000;
const RESEND_COOLDOWN_SECONDS = 60;
const MAX_ATTEMPTS = 5;

/* ---------- خواندن و نوشتن با حافظهٔ پشتیبان ---------- */

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* حافظه در دسترس نیست؛ نسخهٔ درون‌حافظه سر جایش می‌ماند */
  }
}

let accounts: StoredAccount[] | null = null;
let challenges: Record<string, StoredChallenge> | null = null;
let session: AuthSession | null | undefined;
let sessionLoaded = false;
const sessionListeners = new Set<() => void>();

function ensureAccounts(): StoredAccount[] {
  if (!accounts) {
    const stored = readJson<StoredAccount[]>(ACCOUNTS_KEY, []);
    accounts = Array.isArray(stored) ? stored.filter(isAccount) : [];
  }
  return accounts;
}

function saveAccounts(next: StoredAccount[]) {
  accounts = next;
  writeJson(ACCOUNTS_KEY, next);
}

function ensureChallenges(): Record<string, StoredChallenge> {
  if (!challenges) {
    const stored = readJson<Record<string, StoredChallenge>>(CHALLENGES_KEY, {});
    challenges = stored && typeof stored === "object" ? stored : {};
  }
  return challenges;
}

function saveChallenge(challenge: StoredChallenge) {
  const all = ensureChallenges();
  all[challenge.id] = challenge;
  writeJson(CHALLENGES_KEY, all);
}

function deleteChallenge(id: string) {
  const all = ensureChallenges();
  delete all[id];
  writeJson(CHALLENGES_KEY, all);
}

function isAccount(value: unknown): value is StoredAccount {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<StoredAccount>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.phone === "string" &&
    (typeof item.passwordHash === "string" || item.passwordHash === null) &&
    (item.passwordPromptPending === undefined ||
      typeof item.passwordPromptPending === "boolean") &&
    typeof item.createdAt === "string"
  );
}

/* ---------- ابزارهای کمکی ---------- */

function randomId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch {
    /* پشتیبان زیر */
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function randomCode(): string {
  try {
    const values = new Uint32Array(1);
    crypto.getRandomValues(values);
    return String(values[0] % 1_000_000).padStart(OTP_LENGTH, "0");
  } catch {
    return String(Math.floor(Math.random() * 1_000_000)).padStart(OTP_LENGTH, "0");
  }
}

async function hashSecret(phone: string, password: string): Promise<string> {
  const input = `leo-learn:${phone}:${password}`;
  try {
    if (typeof crypto !== "undefined" && crypto.subtle) {
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(input),
      );
      return Array.from(new Uint8Array(digest), (b) =>
        b.toString(16).padStart(2, "0"),
      ).join("");
    }
  } catch {
    /* پشتیبان زیر */
  }

  /* پشتیبان ساده برای محیط‌هایی که Web Crypto ندارند */
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, "0")}${(h1 >>> 0).toString(16).padStart(8, "0")}`;
}

function userFrom(account: StoredAccount): AuthUser {
  return {
    id: account.id,
    phone: account.phone,
    name: account.name,
    createdAt: account.createdAt,
  };
}

function toPublicChallenge(challenge: StoredChallenge): Challenge {
  return {
    challengeId: challenge.id,
    purpose: challenge.purpose,
    phone: challenge.phone,
    expiresAt: new Date(challenge.expiresAt).toISOString(),
    resendAfterSeconds: RESEND_COOLDOWN_SECONDS,
    codeLength: OTP_LENGTH,
  };
}

function newChallenge(
  purpose: ChallengePurpose,
  phone: string,
  name: string | null,
): StoredChallenge {
  const now = Date.now();
  return {
    id: randomId(),
    purpose,
    phone,
    name,
    code: randomCode(),
    expiresAt: now + OTP_TTL_MS,
    lastSentAt: now,
    attemptsLeft: MAX_ATTEMPTS,
  };
}

function openChallenge(challengeId: string, purpose: ChallengePurpose): StoredChallenge {
  const challenge = ensureChallenges()[challengeId];
  if (!challenge || challenge.purpose !== purpose) {
    throw new AuthApiError("CHALLENGE_NOT_FOUND");
  }
  if (challenge.expiresAt < Date.now()) {
    deleteChallenge(challenge.id);
    throw new AuthApiError("CODE_EXPIRED");
  }
  if (challenge.attemptsLeft <= 0) throw new AuthApiError("TOO_MANY_ATTEMPTS");
  return challenge;
}

function checkCode(challenge: StoredChallenge, code: string) {
  if (challenge.code !== code) {
    challenge.attemptsLeft = Math.max(0, challenge.attemptsLeft - 1);
    saveChallenge(challenge);
    throw new AuthApiError("CODE_INVALID", { attemptsLeft: challenge.attemptsLeft });
  }
}

/* ---------- نشست ---------- */

function emitSession() {
  for (const listener of sessionListeners) listener();
}

function ensureSession(): AuthSession | null {
  if (sessionLoaded) return session ?? null;
  sessionLoaded = true;
  const stored = readJson<AuthSession | null>(SESSION_KEY, null);
  session =
    stored && typeof stored.userId === "string" && typeof stored.signedInAt === "string"
      ? stored
      : null;
  return session;
}

function startSession(account: StoredAccount) {
  session = { userId: account.id, signedInAt: new Date().toISOString() };
  sessionLoaded = true;
  writeJson(SESSION_KEY, session);
  emitSession();
}

export function subscribeSession(onChange: () => void): () => void {
  sessionListeners.add(onChange);
  return () => {
    sessionListeners.delete(onChange);
  };
}

export function getSession(): AuthSession | null {
  return ensureSession();
}

export function getSessionServerSnapshot(): null {
  return null;
}

export function getCurrentUser(): AuthUser | null {
  const current = ensureSession();
  if (!current) return null;
  const account = ensureAccounts().find((item) => item.id === current.userId);
  return account ? userFrom(account) : null;
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== SESSION_KEY) return;
    sessionLoaded = false;
    ensureSession();
    emitSession();
  });
}

/* ---------- کنش‌ها ---------- */

export async function startSignUp(input: {
  name: string;
  phone: string;
}): Promise<Challenge> {
  if (ensureAccounts().some((account) => account.phone === input.phone)) {
    throw new AuthApiError("PHONE_TAKEN");
  }
  const challenge = newChallenge("signup", input.phone, input.name.trim());
  saveChallenge(challenge);
  return toPublicChallenge(challenge);
}

export async function verifySignUp(input: {
  challengeId: string;
  code: string;
}): Promise<AuthUser> {
  const challenge = openChallenge(input.challengeId, "signup");
  checkCode(challenge, input.code);
  deleteChallenge(challenge.id);

  const list = ensureAccounts();
  if (list.some((account) => account.phone === challenge.phone)) {
    throw new AuthApiError("PHONE_TAKEN");
  }

  /* ثبت‌نام بدون رمز است؛ رمز بعداً از مسیر «فراموشی رمز» گذاشته می‌شود. */
  const account: StoredAccount = {
    id: randomId(),
    name: challenge.name ?? "",
    phone: challenge.phone,
    passwordHash: null,
    passwordPromptPending: true,
    createdAt: new Date().toISOString(),
  };
  saveAccounts([...list, account]);
  startSession(account);
  return userFrom(account);
}

export async function signIn(input: {
  phone: string;
  password: string;
}): Promise<AuthUser> {
  const account = ensureAccounts().find((item) => item.phone === input.phone);
  const hash = await hashSecret(input.phone, input.password);
  if (!account || !account.passwordHash || account.passwordHash !== hash) {
    throw new AuthApiError("INVALID_CREDENTIALS");
  }
  startSession(account);
  return userFrom(account);
}

export async function resend(challengeId: string): Promise<Challenge> {
  const challenge = ensureChallenges()[challengeId];
  if (!challenge) throw new AuthApiError("CHALLENGE_NOT_FOUND");

  const now = Date.now();
  const wait = Math.ceil(
    (challenge.lastSentAt + RESEND_COOLDOWN_SECONDS * 1000 - now) / 1000,
  );
  if (wait > 0) {
    throw new AuthApiError("RATE_LIMITED", { retryAfterSeconds: wait });
  }

  challenge.code = randomCode();
  challenge.expiresAt = now + OTP_TTL_MS;
  challenge.lastSentAt = now;
  challenge.attemptsLeft = MAX_ATTEMPTS;
  saveChallenge(challenge);
  return toPublicChallenge(challenge);
}

export async function forgotPassword(phone: string): Promise<Challenge> {
  /* مثل نسخهٔ سروری، برای شمارهٔ ناموجود هم پاسخ یکسان ساخته می‌شود. */
  const challenge = newChallenge("reset", phone, null);
  saveChallenge(challenge);
  return toPublicChallenge(challenge);
}

export async function resetPassword(input: {
  challengeId: string;
  code: string;
  password: string;
}): Promise<AuthUser> {
  const challenge = openChallenge(input.challengeId, "reset");
  checkCode(challenge, input.code);

  const list = ensureAccounts();
  const account = list.find((item) => item.phone === challenge.phone);
  if (!account) {
    deleteChallenge(challenge.id);
    throw new AuthApiError("CHALLENGE_NOT_FOUND");
  }
  if (!isPasswordValid(input.password, challenge.phone)) {
    throw new AuthApiError("PASSWORD_INVALID");
  }

  const passwordHash = await hashSecret(challenge.phone, input.password);
  const updated: StoredAccount = { ...account, passwordHash };
  saveAccounts(list.map((item) => (item.id === account.id ? updated : item)));
  deleteChallenge(challenge.id);
  startSession(updated);
  return userFrom(updated);
}

export async function signOut(): Promise<void> {
  session = null;
  sessionLoaded = true;
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    /* بی‌صدا */
  }
  emitSession();
}

/* ---------- ساخت رمز بعد از ثبت‌نام ---------- */

function currentAccount(): StoredAccount | null {
  const current = ensureSession();
  if (!current) return null;
  return ensureAccounts().find((item) => item.id === current.userId) ?? null;
}

/** آیا بعد از ثبت‌نام باید صفحهٔ ساخت رمز باز شود؟ */
export function needsPasswordPrompt(): boolean {
  const account = currentAccount();
  if (!account || account.passwordHash) return false;
  return account.passwordPromptPending !== false;
}

/** صفحهٔ ساخت رمز باز شده — دیگر خودکار بازش نکن (چه رمز بگذارد چه «بعداً»). */
export function dismissPasswordPrompt(): void {
  const account = currentAccount();
  if (!account || account.passwordPromptPending === false) return;
  saveAccounts(
    ensureAccounts().map((item) =>
      item.id === account.id ? { ...item, passwordPromptPending: false } : item,
    ),
  );
}

/** گذاشتن رمز برای حساب واردشده (کاربر از قبل با نشست ثبت‌نام وارد شده است). */
export async function setPassword(input: { password: string }): Promise<AuthUser> {
  const account = currentAccount();
  if (!account) throw new AuthApiError("NOT_SIGNED_IN");
  if (!isPasswordValid(input.password, account.phone)) {
    throw new AuthApiError("PASSWORD_INVALID");
  }

  const passwordHash = await hashSecret(account.phone, input.password);
  /* رمز فقط تا بسته شدن این نشست در حافظه می‌ماند تا در شیت پروفایل به
     خود کاربر نشان داده شود؛ هیچ‌جا در localStorage ذخیره نمی‌شود. */
  sessionPassword = input.password;
  const updated: StoredAccount = {
    ...account,
    passwordHash,
    passwordPromptPending: false,
  };
  saveAccounts(
    ensureAccounts().map((item) => (item.id === account.id ? updated : item)),
  );
  return userFrom(updated);
}

/* رمزِ ساخته‌شده در همین نشست (فقط حافظه، نه ذخیره‌سازی) */
let sessionPassword: string | null = null;

/** شماره و رمز فعلی برای نمایش در شیت پروفایل؛ رمز فقط در همین نشست. */
export function getCurrentCredentials(): { phone: string; password: string | null } | null {
  if (typeof window === "undefined") return null;
  const account = currentAccount();
  if (!account) return null;
  return { phone: account.phone, password: sessionPassword };
}

/** فقط برای نمایش در نسخهٔ آزمایشی: کد تأییدی که باید پیامک می‌شد. */
export function peekCode(challengeId: string): string | null {
  return ensureChallenges()[challengeId]?.code ?? null;
}
