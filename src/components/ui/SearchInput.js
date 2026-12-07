"use client";

import { Search, X } from "lucide-react";
import { t } from "@/lib/text";

/** Search box with a clear button. Filtering happens live while typing. */
export default function SearchInput({ value, onChange, placeholder, id = "search" }) {
  return (
    <div className="search-input" role="search">
      <Search size={18} aria-hidden="true" className="search-icon" />
      <label htmlFor={id} className="sr-only">
        {t("common.search")}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange("")}
          aria-label={t("common.clearFilters")}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
