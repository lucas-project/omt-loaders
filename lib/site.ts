export const SITE_URL = (process.env.NEXT_PUBLIC_LOADERS_URL || "https://loading.onemilliontools.com").replace(/\/$/, "");
export const MAIN_URL = "https://onemilliontools.com";
export const LICENSE_URL = "https://opensource.org/license/mit";
export const CREDIT_NAME = "onemilliontools.com";

/** English One Million Tools pages. Shown on English pages only. */
export const TOOL_LINKS = {
  compressor: { href: `${MAIN_URL}/image/image-compressor`, label: "Image compressor" },
  screenshots: { href: `${MAIN_URL}/image/app-store-screenshot-maker`, label: "App Store screenshots" },
  excel: { href: `${MAIN_URL}/image/image-table-to-excel`, label: "Image to Excel" },
  grid: { href: `${MAIN_URL}/image/image-grid-splitter`, label: "Image grid split" },
} as const;
export const TOOL_LINK_LIST = Object.values(TOOL_LINKS);

export const LOCALES = ["en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

/** Prefix a site path with the locale segment ("/" stays "/" for en, becomes "/zh" for zh). */
export function pathFor(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/zh" : `/zh${path}`;
}

/** Split "/zh/loaders/x" into its locale and the locale-less path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    return { locale: "zh", path: pathname.slice(3) || "/" };
  }
  return { locale: "en", path: pathname || "/" };
}

export const CREDIT_LINE = `Loader animation by ${CREDIT_NAME}`;
/** Public GitHub repository. Change this after you publish it. */
export const REPO_URL = process.env.NEXT_PUBLIC_REPO_URL || "https://github.com/lucas-project/omt-loaders";

/** URL of one registry item, e.g. https://loading.onemilliontools.com/r/arc-ring.json */
export const registryUrl = (name: string) => `${SITE_URL}/r/${name}.json`;
/** The command people run in a shadcn project. */
export const installCommand = (slug: string) => `npx shadcn@latest add ${registryUrl(slug)}`;
export const pascalName = (slug: string) => slug.split("-").map((p) => p[0]!.toUpperCase() + p.slice(1)).join("");
