"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { DICT } from "../lib/i18n";
import { PRESETS, SPEED_MAX, SPEED_MIN } from "../lib/presets";
import { LOADERS, activeCategories, getLoader, type CategoryId } from "../lib/registry";
import { MAIN_URL, TOOL_LINKS, pathFor, registryUrl, type Locale } from "../lib/site";
import { LoaderCard } from "./LoaderCard";
import { LoaderPreview } from "./LoaderPreview";
import { useStudio } from "./StudioProvider";

export function HomeView({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  const { c1, c2, speed, presetId, setPreset, setSpeed, reset } = useStudio();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"all" | CategoryId>("all");
  const searchRef = useRef<HTMLInputElement>(null);
  const cats = activeCategories();
  const featured = getLoader("black-hole") ?? LOADERS[0];

  // "/" or Ctrl/Cmd+K focuses search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return LOADERS.filter((l) => {
      if (cat !== "all" && l.category !== cat) return false;
      if (!needle) return true;
      const hay = [l.slug, l.name.en, l.name.zh, l.blurb.en, l.blurb.zh, ...l.tags].join(" ").toLowerCase();
      return hay.includes(needle);
    });
  }, [q, cat]);

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="kicker">{t.home.kicker}</p>
            <h1 className="hero__title">{t.home.h1}</h1>
            <p className="hero__lead">{t.home.lead}</p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#gallery">
                {t.home.cta}
              </a>
              <Link className="btn" href={pathFor(locale, "/license")}>
                {t.home.ctaLicense}
              </Link>
            </div>
            <ul className="facts">
              <li>{t.home.count(LOADERS.length)}</li>
              {t.home.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className="hero__stage" aria-hidden="true">
            <LoaderPreview loader={featured} c1={c1} c2={c2} speed={speed} size={320} />
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery" aria-labelledby="gallery-title">
        <div className="wrap">
          <div className="gallery__head">
            <h2 id="gallery-title" className="h2">
              {t.home.galleryTitle}
            </h2>
            <p className="gallery__count" role="status">
              {t.home.count(list.length)}
            </p>
          </div>

          <div className="toolbar">
            <label className="search">
              <span className="sr-only">{t.bar.searchLabel}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input ref={searchRef} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`${t.bar.search}  /`} autoComplete="off" />
            </label>

            <div className="chips" role="group" aria-label="Category">
              <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
                {t.bar.all}
              </button>
              {cats.map((c) => (
                <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                  {c.name[locale]} <span className="chip__n">{c.count}</span>
                </button>
              ))}
            </div>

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

            <label className="range">
              <span>{t.bar.speed}</span>
              <input type="range" min={SPEED_MIN} max={SPEED_MAX} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
              <output>{speed.toFixed(1)}x</output>
            </label>

            <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
              {t.bar.reset}
            </button>
          </div>

          {list.length === 0 ? (
            <p className="empty">{t.home.empty}</p>
          ) : (
            <div className="grid">
              {list.map((l) => (
                <LoaderCard key={l.slug} loader={l} index={LOADERS.indexOf(l)} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-title">
        <div className="wrap faq__grid">
          <div>
            <h2 id="install-title" className="h2">
              {t.home.installTitle}
            </h2>
            <p className="prose">{t.home.installBody}</p>
            {locale === "en" && (
              <p className="prose home-tools">
                More free tools on{" "}
                <a className="link" href={MAIN_URL} rel="noopener">
                  onemilliontools.com
                </a>
                : an{" "}
                <a className="link" href={TOOL_LINKS.compressor.href} target="_blank" rel="noopener noreferrer">
                  image compressor
                </a>
                , an{" "}
                <a className="link" href={TOOL_LINKS.screenshots.href} target="_blank" rel="noopener noreferrer">
                  App Store screenshot maker
                </a>
                ,{" "}
                <a className="link" href={TOOL_LINKS.excel.href} target="_blank" rel="noopener noreferrer">
                  image to Excel
                </a>
                , and{" "}
                <a className="link" href={TOOL_LINKS.grid.href} target="_blank" rel="noopener noreferrer">
                  image grid split
                </a>
                .
              </p>
            )}
            <pre className="code" tabIndex={0}>
              <code>{`npx shadcn@latest add ${registryUrl("arc-ring")}`}</code>
            </pre>
          </div>
          <div>
            <h2 id="faq-title" className="h2">
              {t.home.faqTitle}
            </h2>
            {t.home.faq.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p className="prose">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
