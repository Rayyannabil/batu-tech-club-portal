"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { t, tError } from "@/lib/text";
import Alert from "@/components/ui/Alert";
import DemoNotice from "@/components/ui/DemoNotice";
import FormField from "@/components/ui/FormField";
import SocialLinks from "@/components/ui/SocialLinks";
import club from "@/data/club";
import { sendMessage } from "@/lib/db";
import { useForm } from "@/lib/useForm";
import { email, maxLength, minLength, required } from "@/lib/validation";

const SUBJECTS = ["general", "joining", "events", "partnership", "other"];

const schema = {
  name: [required(), minLength(3)],
  email: [required(), email()],
  subject: [required()],
  message: [required(), minLength(10), maxLength(1000)],
};

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function ContactView() {
  const form = useForm(emptyForm, schema);
  const [sentTo, setSentTo] = useState(null); // name of the sender after success
  const [submitError, setSubmitError] = useState(null);

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await sendMessage({ ...values, name: values.name.trim(), message: values.message.trim() });
      setSentTo(values.name.trim());
      form.reset();
    } catch (error) {
      setSubmitError(error.code ?? "errors.generic");
    }
  });

  const info = [
    { Icon: Mail, label: t("contact.email"), value: club.email, href: `mailto:${club.email}` },
    {
      Icon: Phone,
      label: t("contact.phone"),
      value: club.phone,
      href: `tel:${club.phone.replace(/\s/g, "")}`,
    },
    { Icon: MapPin, label: t("contact.address"), value: t("contact.addressValue") },
    { Icon: Clock, label: t("contact.hours"), value: t("contact.hoursValue") },
  ];

  return (
    <>
      <PageHero title={t("contact.title")} subtitle={t("contact.subtitle")} crumbs={[{ label: t("nav.contact") }]} />

      <section className="section section-tight">
        <div className="container contact-layout">
          <aside className="contact-info">
            <div className="card side-card">
              <h2>{t("contact.infoTitle")}</h2>
              <ul className="info-list">
                {info.map(({ Icon, label, value, href }) => (
                  <li key={label}>
                    <Icon size={18} aria-hidden="true" />
                    <div>
                      <small>{label}</small>
                      {href ? <a href={href}>{value}</a> : <strong>{value}</strong>}
                    </div>
                  </li>
                ))}
              </ul>
              <SocialLinks links={club.social} />
            </div>

            <div className="card side-card side-hint">
              <p>{t("contact.faqHint")}</p>
              <Link href="/faq" className="btn btn-outline btn-sm">
                {t("contact.faqLink")}
              </Link>
            </div>
          </aside>

          <div>
            {sentTo ? (
              <div className="card success-card" role="status">
                <span className="success-icon">
                  <CircleCheck size={40} aria-hidden="true" />
                </span>
                <h2>{t("contact.successTitle")}</h2>
                <p>{t("contact.successText", { name: sentTo })}</p>
                <button type="button" className="btn btn-outline" onClick={() => setSentTo(null)}>
                  {t("contact.sendAnother")}
                </button>
              </div>
            ) : (
              <form className="card form-card" onSubmit={onSubmit} noValidate>
                <h2>{t("contact.formTitle")}</h2>
                <DemoNotice />
                {submitError && <Alert type="error">{tError(submitError)}</Alert>}

                <div className="form-grid">
                  <FormField label={t("contact.fields.name")} name="name" error={form.errors.name} required>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder={t("contact.placeholders.name")}
                      {...form.field("name")}
                    />
                  </FormField>
                  <FormField label={t("contact.fields.email")} name="email" error={form.errors.email} required>
                    <input
                      type="email"
                      autoComplete="email"

                      placeholder={t("contact.placeholders.email")}
                      {...form.field("email")}
                    />
                  </FormField>
                </div>
                <FormField label={t("contact.fields.subject")} name="subject" error={form.errors.subject} required>
                  <select {...form.field("subject")}>
                    <option value="">{t("contact.selectSubject")}</option>
                    {SUBJECTS.map((key) => (
                      <option key={key} value={key}>
                        {t(`contact.subjects.${key}`)}
                      </option>
                    ))}
                  </select>
                </FormField>
                <FormField
                  label={t("contact.fields.message")}
                  name="message"
                  error={form.errors.message}
                  hint={`${form.values.message.length} / 1000`}
                  required
                >
                  <textarea rows={6} placeholder={t("contact.placeholders.message")} {...form.field("message")} />
                </FormField>

                <button type="submit" className="btn btn-primary btn-lg" disabled={form.submitting}>
                  {form.submitting ? t("contact.submitting") : t("contact.submit")}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="container">
          <div className="map-card card">
            <iframe
              title={t("contact.map")}
              src="https://www.google.com/maps?q=Borg+El+Arab+Technological+University&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
