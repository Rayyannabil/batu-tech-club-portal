"use client";

import Link from "next/link";
import { Eye, Quote, Target } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { formatNumber, t } from "@/lib/text";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";
import SectionHeader from "@/components/ui/SectionHeader";
import club from "@/data/club";
import committees from "@/data/committees";
import { asset } from "@/lib/utils";

export default function AboutView() {
  return (
    <>
      <PageHero title={t("about.title")} subtitle={t("about.subtitle")} crumbs={[{ label: t("nav.about") }]} />

      {/* Story */}
      <section className="section">
        <div className="container split">
          <div>
            <h2>{t("about.storyTitle")}</h2>
            {club.story.map((paragraph) => (
              <p key={paragraph.slice(0, 20)} className="lead-text">
                {paragraph}
              </p>
            ))}
            <div className="mini-stats">
              {club.stats.slice(0, 3).map((stat) => (
                <div key={stat.key}>
                  <strong>{formatNumber(stat.value)}+</strong>
                  <span>{t(`home.stats.${stat.key}`)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="image-stack">
            <img src={asset("/images/study-group.webp")} alt="" />
            <img src={asset("/images/campus.webp")} alt="" />
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section section-tinted">
        <div className="container grid grid-2">
          <article className="card statement-card">
            <span className="feature-icon">
              <Target size={22} aria-hidden="true" />
            </span>
            <h2>{t("about.missionTitle")}</h2>
            <p>{club.mission}</p>
          </article>
          <article className="card statement-card">
            <span className="feature-icon">
              <Eye size={22} aria-hidden="true" />
            </span>
            <h2>{t("about.visionTitle")}</h2>
            <p>{club.vision}</p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <SectionHeader title={t("about.valuesTitle")} center />
          <div className="grid grid-4">
            {club.values.map((value) => (
              <article key={value.icon} className="card feature-card">
                <span className="feature-icon">
                  <Icon name={value.icon} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section-tinted">
        <div className="container">
          <SectionHeader title={t("about.timelineTitle")} center />
          <ol className="timeline">
            {club.timeline.map((item) => (
              <li key={item.year} className="timeline-item">
                <span className="timeline-year">{formatNumber(Number(item.year), { useGrouping: false })}</span>
                <div className="card timeline-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Committees */}
      <section className="section">
        <div className="container">
          <SectionHeader title={t("about.committeesTitle")} subtitle={t("about.committeesSubtitle")} />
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

      {/* Advisor */}
      <section className="section section-tinted">
        <div className="container">
          <figure className="card advisor-card">
            <Quote size={36} className="advisor-quote-icon" aria-hidden="true" />
            <blockquote>{club.advisor.quote}</blockquote>
            <figcaption>
              <Avatar name={club.advisor.name} size={56} />
              <div>
                <span className="eyebrow-sm">{t("about.advisorTitle")}</span>
                <strong>{club.advisor.name}</strong>
                <small>{club.advisor.role}</small>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>{t("about.joinTitle")}</h2>
              <p>{t("about.joinText")}</p>
            </div>
            <Link href="/events" className="btn btn-accent btn-lg">
              {t("home.ctaPrimary")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
