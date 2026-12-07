"use client";

import Link from "next/link";
import { t } from "@/lib/text";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container container-narrow">
        <span className="not-found-code" aria-hidden="true">
          404
        </span>
        <h1>{t("notFound.title")}</h1>
        <p className="muted">{t("notFound.text")}</p>
        <Link href="/" className="btn btn-primary btn-lg">
          {t("notFound.button")}
        </Link>
      </div>
    </section>
  );
}
