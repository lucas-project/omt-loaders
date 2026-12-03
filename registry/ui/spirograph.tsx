/*!
 * Spirograph loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Spirograph",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const sc=6.2, NP=260, STEP=.045, pt=(u: number)=>[48+sc*(2*Math.cos(u)+5*Math.cos(2/3*u)),48+sc*(2*Math.sin(u)-5*Math.sin(2/3*u))];
      return (t=>{
        const u0=t*.0054; // the head advances 0.09 rad per 16.7 ms, as in the original
        x.clearRect(0,0,96,96);
        const col=P(16);
        for(let i=0;i<NP;i++){
          const k=(i+1)/NP,q=pt(u0-(NP-1-i)*STEP);
          dot(x,q[0],q[1],.5+1.4*k,col[Math.floor(k*15)],.06+.94*k);
        }
        x.globalAlpha=1;
      });
  }
};

function Spirograph(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Spirograph };
