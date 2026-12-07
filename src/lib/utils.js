/**
 * Small helpers shared across the app.
 */

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a file in /public with the base path, e.g. asset("/images/campus.webp"). */
export function asset(path) {
  return `${BASE_PATH}${path}`;
}

/** Error with a translation key as its code, so the UI can show a localized message. */
export class AppError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

/** Read JSON from localStorage, returning `fallback` if missing or invalid. */
export function readStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

/** Random reference code such as "BTC-7F3K2Q" shown to the user after registering. */
export function makeReference(prefix = "BTC") {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${code}`;
}

/** Initials for avatar placeholders: "Omar Khaled" -> "OK". */
export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/** Lower-case, trim and remove accents so searching is forgiving. */
export function normalize(text = "") {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/** Delay helper used by demo mode to imitate a network request. */
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
