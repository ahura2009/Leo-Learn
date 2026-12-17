"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { AuthScreen, AuthHeading } from "../components/auth/AuthScreen";
import { AuthBanner } from "../components/auth/AuthBanner";
import { PasswordField } from "../components/auth/PasswordField";
import { SubmitButton } from "../components/auth/ui-kit";
import {
  dismissPasswordPrompt,
  getCurrentUser,
  getSession,
  getSessionServerSnapshot,
  needsPasswordPrompt,
  setPassword as savePassword,
  subscribeSession,
} from "../lib/auth/store";
import { messageFor } from "../lib/auth/types";
import { isPasswordValid } from "../lib/auth/validation";
import styles from "../components/auth/auth.module.css";

const noopSubscribe = () => () => {};

/** فقط بعد از hydration در کلاینت true می‌شود؛ رندر اولیه با HTML استاتیک یکی می‌ماند. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/* صفحه‌ای که ۱۰ ثانیه بعد از ورودِ کاربر تازه‌ثبت‌نام‌شده به اپ باز می‌شود
   تا برای حسابش رمز عبور بگذارد. فقط با نشست باز می‌شود؛ اگر رمز از قبل
   باشد، به خانهٔ اپ برمی‌گردد. با «فعلاً بعداً» دیگر خودکار باز نمی‌شود. */
export default function SetPasswordPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const session = useSyncExternalStore(
    subscribeSession,
    getSession,
    getSessionServerSnapshot,
  );

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const user = hydrated && session ? getCurrentUser() : null;
  const phone = user && needsPasswordPrompt() ? user.phone : null;

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      router.replace("/App/sign-in");
      return;
    }
    if (!needsPasswordPrompt()) router.replace("/App");
  }, [hydrated, session, router]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting || !phone) return;

    const nextErrors: typeof errors = {};
    if (!password) nextErrors.password = "رمز عبور را وارد کن.";
    else if (!isPasswordValid(password, phone)) {
      nextErrors.password = "رمز باید حداقل ۸ کاراکتر و شامل حرف و رقم باشد.";
    }
    if (!confirm) nextErrors.confirm = "رمز را دوباره وارد کن.";
    else if (confirm !== password) nextErrors.confirm = "دو رمز یکسان نیستند.";

    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await savePassword({ password });
      router.replace("/App");
    } catch (caught) {
      setFormError(messageFor(caught));
      setSubmitting(false);
    }
  };

  const skip = () => {
    dismissPasswordPrompt();
    router.replace("/App");
  };

  if (!phone) {
    return (
      <AuthScreen>
        <p className={styles.hint}>در حال آماده‌سازی…</p>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen>
      <AuthHeading title="رمز عبور بساز" />

      <form className={styles.form} onSubmit={submit} noValidate>
        <p className={styles.hint}>
          حسابت ساخته شد. یک رمز عبور بگذار تا دفعهٔ بعد بتوانی با شماره و رمز
          وارد شوی.
        </p>

        <PasswordField
          value={password}
          onChange={(value) => {
            setPassword(value);
            if (errors.password) setErrors((current) => ({ ...current, password: undefined }));
          }}
          label="رمز عبور"
          autoComplete="new-password"
          showRules
          showStrength
          phone={phone}
          error={errors.password}
          disabled={submitting}
          autoFocus
        />

        <PasswordField
          value={confirm}
          onChange={(value) => {
            setConfirm(value);
            if (errors.confirm) setErrors((current) => ({ ...current, confirm: undefined }));
          }}
          label="تکرار رمز عبور"
          autoComplete="new-password"
          error={errors.confirm}
          disabled={submitting}
        />

        {formError ? <AuthBanner variant="error">{formError}</AuthBanner> : null}

        <SubmitButton pending={submitting}>
          {submitting ? "در حال ذخیره…" : "ذخیرهٔ رمز عبور"}
        </SubmitButton>
      </form>

      <div className={`${styles.linksRow} ${styles.linksCenter}`}>
        <button type="button" className={styles.linkButton} onClick={skip}>
          فعلاً بعداً
        </button>
      </div>
    </AuthScreen>
  );
}
