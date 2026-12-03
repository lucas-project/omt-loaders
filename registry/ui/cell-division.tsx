/*!
 * Cell Division loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Cell Division",
  create(g: LoaderApi) {
    const { x, hx, TH, TAU } = g;
    // metaballs: four blobs whose field values add up; where the sum passes a threshold the pixel is "cell".
    // They are painted into a 192 px buffer once per frame, then scaled onto the visible canvas.
    const W = 192, buf = document.createElement("canvas");
    buf.width = buf.height = W;
    const bg = buf.getContext("2d")!, img = bg.createImageData(W, W), d = img.data;
    const ease = (k: number) => .5 - .5 * Math.cos(Math.PI * k), r2 = 400;
    return (t: number) => {
      const u = (t % 4600) / 4600; // 1 -> 2 -> 4 -> 2 -> 1, ends exactly where it starts
      let a, b;
      if (u < .25) { a = ease(u / .25); b = 0; } else if (u < .5) { a = 1; b = ease((u - .25) / .25); } else if (u < .75) { a = 1 - ease((u - .5) / .25); b = 1; } else { a = 0; b = 1 - ease((u - .75) / .25); }
      const ox = a * 30, oy = b * 30, B = [[96 - ox, 96 - oy], [96 + ox, 96 - oy], [96 - ox, 96 + oy], [96 + ox, 96 + oy]], [R, G, Bl] = hx(TH.c1);
      d.fill(0);
      for (let y = 24; y < 168; y++) for (let X = 24; X < 168; X++) {
        let f = 0;
        for (let i = 0; i < 4; i++) { const dx = X - B[i][0], dy = y - B[i][1]; f += r2 / (dx * dx + dy * dy + 1); }
        const al = Math.max(0, Math.min(1, (f - 1) / .1));
        if (al > 0) { const p = (y * W + X) * 4; d[p] = R; d[p + 1] = G; d[p + 2] = Bl; d[p + 3] = al * 235; }
      }
      bg.clearRect(0, 0, W, W); bg.putImageData(img, 0, 0);
      bg.fillStyle = TH.c2; bg.globalAlpha = .95;
      const seen = new Set();
      B.forEach(q => { const k = q[0].toFixed(1) + "," + q[1].toFixed(1); if (seen.has(k)) return; seen.add(k); bg.beginPath(); bg.arc(q[0], q[1], 5, 0, TAU); bg.fill(); });
      bg.globalAlpha = 1;
      x.clearRect(0, 0, 96, 96); x.globalAlpha = 1;
      x.drawImage(buf, 0, 0, 96, 96);
    };
  }
};

function CellDivision(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { CellDivision };
