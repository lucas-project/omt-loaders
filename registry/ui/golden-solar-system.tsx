/*!
 * Golden Solar System loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Golden Solar System",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const col=P(5);
      return (t=>{
        x.clearRect(0,0,96,96);
        dot(x,48,48,4.5,TH.c2,1);
        for(let k=0;k<5;k++){
          const R=6.5*Math.pow(PHI,k),a=k*2.399963+.006*Math.pow(6.5/R,1.5)*t;
          dot(x,48+R*Math.cos(a),48+R*Math.sin(a),1.4+.5*k,col[k],1);
        }
        x.globalAlpha=1;
      });
  }
};

function GoldenSolarSystem(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { GoldenSolarSystem };
