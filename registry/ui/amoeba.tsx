/*!
 * Amoeba loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Amoeba",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    return (t=>{
        const w=.003*t;
        x.clearRect(0,0,96,96);
        x.globalAlpha=.92;x.fillStyle=TH.c1;x.beginPath();
        for(let a=0;a<=TAU+.01;a+=.05){
          const r=30*(1+.11*Math.sin(2*a+w)+.09*Math.sin(3*a-1.4*w)+.07*Math.sin(5*a+.9*w)+.04*Math.sin(7*a-.6*w));
          const X=48+r*Math.cos(a),Y=48+r*Math.sin(a);a===0?x.moveTo(X,Y):x.lineTo(X,Y);
        }
        x.closePath();x.fill();
        dot(x,48+4*Math.cos(w*.7),48+4*Math.sin(w*.9),6,TH.c2,1);
        for(let i=0;i<4;i++){const a=i*TAU/4+t*.0008;dot(x,48+15*Math.cos(a)+2*Math.sin(w+i),48+15*Math.sin(a),2.4,TH.c2,.7)}
        x.globalAlpha=1;
      });
  }
};

function Amoeba(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Amoeba };
