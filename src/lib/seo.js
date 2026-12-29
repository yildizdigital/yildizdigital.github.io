// Structured data (schema.org) shared by every brand page: the organisation, the site,
// the page itself and its place in the site. Search engines read it; visitors do not see it.
import { ROUTES, WORDS } from "./i18n.js";
import { content } from "./content.js";

const PAGE_TYPE = { about: "AboutPage", contact: "ContactPage", games: "CollectionPage", videos: "CollectionPage", projects: "CollectionPage", social: "CollectionPage" };

export function pageGraph({ abs, lang, current, title, description, canonical, extra = [] }) {
  const site = content.site;
  const orgId = abs("/#organization");
  const siteId = abs("/#website");
  const contact = (contactType, email) => ({ "@type": "ContactPoint", contactType, email, availableLanguage: ["Turkish", "English"] });

  const organization = {
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    url: abs("/"),
    description: lang === "tr"
      ? "Mobil oyunlar, uygulamalar, animasyonlar ve yapay zekâ projeleri geliştiren, Türkiye'den bir dijital stüdyo."
      : "A digital studio from Türkiye that makes mobile games, apps, animation and AI projects.",
    logo: { "@type": "ImageObject", url: abs("/assets/logo-512.png"), width: 512, height: 512 },
    image: abs(site.shareImage),
    email: site.emails.general,
    foundingDate: site.founded,
    address: { "@type": "PostalAddress", addressCountry: "TR" },
    contactPoint: [
      contact("customer support", site.emails.support),
      contact("business", site.emails.business),
      contact("press", site.emails.press),
      contact("privacy", site.emails.privacy),
    ],
    sameAs: content.social.map((s) => s.url),
  };
  const website = { "@type": "WebSite", "@id": siteId, name: site.name, url: abs("/"), inLanguage: ["en", "tr"], publisher: { "@id": orgId } };
  const page = {
    "@type": PAGE_TYPE[current] ?? "WebPage",
    "@id": `${canonical}#page`,
    url: canonical,
    name: title,
    description,
    inLanguage: lang,
    isPartOf: { "@id": siteId },
    about: { "@id": orgId },
    dateModified: site.updated,
  };
  const graph = [organization, website, page, ...extra];
  if (current && current !== "home" && ROUTES[current]) {
    page.breadcrumb = { "@id": `${canonical}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: WORDS[lang].nav.home, item: abs(ROUTES.home[lang]) },
        { "@type": "ListItem", position: 2, name: WORDS[lang].nav[current], item: canonical },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
