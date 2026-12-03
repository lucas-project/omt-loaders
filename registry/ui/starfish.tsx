/*!
 * Starfish loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Starfish",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    return (t=>{
        const R=38+2.5*Math.sin(t*.003),rot=t*.0004-Math.PI/2,col=P(5);
        x.clearRect(0,0,96,96);
        x.globalAlpha=.92;x.fillStyle=TH.c1;x.beginPath();
        for(let a=0;a<=TAU+.01;a+=.04){
          const r=R*(.34+.66*Math.pow(.5+.5*Math.cos(5*(a-rot)),1.4));
          const X=48+r*Math.cos(a),Y=48+r*Math.sin(a);
          a===0?x.moveTo(X,Y):x.lineTo(X,Y);
        }
        x.closePath();x.fill();
        for(let k=0;k<5;k++){
          const a=rot+k*TAU/5;
          for(let j=1;j<=5;j++){
            const r=R*(.22+.14*j),w=Math.pow(.5+.5*Math.cos(j*.9-t*.006),2);
            dot(x,48+r*Math.cos(a),48+r*Math.sin(a),2.2-.25*j+.4,col[j-1],.25+.75*w);
          }
        }
        dot(x,48,48,3,TH.c2,1);
        x.globalAlpha=1;
      });
  }
};

function Starfish(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Starfish };
