// Languages, page addresses and interface words for the brand pages.
// To add a language: add it to LANGS, give every page an address in ROUTES and fill WORDS.

export const LANGS = ["en", "tr"];
export const DEFAULT_LANG = "en";

// Each brand page has one address per language. English lives at the root, Turkish under /tr/.
// `menu` is the order in the main menu; pages without it are not in the menu.
export const ROUTES = {
  home: { en: "/", tr: "/tr/" },
  games: { en: "/games/", tr: "/tr/oyunlar/", menu: 1 },
  apps: { en: "/apps/", tr: "/tr/uygulamalar/", menu: 2, needs: "apps" },
  videos: { en: "/videos/", tr: "/tr/videolar/", menu: 3 },
  social: { en: "/social/", tr: "/tr/sosyal-medya/", menu: 4 },
  projects: { en: "/projects/", tr: "/tr/projeler/", menu: 5 },
  about: { en: "/about/", tr: "/tr/hakkimizda/", menu: 6 },
  press: { en: "/press/", tr: "/tr/basin/", menu: 7 },
  contact: { en: "/contact/", tr: "/tr/iletisim/", menu: 8 },
};

export const WORDS = {
  en: {
    langName: "English",
    skip: "Skip to content",
    menu: "Menu",
    nav: {
      home: "Home",
      games: "Games",
      apps: "Apps",
      videos: "Videos",
      social: "Social media",
      projects: "Projects",
      about: "About us",
      contact: "Contact",
      press: "Press kit",
    },
    langPick: "Language",
    mobileMenu: "Site menu",
    navHint: {
      games: "Games we make", apps: "Our mobile apps", videos: "Trailers, films and animation",
      social: "Our official accounts", projects: "Everything we have made", about: "Who we are and what we believe",
      contact: "Support and collaboration", press: "Logos, pictures and facts",
    },
    rights: "All rights reserved.",
    footerLine: "An independent digital studio from Türkiye. Games, apps, videos and animation, made by us.",
    footerExplore: "Explore",
    footerLegal: "Legal",
    footerFollow: "Follow us",
    privacyOf: (name) => `${name} privacy policy`,
    termsOf: (name) => `${name} terms of use`,
    status: {
      live: "Out now",
      testing: "In closed testing",
      development: "In development",
      planned: "Planned",
    },
    comingPlay: "Coming soon to Google Play",
    getPlay: "Get it on Google Play",
    visitPage: (name) => `Visit the ${name} page`,
    madeBy: "Developed and published by Yildiz Digital",
    watch: (title) => `Play video: ${title}`,
    videoKind: { trailer: "Trailer", short: "Short film", animation: "Animation", film: "Film" },
    allVideos: "All videos",
    allGames: "All games",
    joinTest: "Join the closed test",
    nowTitle: "What we are working on",
    castTitle: (n) => `Meet the ${n} cats of CatMouse`,
    shotsTitle: "From the game",
    follow: "Follow",
    writeUs: "Write to us",
    langLabel: { en: "English", tr: "Turkish" },
    projectKind: { game: "Game", app: "App", video: "Video", design: "Design" },
  },
  tr: {
    langName: "Türkçe",
    skip: "İçeriğe geç",
    menu: "Menü",
    nav: {
      home: "Ana sayfa",
      games: "Oyunlar",
      apps: "Uygulamalar",
      videos: "Videolar",
      social: "Sosyal medya",
      projects: "Projeler",
      about: "Hakkımızda",
      contact: "İletişim",
      press: "Basın kiti",
    },
    langPick: "Dil",
    mobileMenu: "Site menüsü",
    navHint: {
      games: "Geliştirdiğimiz oyunlar", apps: "Mobil uygulamalarımız", videos: "Tanıtım filmleri ve animasyonlar",
      social: "Resmî hesaplarımız", projects: "Ürettiğimiz her şey", about: "Biz kimiz, neye inanıyoruz",
      contact: "Destek ve iş birliği", press: "Logolar, görseller ve bilgiler",
    },
    rights: "Tüm hakları saklıdır.",
    footerLine: "Türkiye'den bağımsız bir dijital stüdyo. Oyunlar, uygulamalar, videolar ve animasyonlar; hepsi bizim elimizden.",
    footerExplore: "Keşfet",
    footerLegal: "Yasal",
    footerFollow: "Bizi takip et",
    privacyOf: (name) => `${name} gizlilik politikası`,
    termsOf: (name) => `${name} kullanım şartları`,
    status: {
      live: "Yayında",
      testing: "Kapalı testte",
      development: "Geliştiriliyor",
      planned: "Planlandı",
    },
    comingPlay: "Yakında Google Play'de",
    getPlay: "Google Play'den indir",
    visitPage: (name) => `${name} sayfasına git`,
    madeBy: "Geliştirici ve yayıncı: Yildiz Digital",
    watch: (title) => `Videoyu oynat: ${title}`,
    videoKind: { trailer: "Tanıtım filmi", short: "Kısa film", animation: "Animasyon", film: "Film" },
    allVideos: "Tüm videolar",
    allGames: "Tüm oyunlar",
    joinTest: "Kapalı teste katıl",
    nowTitle: "Şu an üzerinde çalıştıklarımız",
    castTitle: (n) => `CatMouse'un ${n} kedisiyle tanış`,
    shotsTitle: "Oyundan kareler",
    follow: "Takip et",
    writeUs: "Bize yaz",
    langLabel: { en: "İngilizce", tr: "Türkçe" },
    projectKind: { game: "Oyun", app: "Uygulama", video: "Video", design: "Tasarım" },
  },
};

export const t = (lang) => WORDS[lang];
export const href = (key, lang) => ROUTES[key][lang];
export const pick = (value, lang) =>
  value && typeof value === "object" && !Array.isArray(value) ? value[lang] ?? value[DEFAULT_LANG] : value;
