// Site settings. SITE_URL is the one place that changes when the site moves to its own domain.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://yildizdigital.github.io",
  trailingSlash: "always",
  build: { format: "directory" },
  compressHTML: false,
});
