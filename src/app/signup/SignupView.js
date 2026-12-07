"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import { safeNext } from "@/lib/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { t, tError } from "@/lib/text";
import Alert from "@/components/ui/Alert";
import FormField from "@/components/ui/FormField";
import PasswordInput from "@/components/ui/PasswordInput";
import { useForm } from "@/lib/useForm";
import { email, matches, minLength, required } from "@/lib/validation";

const schema = {
  name: [required(), minLength(3)],
  email: [required(), email()],
  password: [required(), minLength(6)],
  confirmPassword: [required(), matches("password")],
};

export default function SignupView() {
  const { user, signUp } = useAuth();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const form = useForm({ name: "", email: "", password: "", confirmPassword: "" }, schema);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) router.replace(next);
  }, [user, next, router]);

  const onSubmit = form.handleSubmit(async (values) => {
    setError(null);
    try {
      await signUp(values);
      router.replace(next);
    } catch (err) {
      setError(err.code ?? "errors.generic");
    }
  });

  return (
    <AuthLayout
      title={t("auth.signupTitle")}
      subtitle={t("auth.signupSubtitle")}
      footer={
        <>
          {t("auth.haveAccount")} <Link href={`/login?next=${encodeURIComponent(next)}`}>{t("nav.login")}</Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="auth-form">
        {error && <Alert type="error">{tError(error)}</Alert>}
        <FormField label={t("auth.name")} name="name" error={form.errors.name} required>
          <input type="text" autoComplete="name" {...form.field("name")} />
        </FormField>
        <FormField label={t("auth.email")} name="email" error={form.errors.email} required>
          <input type="email" autoComplete="email" {...form.field("email")} />
        </FormField>
        <FormField
          label={t("auth.password")}
          name="password"
          error={form.errors.password}
          hint={t("auth.passwordHint")}
          required
        >
          <PasswordInput autoComplete="new-password" {...form.field("password")} />
        </FormField>
        <FormField
          label={t("auth.confirmPassword")}
          name="confirmPassword"
          error={form.errors.confirmPassword}
          required
        >
          <PasswordInput autoComplete="new-password" {...form.field("confirmPassword")} />
        </FormField>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={form.submitting}>
          {form.submitting ? t("auth.signingUp") : t("auth.signupButton")}
        </button>
      </form>
    </AuthLayout>
  );
}
