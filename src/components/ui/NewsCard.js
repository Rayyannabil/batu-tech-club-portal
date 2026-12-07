"use client";

import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { formatDate, formatNumber, t } from "@/lib/text";
import { asset } from "@/lib/utils";

export default function NewsCard({ article, featured = false }) {
  return (
    <article className={`card news-card${featured ? " is-featured" : ""}`}>
      <Link href={`/news/${article.slug}`} className="card-media" tabIndex={-1} aria-hidden="true">
        <img src={asset(article.image)} alt="" loading="lazy" />
      </Link>
      <div className="card-body">
        <div className="news-meta">
          <span className={`badge badge-${article.category}`}>{t(`news.categories.${article.category}`)}</span>
          {featured && <span className="badge badge-accent">{t("news.featured")}</span>}
        </div>
        <h3 className="card-title">
          <Link href={`/news/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="card-text">{article.excerpt}</p>
        <ul className="meta-list meta-inline">
          <li>
            <CalendarDays size={15} aria-hidden="true" />
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </li>
          <li>
            <Clock size={15} aria-hidden="true" />
            {t("common.minRead", { n: formatNumber(article.readMinutes) })}
          </li>
        </ul>
      </div>
    </article>
  );
}
