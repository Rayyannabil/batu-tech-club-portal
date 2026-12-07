/**
 * The site is exported as plain static files (HTML/CSS/JS) into the "out" folder,
 * so it can be uploaded to any web server (e.g. the university server).
 *
 * If the site will live in a sub-folder (e.g. https://server/team5/), set
 * NEXT_PUBLIC_BASE_PATH=/team5 in .env.local before building.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
