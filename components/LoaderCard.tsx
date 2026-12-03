"use client";

import Link from "next/link";
import { DICT } from "../lib/i18n";
import { categoryName, type Loader } from "../lib/registry";
import { installCommand, pathFor, type Locale } from "../lib/site";
import { CopyButton } from "./CopyButton";
import { LoaderPreview } from "./LoaderPreview";
import { useStudio } from "./StudioProvider";

export function LoaderCard({ loader, index, locale }: { loader: Loader; index: number; locale: Locale }) {
  const t = DICT[locale];
  const { c1, c2, speed } = useStudio();
  const href = pathFor(locale, `/loaders/${loader.slug}`);
  const name = loader.name[locale];

  return (
    <article className="card">
      <Link href={href} className="card__stage" tabIndex={-1} aria-hidden="true">
        <LoaderPreview loader={loader} c1={c1} c2={c2} speed={speed} size={112} />
      </Link>
      <div className="card__body">
        <div className="card__text">
          <p className="card__no" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="card__name">
            <Link href={href} className="card__link">
              {name}
            </Link>
          </h3>
          <p className="card__meta">
            {categoryName(loader.category, locale)} · {loader.period}s
          </p>
        </div>
        <CopyButton
          className="btn btn--sm"
          label={t.card.copy}
          doneLabel={t.card.copied}
          text={installCommand(loader.slug)}
        />
      </div>
    </article>
  );
}
