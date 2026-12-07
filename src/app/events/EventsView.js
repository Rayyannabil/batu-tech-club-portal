"use client";

import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { formatNumber, t } from "@/lib/text";
import EmptyState from "@/components/ui/EmptyState";
import EventCard from "@/components/ui/EventCard";
import FilterChips from "@/components/ui/FilterChips";
import SearchInput from "@/components/ui/SearchInput";
import { getPast, getUpcoming, isPast } from "@/lib/events";
import { useNow } from "@/lib/hooks";
import { normalize } from "@/lib/utils";

const CATEGORIES = ["all", "workshop", "competition", "talk", "trip", "social"];
const TABS = ["upcoming", "past", "all"];

export default function EventsView() {
  const now = useNow();
  const [tab, setTab] = useState("upcoming");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const upcoming = now ? getUpcoming(now) : [];
  const past = now ? getPast(now) : [];
  const lists = { upcoming, past, all: [...upcoming, ...past] };

  // Search matches the title or the location.
  const search = normalize(query);
  const results = lists[tab].filter((event) => {
    const matchesCategory = category === "all" || event.category === category;
    const haystack = normalize([event.title, event.location].join(" "));
    return matchesCategory && haystack.includes(search);
  });

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <>
      <PageHero title={t("events.title")} subtitle={t("events.subtitle")} crumbs={[{ label: t("nav.events") }]} />

      <section className="section section-tight">
        <div className="container">
          <div className="toolbar">
            <div className="tabs" role="tablist" aria-label={t("events.title")}>
              {TABS.map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={tab === name}
                  className={`tab${tab === name ? " is-active" : ""}`}
                  onClick={() => setTab(name)}
                >
                  {t(`events.tabs.${name}`)}
                  {now && <span className="tab-count">{formatNumber(lists[name].length)}</span>}
                </button>
              ))}
            </div>
            <SearchInput
              id="event-search"
              value={query}
              onChange={setQuery}
              placeholder={t("events.searchPlaceholder")}
            />
          </div>

          <FilterChips
            label={t("common.category")}
            value={category}
            onChange={setCategory}
            options={CATEGORIES.map((value) => ({
              value,
              label: value === "all" ? t("common.all") : t(`events.categories.${value}`),
            }))}
          />

          <p className="results-count" aria-live="polite">
            {now && t("common.results", { n: formatNumber(results.length) })}
          </p>

          {!now ? (
            <div className="grid grid-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="card skeleton skeleton-card" aria-hidden="true" />
              ))}
            </div>
          ) : results.length ? (
            <div className="grid grid-3">
              {results.map((event) => (
                <EventCard key={event.id} event={event} past={isPast(event, now)} />
              ))}
            </div>
          ) : (
            <EmptyState onReset={resetFilters} />
          )}
        </div>
      </section>
    </>
  );
}
