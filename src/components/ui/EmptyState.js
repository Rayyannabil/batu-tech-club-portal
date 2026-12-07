"use client";

import { SearchX } from "lucide-react";
import { t } from "@/lib/text";

/** Shown when a search/filter returns nothing. */
export default function EmptyState({ onReset, title, text, icon: Icon = SearchX, children }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Icon size={28} aria-hidden="true" />
      </span>
      <h3>{title ?? t("common.noResults")}</h3>
      {text !== "" && <p>{text ?? t("common.noResultsHint")}</p>}
      {onReset && (
        <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
          {t("common.clearFilters")}
        </button>
      )}
      {children}
    </div>
  );
}
