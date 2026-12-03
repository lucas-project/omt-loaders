"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_PRESET, HEX_RE, PRESETS, SPEED_MAX, SPEED_MIN } from "../lib/presets";

type Theme = "light" | "dark";

interface Studio {
  c1: string;
  c2: string;
  speed: number;
  presetId: string | null;
  theme: Theme;
  setPreset(id: string): void;
  setC1(c: string): void;
  setC2(c: string): void;
  setSpeed(s: number): void;
  reset(): void;
  toggleTheme(): void;
}

const KEY = "omt-loaders:v1";
const THEME_KEY = "omt-loaders-theme";
const Ctx = createContext<Studio | null>(null);

export function useStudio(): Studio {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStudio must be used inside <StudioProvider>");
  return v;
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const [c1, setC1s] = useState(DEFAULT_PRESET.c1);
  const [c2, setC2s] = useState(DEFAULT_PRESET.c2);
  const [speed, setSpeeds] = useState(1);
  const [theme, setTheme] = useState<Theme>("light");

  // Restore saved choices after hydration (localStorage can be unavailable or empty).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (typeof s.c1 === "string" && HEX_RE.test(s.c1)) setC1s(s.c1);
        if (typeof s.c2 === "string" && HEX_RE.test(s.c2)) setC2s(s.c2);
        if (typeof s.speed === "number") setSpeeds(Math.min(SPEED_MAX, Math.max(SPEED_MIN, s.speed)));
      }
    } catch {
      /* ignore */
    }
    const t = document.documentElement.dataset.theme;
    if (t === "dark" || t === "light") setTheme(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ c1, c2, speed }));
    } catch {
      /* ignore */
    }
  }, [c1, c2, speed]);

  const presetId = useMemo(() => PRESETS.find((p) => p.c1.toLowerCase() === c1.toLowerCase() && p.c2.toLowerCase() === c2.toLowerCase())?.id ?? null, [c1, c2]);

  const setPreset = useCallback((id: string) => {
    const p = PRESETS.find((x) => x.id === id);
    if (p) {
      setC1s(p.c1);
      setC2s(p.c2);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((cur) => {
      const next: Theme = cur === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo<Studio>(
    () => ({
      c1,
      c2,
      speed,
      presetId,
      theme,
      setPreset,
      setC1: (c) => HEX_RE.test(c) && setC1s(c),
      setC2: (c) => HEX_RE.test(c) && setC2s(c),
      setSpeed: (s) => setSpeeds(Math.min(SPEED_MAX, Math.max(SPEED_MIN, s))),
      reset: () => {
        setC1s(DEFAULT_PRESET.c1);
        setC2s(DEFAULT_PRESET.c2);
        setSpeeds(1);
      },
      toggleTheme,
    }),
    [c1, c2, speed, presetId, theme, setPreset, toggleTheme]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
