/*!
 * Black Hole loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Black hole",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, fr } = g, N = 150, S: any[] = [];
    for (let i = 0; i < N; i++) S.push({ a: fr(i + 1) * TAU, o: fr(i * 3 + 5) });
    return (t: number, dt: number) => {
      const col = P(8);
      x.clearRect(0, 0, 96, 96);
      S.forEach(s => {
        const p = ((t / 2800) + s.o) % 1, r = 42 - 30 * Math.pow(p, 1.2);
        // Kepler: angular speed grows as r^-1.5, so the inner disk spins faster
        s.a += .004 * Math.pow(20 / r, 1.5) * dt;
        const X = 48 + r * Math.cos(s.a), Y = 48 + r * Math.sin(s.a) * .32, behind = Math.sin(s.a) < 0;
        if (behind && Math.hypot(X - 48, Y - 48) < 11) return;
        dot(x, X, Y, .6 + 1.4 * p, col[Math.min(7, Math.floor(p * 8))], Math.min(1, p * 6) * Math.min(1, (1 - p) * 5) * (.4 + .6 * p));
      });
      // photon ring
      for (let i = 0; i < 40; i++) {
        const a = i * TAU / 40 - t * .01;
        dot(x, 48 + 12.5 * Math.cos(a), 48 + 12.5 * Math.sin(a), .8 + .9 * (.5 + .5 * Math.sin(a * 2)), TH.c2, .35 + .5 * (.5 + .5 * Math.sin(a * 2)));
      }
      x.globalAlpha = 1;
    };
  }
};

function BlackHole(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { BlackHole };
