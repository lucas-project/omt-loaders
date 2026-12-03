/*!
 * Bloom loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Bloom",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const K=6;
      return (t=>{
        const col=P(K);
        x.clearRect(0,0,96,96);
        for(let k=0;k<K;k++){
          const o=.5+.5*Math.sin(t*.003-k*.5),Lk=44*Math.pow(PHI,-k*.5)*(.65+.35*o);
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4+k*137.508*D+o*.15;
            x.globalAlpha=.6;x.fillStyle=col[k];x.beginPath();
            x.ellipse(48+Math.cos(a)*Lk/2,48+Math.sin(a)*Lk/2,Lk/2,Lk*(.14+.08*o),a,0,TAU);x.fill();
          }
        }
        dot(x,48,48,3,TH.c2,1);x.globalAlpha=1;
      });
  }
};

function Bloom(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Bloom };
