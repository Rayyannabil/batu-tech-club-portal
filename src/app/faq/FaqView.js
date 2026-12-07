"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { t } from "@/lib/text";
import EmptyState from "@/components/ui/EmptyState";
import SearchInput from "@/components/ui/SearchInput";
import faq from "@/data/faq";
import { normalize } from "@/lib/utils";

export default function FaqView() {
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState(0);

  const search = normalize(query);
  const results = faq.filter((item) => normalize([item.q, item.a].join(" ")).includes(search));

  return (
    <>
      <PageHero title={t("faq.title")} subtitle={t("faq.subtitle")} crumbs={[{ label: t("nav.faq") }]} />

      <section className="section section-tight">
        <div className="container container-narrow">
          <SearchInput id="faq-search" value={query} onChange={setQuery} placeholder={t("faq.searchPlaceholder")} />

          {results.length === 0 ? (
            <EmptyState onReset={() => setQuery("")} />
          ) : (
            <div className="accordion">
              {results.map((item, index) => {
                const open = openIndex === index;
                const id = `faq-${index}`;
                return (
                  <div key={item.q} className={`accordion-item${open ? " is-open" : ""}`}>
                    <h2>
                      <button
                        type="button"
                        className="accordion-trigger"
                        aria-expanded={open}
                        aria-controls={`${id}-panel`}
                        id={`${id}-button`}
                        onClick={() => setOpenIndex(open ? null : index)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown size={20} aria-hidden="true" />
                      </button>
                    </h2>
                    <div
                      id={`${id}-panel`}
                      role="region"
                      aria-labelledby={`${id}-button`}
                      className="accordion-panel"
                      hidden={!open}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="cta-banner cta-banner-soft">
            <div>
              <h2>{t("faq.stillTitle")}</h2>
              <p>{t("faq.stillText")}</p>
            </div>
            <Link href="/contact" className="btn btn-primary btn-lg">
              {t("faq.stillButton")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
