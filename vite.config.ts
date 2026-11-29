import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { sitemapPlugin } from "./vite-plugin-sitemap";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // VITE_SITE_URL comes from Vercel env vars or a local .env file (see .env.example).
  const env = { ...loadEnv(mode, process.cwd(), "VITE_"), ...process.env };
  const siteUrl = env.VITE_SITE_URL || "https://nexservconsulting.vercel.app";
  // index.html uses %VITE_SITE_URL%; make sure it is always defined.
  process.env.VITE_SITE_URL = siteUrl;

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      sitemapPlugin(siteUrl)
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
