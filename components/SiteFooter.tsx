import Link from "next/link";
import { DICT } from "../lib/i18n";
import { LICENSE_URL, MAIN_URL, TOOL_LINK_LIST, pathFor, type Locale } from "../lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__row">
        <p>
          {t.footer.line}{" "}
          <a className="link" href={LICENSE_URL} rel="license noopener">
            MIT
          </a>
        </p>
        <nav aria-label="Footer" className="site-footer__nav">
          <Link className="link" href={pathFor(locale, "/license")}>
            {t.nav.license}
          </Link>
          <a className="link" href={MAIN_URL} rel="noopener">
            {t.footer.tools}
          </a>
          <a className="link" href={MAIN_URL} rel="noopener">
            {t.footer.made}
          </a>
        </nav>
      </div>
      {locale === "en" && (
        <div className="wrap site-footer__tools">
          <span className="site-footer__tools-label">More on onemilliontools.com</span>
          {TOOL_LINK_LIST.map((tool) => (
            <a key={tool.href} className="link" href={tool.href} target="_blank" rel="noopener noreferrer">
              {tool.label}
            </a>
          ))}
        </div>
      )}
    </footer>
  );
}
