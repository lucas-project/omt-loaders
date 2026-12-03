/*!
 * Lightning loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Lightning",
  create(g: LoaderApi) {
    const { x, dot, TH, TAU, mix } = g, T = 1300;
    let main: any = null, brs: any[] = [], cyc = -1, ex = 48;
    const CL = [[22, 22, 9], [33, 16, 12], [48, 13, 14], [63, 17, 12], [72, 23, 7], [44, 24, 12], [58, 25, 10], [30, 26, 7]];
    const HL = [[33, 12, 8], [48, 9, 9], [62, 13, 7], [23, 18, 5]];

    // midpoint displacement: the offset is proportional to the segment length
    function bolt(x0: any, y0: any, x1: any, y1: any, rough: any, depth: any) {
      let pts = [[x0, y0], [x1, y1]];
      for (let d = 0; d < depth; d++) {
        const n = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, off = (Math.random() - .5) * len * rough;
          n.push(a); n.push([(a[0] + b[0]) / 2 - dy / len * off, (a[1] + b[1]) / 2 + dx / len * off]);
        }
        n.push(pts[pts.length - 1]); pts = n;
      }
      return pts;
    }
    function stroke3(pts: any, al: any, w: any) {
      ([[7, .22, TH.c1], [3, .5, TH.c1], [1.4, 1, TH.c2]] as [number, number, string][]).forEach(([lw, a, col]) => {
        x.globalAlpha = Math.min(1, a * al); x.strokeStyle = col; x.lineWidth = lw * w; x.lineCap = "round"; x.lineJoin = "round";
        x.beginPath(); pts.forEach((q: any, j: any) => j ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.stroke();
      });
    }
    function gen() {
      const sx = 36 + Math.random() * 24; ex = sx + (Math.random() - .5) * 26;
      main = bolt(sx, 28, ex, 89, .5, 6); brs = [];
      const n = main.length, ks = [.22, .4, .58, .74].map(f => Math.floor(f * n + Math.random() * 4));
      ks.forEach((k, i) => {
        const s = main[k], dir = (i % 2 ? 1 : -1) * (Math.random() > .2 ? 1 : -1), ang = Math.PI / 2 + dir * (.55 + Math.random() * .5), len = 16 + Math.random() * 16;
        const e = [s[0] + Math.cos(ang) * len, Math.min(88, s[1] + Math.sin(ang) * len)];
        const pts = bolt(s[0], s[1], e[0], e[1], .5, 4);
        brs.push({ root: k, pts, w: .55 });
        if (Math.random() < .7) {
          const j = Math.floor(pts.length * (.4 + Math.random() * .3)), q = pts[j], a2 = ang + dir * (.5 + Math.random() * .4), l2 = len * .5;
          brs.push({ root: k + j * .5, pts: bolt(q[0], q[1], q[0] + Math.cos(a2) * l2, Math.min(88, q[1] + Math.sin(a2) * l2), .5, 3), w: .35 });
        }
      });
    }
    return (t: number) => {
      const c = Math.floor(t / T), p = (t % T) / T;
      if (c !== cyc) { cyc = c; gen(); }
      // stepped leader (0 to 16 %) -> return stroke flash -> second flicker -> afterglow
      const LD = .16, f = Math.min(1, p / LD);
      let b = 0;
      if (p >= LD) { const q = p - LD; b = Math.exp(-q * 5.5) * (.75 + .25 * Math.cos(q * 40)) + .6 * Math.exp(-Math.pow((q - .2) * 16, 2)); }
      const cf = p < LD ? .12 * f : Math.min(1, b);
      x.clearRect(0, 0, 96, 96);
      dot(x, 48, 22, 36, TH.c2, .28 * cf);
      const base = mix(TH.c1, TH.c2, .5 * cf), hl = mix(mix(TH.c1, "#ffffff", .28), TH.c2, .75 * cf);
      x.globalAlpha = 1; x.fillStyle = base; x.beginPath(); CL.forEach(([cx, cy, r]) => { x.moveTo(cx + r, cy); x.arc(cx, cy, r, 0, TAU); }); x.fill();
      x.fillStyle = hl; x.globalAlpha = .85; x.beginPath(); HL.forEach(([cx, cy, r]) => { x.moveTo(cx + r, cy); x.arc(cx, cy, r, 0, TAU); }); x.fill();
      const nM: any = main.length, rev = p < LD ? f * (nM - 1) : nM - 1, al = p < LD ? .7 : b, w = p < LD ? .5 : .8;
      if (al > .02) {
        stroke3(main.slice(0, Math.floor(rev) + 1), al, w);
        brs.forEach(br => {
          let m = br.pts.length;
          if (p < LD) m = Math.floor((rev - br.root) * 1.3);
          if (m >= 2) stroke3(br.pts.slice(0, Math.min(br.pts.length, m)), al * .9, br.w * (p < LD ? .7 : 1));
        });
      }
      if (p >= LD && b > .03) { dot(x, ex, 88, 12 * b, TH.c2, .35 * b); dot(x, ex, 88, 5 * b, TH.c2, .7 * b); }
      x.globalAlpha = 1;
    };
  }
};

function Lightning(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Lightning };
