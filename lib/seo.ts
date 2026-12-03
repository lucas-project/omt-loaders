import type { Metadata } from "next";
import { SITE_URL, pathFor, type Locale } from "./site";

const abs = (locale: Locale, path: string) => `${SITE_URL}${pathFor(locale, path)}`;

/** Title, description, canonical and hreflang alternates for one page. `path` is locale-less ("/", "/license", "/loaders/x"). */
export function pageMeta(locale: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: abs(locale, path),
      languages: { en: abs("en", path), "zh-CN": abs("zh", path), "x-default": abs("en", path) },
    },
    openGraph: {
      title,
      description,
      url: abs(locale, path),
      siteName: "Loaders",
      type: "website",
      locale: locale === "zh" ? "zh_CN" : "en_US",
    },
    twitter: { card: "summary", title, description },
  };
}
