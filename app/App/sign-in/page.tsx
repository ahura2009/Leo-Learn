"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthScreen, AuthHeading } from "../components/auth/AuthScreen";
import { AuthBanner } from "../components/auth/AuthBanner";
import { PhoneField } from "../components/auth/PhoneField";
import { PasswordField } from "../components/auth/PasswordField";
import { SubmitButton, BackLink } from "../components/auth/ui-kit";
import { signIn } from "../lib/auth/store";
import { messageFor } from "../lib/auth/types";
import { usePhoneField } from "../lib/auth/usePhoneField";
import { useSignedInRedirect } from "../lib/auth/useSignedInRedirect";
import styles from "../components/auth/auth.module.css";

export default function SignInPage() {
  const router = useRouter();
  useSignedInRedirect();

  const phone = usePhoneField();
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ phone?: string; password?: string }>(
    {},
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: typeof errors = {};
    if (!phone.national.trim()) {
      nextErrors.phone = "شمارهٔ موبایل را وارد کن.";
    } else if (!phone.result.ok) {
      nextErrors.phone = "این شماره معتبر نیست. کد کشور و شماره را بررسی کن.";
    }
    if (!password) nextErrors.password = "رمز عبور را وارد کن.";

    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length > 0 || !phone.result.ok) return;

    setSubmitting(true);
    try {
      await signIn({ phone: phone.result.e164, password });
      router.replace("/App");
    } catch (caught) {
      setFormError(messageFor(caught));
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen>
      <BackLink />
      <AuthHeading title="ورود" />
      <form className={styles.form} onSubmit={submit} noValidate>
        <PhoneField
          national={phone.national}
          onNationalChange={(value) => {
            phone.setNational(value);
            if (errors.phone) {
              setErrors((current) => ({ ...current, phone: undefined }));
            }
          }}
          error={errors.phone}
          disabled={submitting}
          autoFocus
        />

        <PasswordField
          value={password}
          onChange={(value) => {
            setPassword(value);
            if (errors.password) setErrors((current) => ({ ...current, password: undefined }));
          }}
          label="رمز عبور"
          autoComplete="current-password"
          error={errors.password}
          disabled={submitting}
        />

        <div className={styles.linksRow}>
          <Link href="/App/forgot-password" className={styles.linkInline}>
            رمز عبور را فراموش کردی؟
          </Link>
        </div>

        {formError ? <AuthBanner variant="error">{formError}</AuthBanner> : null}

        <SubmitButton pending={submitting}>
          {submitting ? "در حال ورود…" : "ورود"}
        </SubmitButton>
      </form>

      <p className={styles.footerText}>
        حساب نداری؟{" "}
        <Link href="/App/sign-up" className={styles.linkInline}>
          ثبت‌نام کن
        </Link>
      </p>
    </AuthScreen>
  );
}
