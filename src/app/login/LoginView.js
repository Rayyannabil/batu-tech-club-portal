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
import { email, required } from "@/lib/validation";

const schema = {
  email: [required(), email()],
  password: [required()],
};

export default function LoginView() {
  const { user, signIn } = useAuth();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const form = useForm({ email: "", password: "" }, schema);
  const [error, setError] = useState(null);

  // Already signed in? Go straight to the destination.
  useEffect(() => {
    if (user) router.replace(next);
  }, [user, next, router]);

  const onSubmit = form.handleSubmit(async (values) => {
    setError(null);
    try {
      await signIn(values);
      router.replace(next);
    } catch (err) {
      setError(err.code ?? "errors.generic");
    }
  });

  return (
    <AuthLayout
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
      footer={
        <>
          {t("auth.noAccount")} <Link href={`/signup?next=${encodeURIComponent(next)}`}>{t("nav.signup")}</Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="auth-form">
        {error && <Alert type="error">{tError(error)}</Alert>}
        <FormField label={t("auth.email")} name="email" error={form.errors.email} required>
          <input type="email" autoComplete="email" {...form.field("email")} />
        </FormField>
        <FormField label={t("auth.password")} name="password" error={form.errors.password} required>
          <PasswordInput autoComplete="current-password" {...form.field("password")} />
        </FormField>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={form.submitting}>
          {form.submitting ? t("auth.loggingIn") : t("auth.loginButton")}
        </button>
      </form>
    </AuthLayout>
  );
}
