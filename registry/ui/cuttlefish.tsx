/*!
 * Cuttlefish Skin loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Cuttlefish Skin",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    return (t=>{
        const col=P(8);
        x.clearRect(0,0,96,96);
        for(let i=0;i<8;i++)for(let j=0;j<8;j++){
          const v=(Math.sin(i*.62+t*.003)+Math.sin(j*.55-t*.0026)+Math.sin((i+j)*.42+t*.0021))/3,k=(v+1)/2;
          dot(x,9.5+i*11,9.5+j*11,.8+3.8*k,col[Math.min(7,Math.floor(k*8))],.45+.55*k);
        }
        x.globalAlpha=1;
      });
  }
};

function Cuttlefish(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Cuttlefish };
