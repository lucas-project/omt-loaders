import { DICT } from "../lib/i18n";
import { CREDIT_LINE, CREDIT_NAME, LICENSE_URL, SITE_URL, type Locale } from "../lib/site";
import { CopyButton } from "./CopyButton";

export function LicenseView({ locale }: { locale: Locale }) {
  const t = DICT[locale].license;
  const credit = `${CREDIT_LINE}: <a href="${SITE_URL}">${CREDIT_NAME}</a>`;
  return (
    <div className="wrap prose-page">
      <p className="kicker">CC BY 4.0</p>
      <h1 className="detail__title">{t.h1}</h1>
      <p className="detail__blurb">
        {t.lead}{" "}
        <a className="link" href={LICENSE_URL} rel="license noopener">
          {LICENSE_URL.replace("https://", "")}
        </a>
      </p>
      <div className="license__list">
        {t.sections.map((s) => (
          <section key={s.h} className="panel">
            <h2 className="h3">{s.h}</h2>
            <p className="prose">{s.p}</p>
          </section>
        ))}
        <section className="panel">
          <h2 className="h3">{t.creditH}</h2>
          <div className="credit">
            <code>{credit}</code>
            <CopyButton label={DICT[locale].detail.creditLine} doneLabel={DICT[locale].card.copied} className="btn btn--sm" text={credit} />
          </div>
        </section>
      </div>
    </div>
  );
}
