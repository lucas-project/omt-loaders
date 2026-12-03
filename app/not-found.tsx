import Link from "next/link";
import { PageShell } from "../components/PageShell";
import { DICT } from "../lib/i18n";

export default function NotFound() {
  const t = DICT.en.notFound;
  return (
    <PageShell locale="en">
      <div className="wrap prose-page">
        <h1 className="detail__title">{t.h1}</h1>
        <p className="detail__blurb">{t.body}</p>
        <Link className="btn btn--primary" href="/#gallery">
          {t.back}
        </Link>
      </div>
    </PageShell>
  );
}
