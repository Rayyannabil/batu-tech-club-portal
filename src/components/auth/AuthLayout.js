"use client";

import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { t } from "@/lib/text";
import DemoNotice from "@/components/ui/DemoNotice";
import { asset } from "@/lib/utils";

/** Two-column layout shared by the Sign in and Create account pages. */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <section className="auth-page">
      <div className="container auth-grid">
        <div className="auth-side">
          <img src={asset("/images/campus.webp")} alt="" className="auth-side-image" />
          <div className="auth-side-content">
            <Link href="/" className="brand brand-light">
              <img src={asset("/logo.svg")} alt="" width="40" height="40" />
              <span className="brand-text">
                <strong>{t("site.name")}</strong>
                <small>{t("site.university")}</small>
              </span>
            </Link>
            <h2>{t("auth.sideTitle")}</h2>
            <ul>
              {t("auth.sidePoints").map((point) => (
                <li key={point}>
                  <CircleCheck size={18} aria-hidden="true" /> {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card auth-card">
          <img src={asset("/logo.svg")} alt="" width="52" height="52" className="auth-logo" />
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          <span className="auth-divider" aria-hidden="true" />
          <DemoNotice />
          {children}
          <p className="auth-footer">{footer}</p>
        </div>
      </div>
    </section>
  );
}
