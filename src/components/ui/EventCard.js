"use client";

import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { formatDate, formatNumber, t } from "@/lib/text";
import { seatsLeft } from "@/lib/events";
import { asset } from "@/lib/utils";

/** Card used in event lists. `past` greys out the card and hides seat info. */
export default function EventCard({ event, past = false }) {
  const left = seatsLeft(event);
  const start = new Date(event.start);

  return (
    <article className={`card event-card${past ? " is-past" : ""}`}>
      <Link href={`/events/${event.id}`} className="card-media" tabIndex={-1} aria-hidden="true">
        <img src={asset(event.image)} alt="" loading="lazy" />
        <span className="date-badge">
          <strong>{formatDate(start, { day: "numeric" })}</strong>
          <small>{formatDate(start, { month: "short" })}</small>
        </span>
      </Link>

      <div className="card-body">
        <span className={`badge badge-${event.category}`}>{t(`events.categories.${event.category}`)}</span>
        <h3 className="card-title">
          <Link href={`/events/${event.id}`}>{event.title}</Link>
        </h3>
        <p className="card-text">{event.summary}</p>

        <ul className="meta-list">
          <li>
            <CalendarDays size={16} aria-hidden="true" />
            {formatDate(event.start, {
              weekday: "short",
              day: "numeric",
              month: "short",
              hour: "numeric",
              minute: "2-digit",
            })}
          </li>
          <li>
            <MapPin size={16} aria-hidden="true" />
            {event.location}
          </li>
        </ul>
      </div>

      <div className="card-footer">
        {past ? (
          <span className="muted">{t("events.ended")}</span>
        ) : (
          <span className={`seats${left <= 5 ? " is-low" : ""}`}>
            <Users size={16} aria-hidden="true" />
            {t("common.seatsLeft", { n: formatNumber(left) })}
          </span>
        )}
        <Link href={`/events/${event.id}`} className="link-arrow">
          {t("common.details")}
        </Link>
      </div>
    </article>
  );
}
