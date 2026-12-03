"use client";

/*!
 * Shared runtime for the canvas loaders from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
import * as React from "react";

import { cn } from "@/lib/utils";

/** Helpers handed to every loader's `create()`. */
export interface LoaderApi {
  x: CanvasRenderingContext2D;
  W: number;
  H: number;
  TAU: number;
  /** Live colours; `v` changes whenever they do. */
  TH: { c1: string; c2: string; v: number };
  /** `n` colours from c1 to c2, cached. */
  P: (n: number) => string[];
  pal: (c1: string, c2: string, n: number) => string[];
  mix: (c1: string, c2: string, k: number) => string;
  hx: (c: string) => number[];
  /** Deterministic pseudo-random number in [0, 1). */
  fr: (v: number) => number;
  dot: (x: CanvasRenderingContext2D, px: number, py: number, r: number, col: string, al: number) => void;
}

export interface LoaderSpec {
  w: number;
  h: number;
  label?: string;
  create: (g: LoaderApi) => (t: number, dt: number) => void;
}

interface Options {
  c1: string;
  c2: string;
  speed: number;
  size: number;
}

/** Draws `spec` into `root`. Pauses off screen, in hidden tabs and with reduced motion. */
function mountLoader(root: HTMLElement, spec: LoaderSpec, opts: Partial<Options>) {
  const o: Options = { c1: "#2979FF", c2: "#FF9100", speed: 1, size: 96 };
  (Object.keys(opts) as (keyof Options)[]).forEach((k) => {
    const v = opts[k];
    if (v != null) (o as unknown as Record<string, unknown>)[k] = v;
  });
  const TAU = Math.PI * 2;
  const TH = { c1: o.c1, c2: o.c2, v: 0 };
  const cache: Record<string, string[]> = {};
  const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const rgb = (a: number[], b: number[], k: number) =>
    "rgb(" + a.map((v, j) => Math.round(v + (b[j]! - v) * k)).join() + ")";
  const mix = (c1: string, c2: string, k: number) => rgb(hx(c1), hx(c2), k);
  const pal = (c1: string, c2: string, n: number) => {
    const a = hx(c1);
    const b = hx(c2);
    const r: string[] = [];
    for (let i = 0; i < n; i++) r.push(rgb(a, b, n > 1 ? i / (n - 1) : 0));
    return r;
  };
  const P = (n: number) => {
    const key = n + ":" + TH.v;
    return cache[key] || (cache[key] = pal(TH.c1, TH.c2, n));
  };
  const fr = (v: number) => Math.abs(Math.sin(v * 12.9898) * 43758.5453) % 1;
  const dot = (x: CanvasRenderingContext2D, px: number, py: number, r: number, col: string, al: number) => {
    x.globalAlpha = al;
    x.fillStyle = col;
    x.beginPath();
    x.arc(px, py, r, 0, TAU);
    x.fill();
  };

  const cv = document.createElement("canvas");
  cv.setAttribute("role", "img");
  cv.setAttribute("aria-label", spec.label || "Loading");
  cv.style.display = "block";
  const x = cv.getContext("2d")!;
  const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
  const applySize = () => {
    const k = o.size / 96;
    const s = dpr * k;
    cv.width = Math.round(spec.w * s);
    cv.height = Math.round(spec.h * s);
    cv.style.width = spec.w * k + "px";
    cv.style.height = spec.h * k + "px";
    x.setTransform(s, 0, 0, s, 0, 0);
  };

  const draw = spec.create({ x, W: spec.w, H: spec.h, TAU, TH, P, pal, mix, hx, fr, dot });
  let VT = 0;
  let last = 0;
  let raf = 0;
  let running = false;
  let visible = true;
  const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  const frame = (t: number) => {
    raf = 0;
    if (!running) return;
    const d = t - last;
    let dt = 0;
    last = t;
    if (d > 0 && d < 200) {
      dt = d * o.speed;
      VT += dt;
    }
    draw(VT, dt);
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (running) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  const still = () => {
    for (let i = 0; i < 120; i++) {
      VT += 16.7;
      draw(VT, 16.7);
    }
  };
  const sync = () => {
    if (mq.matches) {
      stop();
      still();
    } else if (visible && !document.hidden) start();
    else stop();
  };
  const io = window.IntersectionObserver
    ? new IntersectionObserver((e) => {
        visible = e[0]!.isIntersecting;
        sync();
      })
    : null;
  if (io) io.observe(cv);
  document.addEventListener("visibilitychange", sync);
  if ("addEventListener" in mq) mq.addEventListener("change", sync);

  root.appendChild(cv);
  applySize();
  sync();

  return {
    set(n: Partial<Options>) {
      if (n.c1 || n.c2) {
        TH.c1 = n.c1 || TH.c1;
        TH.c2 = n.c2 || TH.c2;
        TH.v++;
      }
      if (n.speed != null) o.speed = n.speed;
      if (n.size != null && n.size !== o.size) {
        o.size = n.size;
        applySize();
      }
      if (mq.matches) draw(VT, 0);
    },
    destroy() {
      stop();
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if ("removeEventListener" in mq) mq.removeEventListener("change", sync);
      if (cv.parentNode) cv.parentNode.removeChild(cv);
    },
  };
}

export interface CanvasLoaderProps extends React.ComponentProps<"div"> {
  /** Height of the animation in px (the logical box is 96 px tall). */
  size?: number;
  /** Playback speed, 1 = normal. */
  speed?: number;
  /** Main colour, as #RRGGBB. */
  c1?: string;
  /** Second colour, as #RRGGBB. */
  c2?: string;
}

function CanvasLoader({
  spec,
  size = 96,
  speed = 1,
  c1 = "#2979FF",
  c2 = "#FF9100",
  className,
  ...props
}: CanvasLoaderProps & { spec: LoaderSpec }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const api = React.useRef<ReturnType<typeof mountLoader> | null>(null);
  const latest = React.useRef({ c1, c2, speed, size });
  latest.current = { c1, c2, speed, size };

  React.useEffect(() => {
    if (!ref.current) return;
    api.current = mountLoader(ref.current, spec, latest.current);
    return () => {
      api.current?.destroy();
      api.current = null;
    };
  }, [spec]);

  React.useEffect(() => {
    api.current?.set({ c1, c2, speed, size });
  }, [c1, c2, speed, size]);

  return <div ref={ref} className={cn("inline-block leading-none", className)} {...props} />;
}

export { CanvasLoader };
