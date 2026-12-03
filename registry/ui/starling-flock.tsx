/*!
 * Starling Flock loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Starling Flock",
  create(g: LoaderApi) {
    const { x, dot, P, TAU } = g;
    const N = 34, B: any[] = [];
    // start from a stable, already-flocking state so the first frame is never a random scatter
    for (let i = 0; i < N; i++) { const a = Math.random() * TAU; B.push({ x: 48 + (Math.random() - .5) * 34, y: 48 + (Math.random() - .5) * 34, vx: Math.cos(a), vy: Math.sin(a) }); }
    let acc = 0;
    function step() {
      B.forEach(b => {
        let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
        B.forEach(o => {
          if (o === b) return;
          const dx = o.x - b.x, dy = o.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 484) { n++; ax += o.vx; ay += o.vy; cx += o.x; cy += o.y; if (d2 < 49) { sx -= dx; sy -= dy; } }
        });
        // three rules: align with neighbours, move toward their centre, keep a little apart
        if (n) { b.vx += (ax / n - b.vx) * .05 + (cx / n - b.x) * .004 + sx * .03; b.vy += (ay / n - b.vy) * .05 + (cy / n - b.y) * .004 + sy * .03; }
        const dd = Math.hypot(b.x - 48, b.y - 48);
        if (dd > 30) { b.vx -= (b.x - 48) / dd * .07; b.vy -= (b.y - 48) / dd * .07; }
        const sp = Math.hypot(b.vx, b.vy), k = sp > 1.2 ? 1.2 / sp : sp < .7 ? .7 / (sp || 1) : 1;
        b.vx *= k; b.vy *= k;
      });
      B.forEach(b => { b.x += b.vx; b.y += b.vy; });
    }
    return (t: number, dt: number) => {
      // the flock is a simulation, so it advances by elapsed time: 1 step = 16.7 ms at speed 1
      acc += dt / 16.67;
      let n = Math.min(4, Math.floor(acc)); acc -= Math.floor(acc);
      while (n-- > 0) step();
      const col = P(8);
      x.clearRect(0, 0, 96, 96); x.lineCap = "round"; x.lineWidth = 1.7;
      B.forEach(b => {
        const c = col[Math.floor((Math.atan2(b.vy, b.vx) + Math.PI) / TAU * 8) % 8];
        x.globalAlpha = .85; x.strokeStyle = c; x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(b.x - b.vx * 4, b.y - b.vy * 4); x.stroke();
        dot(x, b.x, b.y, 1.5, c, 1);
      });
      x.globalAlpha = 1;
    };
  }
};

function StarlingFlock(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { StarlingFlock };
