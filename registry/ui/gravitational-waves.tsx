/*!
 * Gravitational Waves loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Gravitational waves",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU } = g, K = TAU * 5;
    // chirp: the orbit speeds up as the pair spirals in, theta = K (1 - (1 - p)^0.625)
    const th = (p: number) => K * (1 - Math.pow(1 - p, .625));
    return (t: number) => {
      const T = 3200, p = (t % T) / T, col = P(6);
      x.clearRect(0, 0, 96, 96);
      for (let arm = 0; arm < 2; arm++) for (let r = 6; r <= 44; r += 1.7) {
        let pr = p - r * .0125; if (pr < 0) pr += 1;
        const amp = .25 + .75 * pr * pr, a = th(pr) + arm * Math.PI;
        dot(x, 48 + r * Math.cos(a), 48 + r * Math.sin(a), .5 + 1.1 * amp, col[Math.min(5, Math.floor(amp * 6))], .75 * amp * (1 - r / 52));
      }
      if (p < .97) {
        // separation shrinks as d ~ (1 - p)^(1/4)
        const d = 15 * Math.pow(1 - p, .25), a = th(p);
        dot(x, 48 + d * Math.cos(a), 48 + d * Math.sin(a), 3.8, TH.c1, 1);
        dot(x, 48 - d * Math.cos(a), 48 - d * Math.sin(a), 3.8, TH.c2, 1);
      } else {
        const k = (p - .97) / .03;
        x.strokeStyle = TH.c2; x.lineWidth = 2 * (1 - k) + .5; x.globalAlpha = 1 - k;
        x.beginPath(); x.arc(48, 48, 4 + 40 * k, 0, TAU); x.stroke();
        dot(x, 48, 48, 5 * (1 - k) + 1, TH.c2, 1 - k);
      }
      x.globalAlpha = 1;
    };
  }
};

function GravitationalWaves(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { GravitationalWaves };
