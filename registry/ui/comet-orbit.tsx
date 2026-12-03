/*!
 * Comet Orbit loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 128, h: 96, label: "Comet orbit",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, W, H } = g;
    const A = 26, E = .8, B = A * Math.sqrt(1 - E * E), C = A * E, CX = 64, CY = 48, T = 2600, Pp: any[] = [];
    let acc = 0;
    // Kepler's equation  M = E - e sin E  solved by fixed-point iteration
    const pos = (tt: number) => {
      const M = TAU * (((tt % T) + T) % T) / T;
      let En = M;
      for (let i = 0; i < 8; i++) En = M + E * Math.sin(En);
      return [CX + A * Math.cos(En), CY + B * Math.sin(En)];
    };
    return (t: number, dt: number) => {
      const dn = Math.min(3, dt / 16.67), c = pos(t), c0 = pos(t - 16.67);
      const vx = c[0] - c0[0], vy = c[1] - c0[1], sx = CX + C, sy = CY;
      const dx = c[0] - sx, dy = c[1] - sy, dist = Math.hypot(dx, dy), ux = dx / dist, uy = dy / dist;
      const inten = Math.min(1, 14 / dist);
      acc += dn * (2 + 3 * inten);
      while (acc >= 1) {
        acc--;
        // dust tail: inherits the comet's velocity, so it curves
        Pp.push({ x: c[0], y: c[1], vx: vx * .4 + ux * (.3 + Math.random() * .35) + (Math.random() - .5) * .12, vy: vy * .4 + uy * (.3 + Math.random() * .35) + (Math.random() - .5) * .12, age: 0, life: 34, k: 0, i: inten });
        // ion tail: always points straight away from the sun
        Pp.push({ x: c[0], y: c[1], vx: ux * 1.15, vy: uy * 1.15, age: 0, life: 22, k: 1, i: inten });
      }
      const drag = Math.pow(.955, dn);
      for (let n = Pp.length - 1; n >= 0; n--) {
        const q = Pp[n];
        q.age += dn;
        if (q.age >= q.life) { Pp.splice(n, 1); continue; }
        if (q.k) { const rx = q.x - sx, ry = q.y - sy, rl = Math.hypot(rx, ry) || 1; q.vx = rx / rl * 1.15; q.vy = ry / rl * 1.15; }
        else { q.vx *= drag; q.vy *= drag; }
        q.x += q.vx * dn; q.y += q.vy * dn;
      }
      x.clearRect(0, 0, W, H);
      const ion = P(3)[1];
      Pp.forEach(q => {
        const f = 1 - q.age / q.life;
        // fade out near the canvas edge so the tail is never cut off
        const e = Math.max(0, Math.min(1, Math.min(q.x - 3, W - 3 - q.x, q.y - 3, H - 3 - q.y) / 10));
        if (e <= 0) return;
        q.k ? dot(x, q.x, q.y, .4 + .9 * f, ion, .6 * f * e * (.4 + .6 * q.i))
            : dot(x, q.x, q.y, .5 + 1.5 * f, TH.c1, .5 * f * e * (.4 + .6 * q.i));
      });
      dot(x, sx, sy, 9, TH.c2, .25); dot(x, sx, sy, 5, TH.c2, 1);
      dot(x, c[0], c[1], 5.5, TH.c1, .28); dot(x, c[0], c[1], 2.4, TH.c1, 1); dot(x, c[0], c[1], 1, TH.c2, 1);
      x.globalAlpha = 1;
    };
  }
};

function CometOrbit(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { CometOrbit };
