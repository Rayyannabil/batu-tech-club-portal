"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { t } from "@/lib/text";

/**
 * Curved teal banner at the top of inner pages, with breadcrumbs.
 * crumbs: [{ label, href }] — the last one is the current page (no href).
 */
export default function PageHero({ title, subtitle, crumbs = [], children }) {
  const trail = [{ label: t("common.home"), href: "/" }, ...crumbs];

  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumbs">
            {trail.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`}>
                {crumb.href && index < trail.length - 1 ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
                {index < trail.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
        {children}
      </div>
      <svg className="page-hero-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60V30C240 0 480 0 720 22s480 38 720 8v30H0Z" />
      </svg>
    </section>
  );
}
