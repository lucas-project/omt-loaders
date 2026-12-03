/*!
 * Pinecone Spirals loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Pinecone Spirals",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=130;
      return (t=>{
        const col=P(8);
        x.clearRect(0,0,96,96);
        for(let n=1;n<=N;n++){
          const a=n*2.399963+t*.0002,r=3.9*Math.sqrt(n),w=.5+.5*Math.cos(TAU*(n%21)/21-t*.005);
          dot(x,48+r*Math.cos(a),48+r*Math.sin(a),.6+1.3*Math.sqrt(n/N)+1.1*w,col[Math.min(7,Math.floor(w*8))],.25+.75*w);
        }
        x.globalAlpha=1;
      });
  }
};

function Pinecone(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Pinecone };
