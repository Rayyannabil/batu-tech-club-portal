"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CalendarDays, Check, Clock, Copy, User } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { formatDate, formatNumber, t } from "@/lib/text";
import NewsCard from "@/components/ui/NewsCard";
import news from "@/data/news";
import { asset } from "@/lib/utils";

export default function ArticleView({ article }) {
  const [copied, setCopied] = useState(false);
  const related = news.filter((a) => a.slug !== article.slug).slice(0, 3);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available (e.g. on plain http) */
    }
  }

  return (
    <>
      <PageHero title={article.title} crumbs={[{ label: t("nav.news"), href: "/news" }, { label: article.title }]}>
        <ul className="meta-list meta-inline hero-meta">
          <li>
            <span className={`badge badge-${article.category}`}>{t(`news.categories.${article.category}`)}</span>
          </li>
          <li>
            <CalendarDays size={16} aria-hidden="true" />
            <time dateTime={article.date}>{formatDate(article.date, { dateStyle: "long" })}</time>
          </li>
          <li>
            <Clock size={16} aria-hidden="true" />
            {t("common.minRead", { n: formatNumber(article.readMinutes) })}
          </li>
          <li>
            <User size={16} aria-hidden="true" />
            {t("common.by", { name: article.author })}
          </li>
        </ul>
      </PageHero>

      <section className="section section-tight">
        <div className="container container-narrow">
          <article className="article">
            <img src={asset(article.image)} alt="" className="details-cover" />
            <p className="article-lead">{article.excerpt}</p>
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="article-footer">
              <Link href="/news" className="link-back">
                <ArrowLeft size={16} aria-hidden="true" /> {t("news.back")}
              </Link>
              <button type="button" className="btn btn-outline btn-sm" onClick={copyLink}>
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? t("common.copied") : t("common.copyLink")}
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <h2 className="section-title">{t("news.related")}</h2>
          <div className="grid grid-3">
            {related.map((item) => (
              <NewsCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
