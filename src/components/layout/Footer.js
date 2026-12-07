"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { t } from "@/lib/text";
import SocialLinks from "@/components/ui/SocialLinks";
import club from "@/data/club";
import { subscribe } from "@/lib/db";
import { footerClub, footerExplore } from "@/lib/navigation";
import { asset } from "@/lib/utils";
import { email as emailRule, required } from "@/lib/validation";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | sending | done

  async function handleSubscribe(event) {
    event.preventDefault();
    const validationError = required()(email) || emailRule()(email);
    setError(validationError);
    if (validationError) return;

    setStatus("sending");
    try {
      await subscribe(email);
      setStatus("done");
      setEmail("");
    } catch (err) {
      setError(err.code);
      setStatus("idle");
    }
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <img src={asset("/logo.svg")} alt="" width="40" height="40" />
            <span className="brand-text">
              <strong>{t("site.name")}</strong>
              <small>{t("site.university")}</small>
            </span>
          </Link>
          <p>{t("footer.about")}</p>
          <SocialLinks links={club.social} />
        </div>

        <nav className="footer-col" aria-label={t("footer.explore")}>
          <h2>{t("footer.explore")}</h2>
          <ul>
            {footerExplore.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{t(`nav.${item.key}`)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label={t("footer.club")}>
          <h2>{t("footer.club")}</h2>
          <ul>
            {footerClub.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{t(`nav.${item.key}`)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-newsletter">
          <h2>{t("footer.newsletterTitle")}</h2>
          <p>{t("footer.newsletterText")}</p>

          {status === "done" ? (
            <p className="newsletter-done" role="status">
              <CheckCircle2 size={18} aria-hidden="true" /> {t("footer.subscribed")}
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                {t("footer.newsletterPlaceholder")}
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("footer.newsletterPlaceholder")}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-error" : undefined}
                required
              />
              <button
                type="submit"
                className="btn btn-accent"
                disabled={status === "sending"}
                aria-label={t("footer.subscribe")}
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          )}
          {error && (
            <p id="newsletter-error" className="field-error">
              {t(error)}
            </p>
          )}

          <ul className="footer-contact">
            <li>
              <Mail size={16} aria-hidden="true" /> <a href={`mailto:${club.email}`}>{club.email}</a>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" /> <a href={`tel:${club.phone.replace(/\s/g, "")}`}>{club.phone}</a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" /> {t("site.university")}
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>{t("footer.rights", { year: new Date().getFullYear() })}</span>
          <span>{t("footer.course")}</span>
        </div>
      </div>
    </footer>
  );
}
