"use client";

import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { formatNumber, t } from "@/lib/text";
import EmptyState from "@/components/ui/EmptyState";
import FilterChips from "@/components/ui/FilterChips";
import NewsCard from "@/components/ui/NewsCard";
import SearchInput from "@/components/ui/SearchInput";
import news from "@/data/news";
import { normalize } from "@/lib/utils";

const CATEGORIES = ["all", "announcement", "achievement", "recap"];
const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date));

export default function NewsView() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const search = normalize(query);
  const results = sorted.filter((article) => {
    const matchesCategory = category === "all" || article.category === category;
    const haystack = normalize([article.title, article.excerpt].join(" "));
    return matchesCategory && haystack.includes(search);
  });

  // The featured article gets a large card when no filter is applied.
  const showFeatured = category === "all" && !query;
  const featured = showFeatured ? results.find((a) => a.featured) : null;
  const rest = featured ? results.filter((a) => a !== featured) : results;

  return (
    <>
      <PageHero title={t("news.title")} subtitle={t("news.subtitle")} crumbs={[{ label: t("nav.news") }]} />

      <section className="section section-tight">
        <div className="container">
          <div className="toolbar">
            <FilterChips
              label={t("common.category")}
              value={category}
              onChange={setCategory}
              options={CATEGORIES.map((value) => ({
                value,
                label: value === "all" ? t("common.all") : t(`news.categories.${value}`),
                count: value === "all" ? news.length : news.filter((a) => a.category === value).length,
              }))}
            />
            <SearchInput id="news-search" value={query} onChange={setQuery} placeholder={t("news.searchPlaceholder")} />
          </div>

          <p className="results-count" aria-live="polite">
            {t("common.results", { n: formatNumber(results.length) })}
          </p>

          {results.length === 0 ? (
            <EmptyState
              onReset={() => {
                setQuery("");
                setCategory("all");
              }}
            />
          ) : (
            <>
              {featured && <NewsCard article={featured} featured />}
              <div className="grid grid-3">
                {rest.map((article) => (
                  <NewsCard key={article.slug} article={article} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
