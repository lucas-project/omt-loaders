/*!
 * Moon Phases loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Moon phases",
  create(g: LoaderApi) {
    const { x, dot, TH, TAU } = g, R = 26;
    return (t: number) => {
      const ph = (t % 3000) / 3000 * TAU, wax = ph <= Math.PI, cp = Math.cos(ph), sg = wax ? 1 : -1;
      x.clearRect(0, 0, 96, 96);
      dot(x, 48, 48, R, TH.c1, .28);
      x.globalAlpha = .96; x.fillStyle = TH.c2; x.beginPath();
      // the lit edge is a half circle, the terminator is a half ellipse x = R cos(phase)
      for (let y = -R; y <= R; y += 1.5) { const s = Math.sqrt(Math.max(0, R * R - y * y)); y === -R ? x.moveTo(48 + sg * s, 48 + y) : x.lineTo(48 + sg * s, 48 + y); }
      for (let y = R; y >= -R; y -= 1.5) { const s = Math.sqrt(Math.max(0, R * R - y * y)); x.lineTo(48 + (wax ? cp : -cp) * s, 48 + y); }
      x.closePath(); x.fill(); x.globalAlpha = 1;
    };
  }
};

function MoonPhases(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { MoonPhases };
