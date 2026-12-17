"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { AuthScreen, AuthHeading } from "../components/auth/AuthScreen";
import { AuthBanner } from "../components/auth/AuthBanner";
import { OtpField } from "../components/auth/OtpField";
import { SubmitButton, useCountdown } from "../components/auth/ui-kit";
import { peekCode, resend, verifySignUp } from "../lib/auth/store";
import {
  clearPending,
  getPendingServerSnapshot,
  getSignupPending,
  savePending,
  subscribePending,
} from "../lib/auth/pending";
import { AuthApiError, messageFor } from "../lib/auth/types";
import { maskPhone } from "../lib/auth/phone";
import { useSignedInRedirect } from "../lib/auth/useSignedInRedirect";
import styles from "../components/auth/auth.module.css";

export default function VerifyPage() {
  const router = useRouter();
  useSignedInRedirect();

  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const busy = useRef(false);
  /** بعد از تأیید موفق، نبودِ چالش نباید کاربر را به ثبت‌نام برگرداند. */
  const finished = useRef(false);

  const pending = useSyncExternalStore(
    subscribePending,
    getSignupPending,
    getPendingServerSnapshot,
  );

  const secondsLeft = useCountdown(pending?.resendAt ?? null);

  useEffect(() => {
    if (pending === null && !finished.current) router.replace("/App/sign-up");
  }, [pending, router]);

  const submitCode = async (value: string) => {
    if (!pending || busy.current) return;
    if (value.length !== pending.challenge.codeLength) {
      setCodeError("کد باید ۶ رقم باشد.");
      return;
    }

    busy.current = true;
    setSubmitting(true);
    setCodeError(null);
    setFormError(null);
    setNotice(null);

    try {
      await verifySignUp({
        challengeId: pending.challenge.challengeId,
        code: value,
      });
      finished.current = true;
      clearPending("signup");
      router.replace("/App");
    } catch (caught) {
      const error =
        caught instanceof AuthApiError ? caught : new AuthApiError("UNKNOWN");

      if (error.code === "CODE_INVALID") {
        setCodeError(
          error.attemptsLeft !== undefined
            ? `کد درست نیست؛ ${error.attemptsLeft} تلاش دیگر باقی مانده است.`
            : "کد واردشده درست نیست.",
        );
      } else if (error.code === "CODE_EXPIRED") {
        setCodeError("این کد منقضی شده است. کد تازه بگیر.");
      } else if (error.code === "TOO_MANY_ATTEMPTS") {
        setCodeError("تعداد تلاش‌های اشتباه زیاد شد. کد تازه بگیر.");
      } else if (error.code === "CHALLENGE_NOT_FOUND") {
        clearPending("signup");
        setCodeError("این درخواست معتبر نیست. از ثبت‌نام دوباره شروع کن.");
      } else {
        setFormError(messageFor(error));
      }

      setCode("");
      busy.current = false;
      setSubmitting(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void submitCode(code);
  };

  const submitResend = async () => {
    if (!pending || secondsLeft > 0 || resending) return;

    setResending(true);
    setFormError(null);
    setCodeError(null);
    setNotice(null);

    try {
      const challenge = await resend(pending.challenge.challengeId);
      savePending({
        challenge,
        resendAt: Date.now() + challenge.resendAfterSeconds * 1000,
      });
      setCode("");
      setNotice("کد تازه ساخته شد.");
    } catch (caught) {
      const error = caught instanceof AuthApiError ? caught : null;
      if (error?.retryAfterSeconds && pending) {
        savePending({
          challenge: pending.challenge,
          resendAt: Date.now() + error.retryAfterSeconds * 1000,
        });
      }
      setFormError(messageFor(caught));
    } finally {
      setResending(false);
    }
  };

  const changePhone = () => {
    clearPending("signup");
    router.push("/App/sign-up");
  };

  if (pending === undefined) {
    return (
      <AuthScreen>
        <p className={styles.hint}>در حال آماده‌سازی…</p>
      </AuthScreen>
    );
  }

  if (pending === null) return null;

  /* در نسخهٔ آزمایشی پیامکی فرستاده نمی‌شود؛ کد ساخته‌شده همین‌جا نشان
     داده می‌شود تا جریان تأیید قابل آزمودن باشد. */
  const demoCode = peekCode(pending.challenge.challengeId);

  return (
    <AuthScreen>
      <AuthHeading title="شماره‌ات را تأیید کن" />

      <form className={styles.form} onSubmit={submit} noValidate>
        <p className={styles.hint}>
          کد {pending.challenge.codeLength} رقمی برای{" "}
          <span dir="ltr">{maskPhone(pending.challenge.phone)}</span> ساخته شد.
        </p>

        {demoCode ? (
          <AuthBanner variant="success">
            نسخهٔ آزمایشی — پیامکی ارسال نمی‌شود. کد تأیید:{" "}
            <span className={styles.demoCode} dir="ltr">
              {demoCode}
            </span>
          </AuthBanner>
        ) : null}

        <OtpField
          value={code}
          onChange={(value) => {
            setCode(value);
            if (codeError) setCodeError(null);
          }}
          length={pending.challenge.codeLength}
          invalid={Boolean(codeError)}
          disabled={submitting}
          autoFocus
          onComplete={(value) => void submitCode(value)}
        />

        {codeError ? (
          <p className={styles.error} role="alert">
            {codeError}
          </p>
        ) : null}

        {notice ? <AuthBanner variant="success">{notice}</AuthBanner> : null}
        {formError ? <AuthBanner variant="error">{formError}</AuthBanner> : null}

        <SubmitButton pending={submitting}>تأیید و ساخت حساب</SubmitButton>

        <div className={styles.resendRow}>
          {secondsLeft > 0 ? (
            <>
              <span>ارسال دوبارهٔ کد تا</span>
              <span className={styles.timer} dir="ltr">
                {Math.floor(secondsLeft / 60)}:
                {String(secondsLeft % 60).padStart(2, "0")}
              </span>
              <span>دیگر</span>
            </>
          ) : (
            <button
              type="button"
              className={styles.resendButton}
              onClick={() => void submitResend()}
              disabled={resending || submitting}
            >
              {resending ? "در حال ارسال…" : "ارسال دوبارهٔ کد"}
            </button>
          )}
        </div>
      </form>

      <div className={`${styles.linksRow} ${styles.linksCenter}`}>
        <button type="button" className={styles.linkButton} onClick={changePhone}>
          شماره را اشتباه وارد کردی؟ تغییر شماره
        </button>
      </div>

      <p className={styles.footerText}>
        حساب داری؟{" "}
        <Link href="/App/sign-in" className={styles.linkInline}>
          وارد شو
        </Link>
      </p>
    </AuthScreen>
  );
}
