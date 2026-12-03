"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DICT } from "../lib/i18n";
import { MAIN_URL, pathFor, splitLocale, type Locale } from "../lib/site";
import { useStudio } from "./StudioProvider";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  const pathname = usePathname() || "/";
  const { path } = splitLocale(pathname.replace(/\/$/, "") || "/");
  const other: Locale = locale === "en" ? "zh" : "en";
  const { theme, toggleTheme } = useStudio();

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link href={pathFor(locale, "/")} className="brand" aria-label={t.brand}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">{t.brand}</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href={pathFor(locale, "/") + "#gallery"} className="link">
            {t.nav.gallery}
          </Link>
          <Link href={pathFor(locale, "/license")} className="link">
            {t.nav.license}
          </Link>
          <a href={MAIN_URL} className="link nav__main" rel="noopener">
            {t.nav.main}
          </a>
          <Link href={pathFor(other, path)} className="btn btn--ghost btn--sm" hrefLang={other === "zh" ? "zh-CN" : "en"} lang={other === "zh" ? "zh-CN" : "en"}>
            {t.nav.language}
          </Link>
          <button type="button" className="btn btn--ghost btn--icon" onClick={toggleTheme} aria-label={t.nav.theme} aria-pressed={theme === "dark"}>
            {theme === "dark" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
