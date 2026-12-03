/*!
 * Arc Ring loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Arc ring",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, fr } = g, N = 72;
    return (t: number) => {
      // the ring re-jitters every 70 ms, like a live electric arc
      const step = Math.floor(t / 70), col = P(6);
      x.clearRect(0, 0, 96, 96);
      x.lineWidth = 2; x.lineCap = "round"; x.lineJoin = "round";
      [[32, 1, .0062, 5], [22, -1, .0085, 3.5]].forEach(([R, dir, w, amp]) => {
        const head = dir * t * w, pts = [];
        for (let i = 0; i <= N; i++) { const a = i / N * TAU, j = (fr(i % N + step * 131 + R) - .5) * amp; pts.push([48 + (R + j) * Math.cos(a), 48 + (R + j) * Math.sin(a)]); }
        for (let c = 0; c < 12; c++) {
          const ac = (c * 6 + 3) / N * TAU; let df = (dir * (head - ac)) % TAU; if (df < 0) df += TAU;
          const b = Math.exp(-df * 1.8);
          x.globalAlpha = .12 + .88 * b; x.strokeStyle = col[Math.min(5, Math.floor(b * 6))];
          x.beginPath(); for (let i = c * 6; i <= c * 6 + 6; i++) { const q = pts[i]; i === c * 6 ? x.moveTo(q[0], q[1]) : x.lineTo(q[0], q[1]); } x.stroke();
        }
      });
      dot(x, 48, 48, 3.4, TH.c2, 1); x.globalAlpha = 1;
    };
  }
};

function ArcRing(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { ArcRing };
