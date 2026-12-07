import strings from "@/data/strings";

/**
 * Text helpers used by every component.
 *
 *   t("nav.home")                       -> "Home"
 *   t("common.seatsLeft", { n: 5 })     -> "5 seats left"
 */
export function t(key, params) {
  let text = key.split(".").reduce((node, part) => node?.[part], strings) ?? key;
  if (typeof text === "string" && params) {
    text = text.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
  }
  return text;
}

/** Translate a validation/app error: a key or a [key, params] pair. */
export function tError(error) {
  if (!error) return null;
  return Array.isArray(error) ? t(error[0], error[1]) : t(error);
}

/** Format a date in Egypt's time zone, e.g. formatDate(event.start) -> "19 Dec 2026". */
export function formatDate(date, options = { dateStyle: "medium" }) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", ...options }).format(new Date(date));
}

export function formatNumber(number, options) {
  return new Intl.NumberFormat("en-GB", options).format(number);
}
