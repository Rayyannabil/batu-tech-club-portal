"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, MapPin, Rocket, Trophy, Users } from "lucide-react";
import { formatDate, formatNumber, t } from "@/lib/text";
import Countdown from "@/components/ui/Countdown";
import EventCard from "@/components/ui/EventCard";
import Icon from "@/components/ui/Icon";
import NewsCard from "@/components/ui/NewsCard";
import SectionHeader from "@/components/ui/SectionHeader";
import club from "@/data/club";
import committees from "@/data/committees";
import news from "@/data/news";
import { getUpcoming } from "@/lib/events";
import { useNow } from "@/lib/hooks";
import { asset } from "@/lib/utils";

const WHY_ITEMS = [
  { key: "learn", Icon: BookOpen },
  { key: "build", Icon: Rocket },
  { key: "connect", Icon: Users },
  { key: "compete", Icon: Trophy },
];

export default function HomeView() {
  const now = useNow();
  const upcoming = now ? getUpcoming(now) : [];
  const nextEvent = upcoming[0];
  const latestNews = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  // Split the title around {highlight} so that part can be styled.
  const [before, after] = t("home.title").split("{highlight}");

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{t("home.eyebrow")}</span>
            <h1>
              {before}
              <span className="text-gradient">{t("home.titleHighlight")}</span>
              {after}
            </h1>
            <p className="hero-subtitle">{t("home.subtitle")}</p>
            <div className="hero-actions">
              <Link href="/events" className="btn btn-primary btn-lg">
                {t("home.ctaPrimary")}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/members" className="btn btn-outline btn-lg">
                {t("home.ctaSecondary")}
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <img src={asset("/images/team-laptops.webp")} alt="" className="hero-image" />

            <div className="next-event-card">
              <span className="next-event-label">{t("home.nextEvent")}</span>
              {nextEvent ? (
                <>
                  <Link href={`/events/${nextEvent.id}`} className="next-event-title">
                    {nextEvent.title}
                  </Link>
                  <ul className="meta-list">
                    <li>
                      <CalendarDays size={15} aria-hidden="true" />
                      {formatDate(nextEvent.start, { dateStyle: "medium" })}
                    </li>
                    <li>
                      <MapPin size={15} aria-hidden="true" />
                      {nextEvent.location}
                    </li>
                  </ul>
                  <Countdown target={nextEvent.start} />
                </>
              ) : now ? (
                <p className="muted">{t("dashboard.none")}</p>
              ) : (
                <div className="skeleton skeleton-block" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>
        <svg className="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 80V40C240 0 480 0 720 30s480 50 720 10v40H0Z" />
        </svg>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="container stats-strip" aria-label="Club statistics">
        {club.stats.map((stat) => (
          <div key={stat.key} className="stat">
            <strong>{formatNumber(stat.value)}+</strong>
            <span>{t(`home.stats.${stat.key}`)}</span>
          </div>
        ))}
      </section>

      {/* ---------- Why join ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeader title={t("home.whyTitle")} subtitle={t("home.whySubtitle")} center />
          <div className="grid grid-4">
            {WHY_ITEMS.map(({ key, Icon: ItemIcon }) => (
              <article key={key} className="card feature-card">
                <span className="feature-icon">
                  <ItemIcon size={22} aria-hidden="true" />
                </span>
                <h3>{t(`home.why.${key}.title`)}</h3>
                <p>{t(`home.why.${key}.text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Upcoming events ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHeader
            title={t("home.upcomingTitle")}
            subtitle={t("home.upcomingSubtitle")}
            link="/events"
            linkLabel={t("common.viewAll")}
          />
          <div className="grid grid-3">
            {now
              ? upcoming.slice(0, 3).map((event) => <EventCard key={event.id} event={event} />)
              : [1, 2, 3].map((n) => <div key={n} className="card skeleton skeleton-card" aria-hidden="true" />)}
          </div>
        </div>
      </section>

      {/* ---------- Committees ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeader
            title={t("home.committeesTitle")}
            subtitle={t("home.committeesSubtitle")}
            link="/about"
            linkLabel={t("common.learnMore")}
          />
          <div className="grid grid-3">
            {committees.map((committee) => (
              <article key={committee.id} className="card committee-card">
                <span className="feature-icon">
                  <Icon name={committee.icon} />
                </span>
                <div>
                  <h3>{committee.name}</h3>
                  <p>{committee.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Latest news ---------- */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHeader
            title={t("home.newsTitle")}
            subtitle={t("home.newsSubtitle")}
            link="/news"
            linkLabel={t("common.viewAll")}
          />
          <div className="grid grid-3">
            {latestNews.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>{t("home.ctaTitle")}</h2>
              <p>{t("home.ctaText")}</p>
            </div>
            <Link href="/register" className="btn btn-accent btn-lg">
              {t("home.ctaButton")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
