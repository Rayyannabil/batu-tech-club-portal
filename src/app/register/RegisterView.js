"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, CircleCheck, Clock, LogIn, MapPin, Users } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { useAuth } from "@/components/providers/AuthProvider";
import { formatDate, formatNumber, t, tError } from "@/lib/text";
import Alert from "@/components/ui/Alert";
import DemoNotice from "@/components/ui/DemoNotice";
import FormField from "@/components/ui/FormField";
import { createRegistration } from "@/lib/db";
import { getEvent, getUpcoming, seatsLeft } from "@/lib/events";
import { useForm } from "@/lib/useForm";
import { useNow } from "@/lib/hooks";
import { asset } from "@/lib/utils";
import { email, maxLength, minLength, phone, required, studentId } from "@/lib/validation";

const DEPARTMENTS = ["it", "mechatronics", "energy", "autotronics", "other"];
const LEVELS = [1, 2, 3, 4];

// Validation rules for each field (see lib/validation.js).
const schema = {
  fullName: [required(), minLength(3)],
  studentId: [required(), studentId()],
  email: [required(), email()],
  phone: [required(), phone()],
  department: [required()],
  level: [required()],
  eventId: [required()],
  notes: [maxLength(500)],
  agree: [required()],
};

const emptyForm = {
  fullName: "",
  studentId: "",
  email: "",
  phone: "",
  department: "",
  level: "",
  eventId: "",
  notes: "",
  agree: false,
};

export default function RegisterView() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const now = useNow();

  const openEvents = now ? getUpcoming(now).filter((event) => seatsLeft(event) > 0) : [];
  const preselected = searchParams.get("event") ?? "";

  const form = useForm({ ...emptyForm, eventId: preselected }, schema);
  const [submitError, setSubmitError] = useState(null);
  const [success, setSuccess] = useState(null); // the saved registration

  // Pre-fill name and email for signed-in users.
  useEffect(() => {
    if (!user) return;
    form.setValues((values) => ({
      ...values,
      fullName: values.fullName || user.name,
      email: values.email || user.email,
    }));
  }, [user]);

  const selectedEvent = getEvent(form.values.eventId);

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    if (!openEvents.some((e) => e.id === values.eventId)) {
      setSubmitError("register.errors.closed");
      return;
    }
    try {
      const event = getEvent(values.eventId);
      const saved = await createRegistration(
        {
          fullName: values.fullName.trim(),
          studentId: values.studentId.trim(),
          email: values.email,
          phone: values.phone.replace(/[\s-]/g, ""),
          department: values.department,
          level: Number(values.level),
          eventId: event.id,
          eventTitle: event.title,
          eventStart: event.start,
          notes: values.notes.trim(),
        },
        user,
      );
      setSuccess(saved);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(error.code ?? "errors.generic");
    }
  });

  function startOver() {
    setSuccess(null);
    form.reset({ ...emptyForm, fullName: user?.name ?? "", email: user?.email ?? "" });
  }

  return (
    <>
      <PageHero title={t("register.title")} subtitle={t("register.subtitle")} crumbs={[{ label: t("nav.register") }]} />

      <section className="section section-tight">
        <div className="container details-layout">
          <div className="details-main">
            {success ? (
              /* ---------- Success message ---------- */
              <div className="card success-card" role="status">
                <span className="success-icon">
                  <CircleCheck size={40} aria-hidden="true" />
                </span>
                <h2>{t("register.successTitle")}</h2>
                <p>{t("register.successText", { event: getEvent(success.eventId)?.title })}</p>
                <div className="reference">
                  <small>{t("register.reference")}</small>
                  <strong>{success.reference}</strong>
                </div>
                <div className="success-actions">
                  <button type="button" className="btn btn-outline" onClick={startOver}>
                    {t("register.registerAnother")}
                  </button>
                  {user && (
                    <Link href="/dashboard" className="btn btn-primary">
                      {t("register.goDashboard")}
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              /* ---------- Registration form ---------- */
              <form className="card form-card" onSubmit={onSubmit} noValidate>
                <DemoNotice />
                {submitError && <Alert type="error">{tError(submitError)}</Alert>}

                <fieldset>
                  <legend>{t("register.eventSection")}</legend>
                  <FormField label={t("register.fields.eventId")} name="eventId" error={form.errors.eventId} required>
                    <select {...form.field("eventId")}>
                      <option value="">{t("register.selectEvent")}</option>
                      {openEvents.map((event) => (
                        <option key={event.id} value={event.id}>
                          {event.title} — {formatDate(event.start)}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </fieldset>

                <fieldset>
                  <legend>{t("register.personal")}</legend>
                  <div className="form-grid">
                    <FormField
                      label={t("register.fields.fullName")}
                      name="fullName"
                      error={form.errors.fullName}
                      required
                    >
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder={t("register.placeholders.fullName")}
                        {...form.field("fullName")}
                      />
                    </FormField>
                    <FormField label={t("register.fields.email")} name="email" error={form.errors.email} required>
                      <input
                        type="email"
                        autoComplete="email"

                        placeholder={t("register.placeholders.email")}
                        {...form.field("email")}
                      />
                    </FormField>
                    <FormField label={t("register.fields.phone")} name="phone" error={form.errors.phone} required>
                      <input
                        type="tel"
                        autoComplete="tel"
                        inputMode="numeric"

                        placeholder={t("register.placeholders.phone")}
                        {...form.field("phone")}
                      />
                    </FormField>
                  </div>
                </fieldset>

                <fieldset>
                  <legend>{t("register.academic")}</legend>
                  <div className="form-grid">
                    <FormField
                      label={t("register.fields.studentId")}
                      name="studentId"
                      error={form.errors.studentId}
                      required
                    >
                      <input
                        type="text"
                        inputMode="numeric"

                        placeholder={t("register.placeholders.studentId")}
                        {...form.field("studentId")}
                      />
                    </FormField>
                    <FormField
                      label={t("register.fields.department")}
                      name="department"
                      error={form.errors.department}
                      required
                    >
                      <select {...form.field("department")}>
                        <option value="">{t("register.selectDepartment")}</option>
                        {DEPARTMENTS.map((key) => (
                          <option key={key} value={key}>
                            {t(`register.departments.${key}`)}
                          </option>
                        ))}
                      </select>
                    </FormField>
                    <FormField label={t("register.fields.level")} name="level" error={form.errors.level} required>
                      <select {...form.field("level")}>
                        <option value="">{t("register.selectLevel")}</option>
                        {LEVELS.map((n) => (
                          <option key={n} value={n}>
                            {t("register.levelOption", { n: formatNumber(n) })}
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </div>
                  <FormField label={t("register.fields.notes")} name="notes" error={form.errors.notes}>
                    <textarea rows={4} placeholder={t("register.placeholders.notes")} {...form.field("notes")} />
                  </FormField>
                </fieldset>

                <div className={`checkbox-field${form.errors.agree ? " has-error" : ""}`}>
                  <input
                    type="checkbox"
                    id="field-agree"
                    {...form.field("agree")}
                    aria-describedby={form.errors.agree ? "field-agree-error" : undefined}
                    required
                  />
                  <label htmlFor="field-agree">
                    {t("register.fields.agree")} <span className="req">*</span>
                  </label>
                  {form.errors.agree && (
                    <p id="field-agree-error" className="field-error" role="alert">
                      {tError(form.errors.agree)}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={form.submitting}>
                  {form.submitting ? t("register.submitting") : t("register.submit")}
                </button>
              </form>
            )}
          </div>

          {/* ---------- Sidebar: event summary ---------- */}
          <aside className="details-side">
            <div className="card side-card">
              <h2>{t("register.summary")}</h2>
              {selectedEvent ? (
                <div className="summary">
                  <img src={asset(selectedEvent.image)} alt="" />
                  <h3>{selectedEvent.title}</h3>
                  <ul className="meta-list">
                    <li>
                      <CalendarDays size={16} aria-hidden="true" />
                      {formatDate(selectedEvent.start, { weekday: "long", day: "numeric", month: "long" })}
                    </li>
                    <li>
                      <Clock size={16} aria-hidden="true" />
                      {formatDate(selectedEvent.start, { hour: "numeric", minute: "2-digit" })}
                    </li>
                    <li>
                      <MapPin size={16} aria-hidden="true" />
                      {selectedEvent.location}
                    </li>
                    <li>
                      <Users size={16} aria-hidden="true" />
                      {t("common.seatsLeft", { n: formatNumber(seatsLeft(selectedEvent)) })}
                    </li>
                  </ul>
                </div>
              ) : (
                <p className="muted">{t("register.noEvent")}</p>
              )}
            </div>

            <div className="card side-card side-hint">
              {user ? (
                <p>{t("register.signedInAs", { name: user.name })}</p>
              ) : (
                <>
                  <p>{t("register.signInHint")}</p>
                  <Link href="/login?next=/register" className="btn btn-outline btn-sm">
                    <LogIn size={16} aria-hidden="true" /> {t("nav.login")}
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
