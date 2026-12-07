"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, MapPin, Mic, Tag, Users } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { formatDate, formatNumber, t } from "@/lib/text";
import Alert from "@/components/ui/Alert";
import Avatar from "@/components/ui/Avatar";
import EventCard from "@/components/ui/EventCard";
import { getUpcoming, isPast, seatsLeft } from "@/lib/events";
import { useNow } from "@/lib/hooks";
import { asset } from "@/lib/utils";

export default function EventDetailsView({ event }) {
  const now = useNow();
  const ended = now ? isPast(event, now) : false;
  const left = seatsLeft(event);
  const full = left === 0;
  const percent = Math.round((event.registered / event.capacity) * 100);
  const more = now
    ? getUpcoming(now)
        .filter((e) => e.id !== event.id)
        .slice(0, 3)
    : [];

  const timeOptions = { hour: "numeric", minute: "2-digit" };
  const sameDay = formatDate(event.start) === formatDate(event.end);

  return (
    <>
      <PageHero
        title={event.title}
        subtitle={event.summary}
        crumbs={[{ label: t("nav.events"), href: "/events" }, { label: event.title }]}
      >
        <div className="hero-tags">
          <span className={`badge badge-${event.category}`}>{t(`events.categories.${event.category}`)}</span>
          <span className="badge badge-light">{t("common.free")}</span>
        </div>
      </PageHero>

      <section className="section section-tight">
        <div className="container details-layout">
          <article className="details-main">
            <img src={asset(event.image)} alt="" className="details-cover" />

            <div className="card prose-card">
              <h2>{t("events.aboutEvent")}</h2>
              <p>{event.description}</p>

              <h2>{t("events.agenda")}</h2>
              <ol className="agenda">
                {event.agenda.map((item, index) => (
                  <li key={index}>
                    <span className="agenda-time">{item.time}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ol>

              <h2>{t("events.speaker")}</h2>
              <div className="speaker">
                <Avatar name={event.speaker.name} size={52} />
                <div>
                  <strong>{event.speaker.name}</strong>
                  <small>{event.speaker.role}</small>
                </div>
                <Mic size={18} className="speaker-icon" aria-hidden="true" />
              </div>
            </div>

            <Link href="/events" className="link-back">
              <ArrowLeft size={16} aria-hidden="true" /> {t("events.back")}
            </Link>
          </article>

          <aside className="details-side">
            <div className="card side-card">
              <h2>{t("events.info")}</h2>
              <ul className="info-list">
                <li>
                  <CalendarDays size={18} aria-hidden="true" />
                  <div>
                    <small>{t("common.date")}</small>
                    <strong>
                      {formatDate(event.start, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      {!sameDay && ` – ${formatDate(event.end, { day: "numeric", month: "long" })}`}
                    </strong>
                  </div>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <small>{t("common.time")}</small>
                    <strong>
                      {formatDate(event.start, timeOptions)} – {formatDate(event.end, timeOptions)}
                    </strong>
                  </div>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <small>{t("common.location")}</small>
                    <strong>{event.location}</strong>
                  </div>
                </li>
                <li>
                  <Tag size={18} aria-hidden="true" />
                  <div>
                    <small>{t("common.category")}</small>
                    <strong>{t(`events.categories.${event.category}`)}</strong>
                  </div>
                </li>
                <li>
                  <Users size={18} aria-hidden="true" />
                  <div className="grow">
                    <small>{t("events.capacity")}</small>
                    <strong>
                      {formatNumber(event.registered)} / {t("events.seats", { n: formatNumber(event.capacity) })}
                    </strong>
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                </li>
              </ul>

              {ended ? (
                <Alert type="info">
                  <strong>{t("events.ended")}</strong>
                  <br />
                  {t("events.endedText")}
                </Alert>
              ) : full ? (
                <button type="button" className="btn btn-primary btn-block" disabled>
                  {t("common.seatsLeft", { n: formatNumber(0) })}
                </button>
              ) : (
                <Link href={`/register?event=${event.id}`} className="btn btn-primary btn-block btn-lg">
                  {t("common.registerNow")}
                </Link>
              )}
              {!ended && !full && <p className="side-note">{t("common.seatsLeft", { n: formatNumber(left) })}</p>}
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="section section-tinted">
          <div className="container">
            <h2 className="section-title">{t("events.more")}</h2>
            <div className="grid grid-3">
              {more.map((item) => (
                <EventCard key={item.id} event={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
