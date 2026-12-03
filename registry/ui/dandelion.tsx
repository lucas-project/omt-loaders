/*!
 * Dandelion loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Dandelion",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=64;
      return (t=>{
        const col=P(8);
        x.clearRect(0,0,96,96);
        for(let j=0;j<N;j++){
          const q=.5-.5*Math.cos(TAU*(t/4400-j/N*.3)),b=4.5*Math.sqrt(j+.5),a=j*2.399963+.5*q,r=b*(.25+.95*q);
          dot(x,48+r*Math.cos(a),48+r*Math.sin(a),.9+1.3*q,col[Math.min(7,Math.floor(q*8))],.45+.55*q);
        }
        dot(x,48,48,3.4,TH.c2,1);x.globalAlpha=1;
      });
  }
};

function Dandelion(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Dandelion };
