// Site settings. SITE_URL is the one place that changes when the site moves to its own domain.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://yildizdigital.net",
  trailingSlash: "always",
  build: { format: "directory" },
  compressHTML: false,
  // Short links for social profiles, posters and videos (yildizdigital.net/test and so on).
  // Each one becomes a small page that sends the visitor on. When CatMouse is public on Google Play,
  // point "/play" to https://play.google.com/store/apps/details?id=com.yildizdigital.catmouse
  redirects: {
    "/test": "/catmouse/test/",
    "/join": "/catmouse/test/en.html",
    "/play": "/catmouse/test/en.html",
    "/catmouse/play": "/catmouse/test/en.html",
    "/trailer": "https://www.youtube.com/watch?v=YR1nU8Ol2U8",
    "/fragman": "https://www.youtube.com/watch?v=TXFM1SNyqXI",
    "/youtube": "https://www.youtube.com/@YildizDigital",
    "/tiktok": "https://www.tiktok.com/@yildizdigital",
    "/instagram": "https://www.instagram.com/yildiz.digital/",
    "/baglantilar": "/links/",
  },
});
