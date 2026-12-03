import type { ReactNode } from "react";
import { DICT } from "../lib/i18n";
import type { Locale } from "../lib/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        {DICT[locale].skip}
      </a>
      <SiteHeader locale={locale} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}
