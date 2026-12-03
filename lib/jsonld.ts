import { DICT } from "./i18n";
import { LOADERS, type Loader } from "./registry";
import { CREDIT_NAME, MAIN_URL, REPO_URL, SITE_URL, installCommand, type Locale } from "./site";
import { absoluteUrl, ogImage } from "./seo";

const ORG = { "@type": "Organization", name: CREDIT_NAME, url: MAIN_URL };

/** Home page: the site, the gallery as an ItemList, and the FAQ shown on the page. */
export function homeJsonLd(locale: Locale) {
  const t = DICT[locale].home;
  const url = absoluteUrl(locale, "/");
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Loaders",
      url: SITE_URL,
      description: t.description,
      inLanguage: locale === "zh" ? "zh-CN" : "en",
      publisher: ORG,
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.title,
      url,
      description: t.description,
      inLanguage: locale === "zh" ? "zh-CN" : "en",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: LOADERS.length,
        itemListElement: LOADERS.map((l, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(locale, `/loaders/${l.slug}`),
          name: l.name[locale],
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

/** Detail page: the component as source code, plus breadcrumbs that match the visible "All loaders" link. */
export function detailJsonLd(locale: Locale, l: Loader) {
  const url = absoluteUrl(locale, `/loaders/${l.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: `${l.name[locale]} (${locale === "zh" ? "React 加载动画" : "React loading animation"})`,
      description: l.blurb[locale],
      url,
      image: ogImage(l.slug),
      programmingLanguage: "TypeScript",
      runtimePlatform: "React",
      codeRepository: REPO_URL,
      license: "https://opensource.org/license/mit",
      keywords: ["loading animation", "loader", "spinner", "React", "shadcn/ui", ...l.tags].join(", "),
      inLanguage: locale === "zh" ? "zh-CN" : "en",
      author: ORG,
      isPartOf: { "@type": "WebSite", name: "Loaders", url: SITE_URL },
      potentialAction: { "@type": "InstallAction", target: installCommand(l.slug) },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Loaders", item: absoluteUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: l.name[locale], item: url },
      ],
    },
  ];
}
