"use client";

import Link from "next/link";
import { useState } from "react";
import { SOURCES } from "../lib/sources.generated";
import { DICT } from "../lib/i18n";
import { PRESETS, SIZE_DEFAULT, SIZE_MAX, SIZE_MIN, SPEED_MAX, SPEED_MIN } from "../lib/presets";
import { LOADERS, categoryName, getLoader } from "../lib/registry";
import { CREDIT_LINE, CREDIT_NAME, REPO_URL, SITE_URL, installCommand, pascalName, pathFor, type Locale } from "../lib/site";
import { CopyButton } from "./CopyButton";
import { LoaderCard } from "./LoaderCard";
import { LoaderPreview } from "./LoaderPreview";
import { useStudio } from "./StudioProvider";

type Bg = "paper" | "white" | "dark";
type Tab = "cli" | "code";

export function DetailView({ locale, slug }: { locale: Locale; slug: string }) {
  const t = DICT[locale];
  const d = t.detail;
  const loader = getLoader(slug);
  const { c1, c2, speed, presetId, setPreset, setC1, setC2, setSpeed, reset } = useStudio();
  const [size, setSize] = useState(SIZE_DEFAULT);
  const [bg, setBg] = useState<Bg>("paper");
  const [tab, setTab] = useState<Tab>("cli");

  if (!loader) return null;
  const name = pascalName(loader.slug);
  const props = [`size={${size}}`, speed !== 1 ? `speed={${speed}}` : "", `c1="${c1}"`, `c2="${c2}"`].filter(Boolean).join(" ");
  const usage = `import { ${name} } from "@/components/ui/${loader.slug}";\n\n<${name} ${props} />`;
  const cli = installCommand(loader.slug);
  const source = SOURCES[loader.slug] ?? "";
  const code = tab === "cli" ? `${cli}\n\n${usage}` : source;
  const idx = LOADERS.indexOf(loader);
  const prev = LOADERS[(idx - 1 + LOADERS.length) % LOADERS.length];
  const next = LOADERS[(idx + 1) % LOADERS.length];
  const related = LOADERS.filter((l) => l.category === loader.category && l.slug !== loader.slug);
  const credit = `${CREDIT_LINE}: <a href="${SITE_URL}/loaders/${loader.slug}">${CREDIT_NAME}</a>`;

  return (
    <div className="wrap detail">
      <p className="crumb">
        <Link className="link" href={pathFor(locale, "/") + "#gallery"}>
          {d.back}
        </Link>
      </p>
      <div className="detail__head">
        <p className="card__no">{String(idx + 1).padStart(2, "0")}</p>
        <h1 className="detail__title">{loader.name[locale]}</h1>
        <p className="detail__blurb">{loader.blurb[locale]}</p>
        <ul className="facts">
          <li>{categoryName(loader.category, locale)}</li>
          <li>
            {d.cycle} {loader.period}s
          </li>
          <li>{loader.kind === "css" ? d.pureCss : d.needsJs}</li>
          <li>{d.dependencyFree}</li>
        </ul>
      </div>

      <div className="detail__grid">
        <div className="detail__left">
          <div className={`bigstage bigstage--${bg}`}>
            <LoaderPreview loader={loader} c1={c1} c2={c2} speed={speed} size={size} />
          </div>

          <section className="panel" aria-labelledby="controls-title">
            <h2 id="controls-title" className="h3">
              {d.controls}
            </h2>
            <div className="controls">
              <div className="field">
                <span className="field__label">{t.bar.palette}</span>
                <div className="toolbar__group" role="group" aria-label={t.bar.palette}>
                  {PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="swatch"
                      aria-pressed={presetId === p.id}
                      aria-label={p.name[locale]}
                      title={p.name[locale]}
                      onClick={() => setPreset(p.id)}
                      style={{ ["--s1" as string]: p.c1, ["--s2" as string]: p.c2 }}
                    />
                  ))}
                </div>
              </div>
              <label className="field field--color">
                <span className="field__label">{d.color1}</span>
                <input type="color" value={c1} onChange={(e) => setC1(e.target.value)} />
                <code>{c1.toUpperCase()}</code>
              </label>
              <label className="field field--color">
                <span className="field__label">{d.color2}</span>
                <input type="color" value={c2} onChange={(e) => setC2(e.target.value)} />
                <code>{c2.toUpperCase()}</code>
              </label>
              <label className="field range">
                <span className="field__label">{d.speed}</span>
                <input type="range" min={SPEED_MIN} max={SPEED_MAX} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
                <output>{speed.toFixed(1)}x</output>
              </label>
              <label className="field range">
                <span className="field__label">{d.size}</span>
                <input type="range" min={SIZE_MIN} max={SIZE_MAX} step={4} value={size} onChange={(e) => setSize(Number(e.target.value))} />
                <output>{size}px</output>
              </label>
              <div className="field">
                <span className="field__label">{d.background}</span>
                <div className="seg" role="group" aria-label={d.background}>
                  {(["paper", "white", "dark"] as Bg[]).map((b) => (
                    <button key={b} type="button" aria-pressed={bg === b} onClick={() => setBg(b)}>
                      {b === "paper" ? d.bgPaper : b === "white" ? d.bgWhite : d.bgDark}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                {t.bar.reset}
              </button>
            </div>
          </section>
        </div>

        <div className="detail__right">
          <section className="panel" aria-labelledby="code-title">
            <div className="panel__head">
              <h2 id="code-title" className="h3">
                {d.code}
              </h2>
              <div className="seg" role="tablist" aria-label={d.code}>
                <button type="button" role="tab" aria-selected={tab === "cli"} aria-pressed={tab === "cli"} onClick={() => setTab("cli")}>
                  {d.tabCli}
                </button>
                <button type="button" role="tab" aria-selected={tab === "code"} aria-pressed={tab === "code"} onClick={() => setTab("code")}>
                  {d.tabCode}
                </button>
              </div>
            </div>
            <p className="muted">{tab === "cli" ? d.cliHint : d.codeHint}</p>
            <pre className="code" tabIndex={0} aria-label={`${loader.name.en} ${tab} code`}>
              <code>{code}</code>
            </pre>
            <div className="panel__foot">
              <CopyButton className="btn btn--primary" label={d.copy} doneLabel={d.copied} getText={() => (tab === "cli" ? cli : source)} />
              {tab === "code" && loader.kind === "canvas" && (
                <CopyButton className="btn" label={d.copyRuntime} doneLabel={d.copied} getText={() => SOURCES["canvas-loader"] ?? ""} />
              )}
              <a className="btn" href={REPO_URL} target="_blank" rel="noopener noreferrer">
                {d.star}
              </a>
              <span className="muted">{d.lines(code.split("\n").length)}</span>
            </div>
          </section>

          <section className="panel" aria-labelledby="math-title">
            <h2 id="math-title" className="h3">
              {d.math}
            </h2>
            <p className="prose">{loader.math[locale]}</p>
          </section>

          <section className="panel" aria-labelledby="attr-title">
            <h2 id="attr-title" className="h3">
              {d.attribution}
            </h2>
            <p className="prose">{d.attributionBody}</p>
            <div className="credit">
              <code>{credit}</code>
              <CopyButton className="btn btn--sm" label={d.creditLine} doneLabel={d.copied} getText={() => credit} />
            </div>
            <p className="prose">
              <Link className="link" href={pathFor(locale, "/license")}>
                {t.nav.license}
              </Link>
            </p>
          </section>
        </div>
      </div>

      <nav className="pager" aria-label="Loader navigation">
        <Link className="pager__item" href={pathFor(locale, `/loaders/${prev.slug}`)} rel="prev">
          <span>{d.prev}</span>
          <strong>{prev.name[locale]}</strong>
        </Link>
        <Link className="pager__item pager__item--next" href={pathFor(locale, `/loaders/${next.slug}`)} rel="next">
          <span>{d.next}</span>
          <strong>{next.name[locale]}</strong>
        </Link>
      </nav>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <h2 id="related-title" className="h3">
            {d.related}
          </h2>
          <div className="grid">
            {related.map((l) => (
              <LoaderCard key={l.slug} loader={l} index={LOADERS.indexOf(l)} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
