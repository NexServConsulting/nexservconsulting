/**
 * Public origin of the site, no trailing slash.
 * Set VITE_SITE_URL in Vercel (and in .env for local builds).
 * Dev/staging: https://nexservconsulting.vercel.app
 * Launch:      https://nexservconsulting.com
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://nexservconsulting.vercel.app").replace(/\/+$/, "");

export const CONTACT_EMAIL = "info@nexservconsulting.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/rexdev";

/** Absolute URL for a site-relative path ("/blog" -> "https://.../blog"). */
export const absoluteUrl = (path = "/") => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

/**
 * Blog dates are stored as "YYYY-MM-DD". new Date("2024-01-10") is UTC midnight,
 * which renders as Jan 9 west of UTC. Format in UTC to keep the calendar date.
 */
export const formatPostDate = (iso: string, month: "short" | "long" = "short") =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month, day: "numeric", timeZone: "UTC" });
