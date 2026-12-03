import type { Metadata } from "next";
import { SITE_URL, pathFor, type Locale } from "./site";

const abs = (locale: Locale, path: string) => `${SITE_URL}${path === "/" && locale === "en" ? "" : pathFor(locale, path)}`;

/** Share image for a page: public/og/<name>.png (generate with scripts/og/make_og.py). */
export const ogImage = (name: string) => `${SITE_URL}/og/${name}.png`;

/** Title, description, canonical, hreflang alternates and share images for one page. `path` is locale-less ("/", "/license", "/loaders/x"). */
export function pageMeta(locale: Locale, path: string, title: string, description: string, image = "home"): Metadata {
  const img = ogImage(image);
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
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

export { abs as absoluteUrl };
