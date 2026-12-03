/*!
 * Jellyfish loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Jellyfish",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    return (t=>{
        const p=(t%1900)/1900,q=p<.35?Math.sin(p/.35*Math.PI/2):Math.cos((p-.35)/.65*Math.PI/2);
        const cy=34-6*q,rx=23*(1-.22*q),ry=17*(1+.2*q);
        x.clearRect(0,0,96,96);
        x.lineCap='round';x.lineWidth=1;x.strokeStyle=TH.c2;
        for(let i=0;i<7;i++){
          const bx=48+(i-3)*rx*.29;
          x.globalAlpha=.75;x.beginPath();x.moveTo(bx,cy+2);
          for(let k=1;k<=18;k++)x.lineTo(bx+Math.sin(k*.35-t*.005+i*.7)*(1+k*.18)*(1+.6*q),cy+2+k*2);
          x.stroke();
        }
        x.beginPath();
        for(let a=0;a<=Math.PI;a+=.1)x.lineTo(48+rx*Math.cos(a),cy-ry*Math.sin(a));
        for(let a=Math.PI;a>=0;a-=.35)x.lineTo(48+rx*Math.cos(a),cy+1.8*Math.sin(a*6+t*.004));
        x.closePath();
        x.globalAlpha=.3;x.fillStyle=TH.c1;x.fill();
        x.globalAlpha=.95;x.strokeStyle=TH.c1;x.lineWidth=1.8;x.stroke();
        [-6,-2,2,6].forEach(o=>dot(x,48+o,cy-ry*.45,1.8,TH.c2,.7));
        x.globalAlpha=1;
      });
  }
};

function Jellyfish(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Jellyfish };
