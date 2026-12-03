/*!
 * Atom loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Atom",
  create(g: LoaderApi) {
    const { x, dot, P, TH } = g, D = Math.PI / 180;
    // three orbital planes, 60 degrees apart; the orbits themselves are never drawn
    const rots = [0, 60, 120].map(d => d * D);
    return (t: number) => {
      const col = P(3);
      x.clearRect(0, 0, 96, 96);
      [[-1.4, -.8], [1.2, -.9], [0, 1.5]].forEach(([a, b]) => dot(x, 48 + a, 48 + b, 2.4, TH.c2, 1));
      for (let k = 0; k < 3; k++) {
        const cr = Math.cos(rots[k]), sr = Math.sin(rots[k]);
        for (let j = 12; j >= 0; j--) {
          const th = t * .0065 * (1 + .07 * k) + k * 2.1 - j * .17, lx = 34 * Math.cos(th), ly = 11 * Math.sin(th), depth = .5 + .5 * Math.sin(th);
          dot(x, 48 + lx * cr - ly * sr, 48 + lx * sr + ly * cr, (j === 0 ? 3.1 : 2.3 * (1 - j / 13)) * (.75 + .5 * depth), col[k], (1 - j / 13) * (.45 + .55 * depth));
        }
      }
      x.globalAlpha = 1;
    };
  }
};

function Atom(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Atom };
