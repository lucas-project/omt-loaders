import type { MetadataRoute } from "next";
import { LOADERS } from "../lib/registry";
import { LOCALES, SITE_URL, pathFor } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/license", ...LOADERS.map((l) => `/loaders/${l.slug}`)];
  const url = (loc: (typeof LOCALES)[number], p: string) => `${SITE_URL}${p === "/" && loc === "en" ? "" : pathFor(loc, p)}`;
  const lastModified = new Date();
  return paths.flatMap((p) =>
    LOCALES.map((loc) => ({
      url: url(loc, p),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : p === "/license" ? 0.3 : 0.7,
      alternates: { languages: { en: url("en", p), "zh-CN": url("zh", p) } },
    }))
  );
}
