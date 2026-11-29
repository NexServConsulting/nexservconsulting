// Routes that should be indexed. Hash anchors (/#about) are not separate pages and Google ignores them.
// Keep in sync with src/App.tsx and the services shown on the home page.
// No browser or Node-only imports here: both vite-plugin-sitemap.ts and the app import this file.
export const STATIC_PAGES = [
  { url: "/", changefreq: "weekly", priority: "1.0" },
  { url: "/services", changefreq: "monthly", priority: "0.9" },
  { url: "/services/data-migration", changefreq: "monthly", priority: "0.8" },
  { url: "/services/data-conversion", changefreq: "monthly", priority: "0.8" },
  { url: "/services/database-optimization", changefreq: "monthly", priority: "0.8" },
  { url: "/services/database-maintenance", changefreq: "monthly", priority: "0.8" },
  { url: "/services/excel-access", changefreq: "monthly", priority: "0.8" },
  { url: "/services/web-development", changefreq: "monthly", priority: "0.8" },
  { url: "/blog", changefreq: "weekly", priority: "0.8" },
];
