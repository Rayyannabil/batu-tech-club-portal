/** Navigation links used by the header, mobile menu and footer. `key` is the nav.* translation. */
export const mainNav = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/events", key: "events" },
  { href: "/news", key: "news" },
  { href: "/members", key: "members" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
];

export const footerExplore = [
  { href: "/events", key: "events" },
  { href: "/news", key: "news" },
  { href: "/gallery", key: "gallery" },
  { href: "/register", key: "register" },
];

export const footerClub = [
  { href: "/about", key: "about" },
  { href: "/members", key: "members" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
];

/** "/events/" -> "/events" so active-link checks work with trailing slashes. */
export function cleanPath(path = "/") {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export function isActive(pathname, href) {
  const current = cleanPath(pathname);
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}

/** Only allow redirects to pages on this site (prevents "open redirect" tricks). */
export function safeNext(next, fallback = "/dashboard") {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}
