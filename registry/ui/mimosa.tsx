/*!
 * Mimosa loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Mimosa",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=8;
      return (t=>{
        const col=P(N),sw=Math.sin(t*.002)*2.5;
        x.clearRect(0,0,96,96);
        x.strokeStyle=TH.c1;x.lineWidth=2;x.lineCap='round';x.globalAlpha=.9;
        x.beginPath();x.moveTo(48,92);x.quadraticCurveTo(48+sw,50,48+sw*1.2,12);x.stroke();
        for(let k=0;k<N;k++){
          const w=.5+.5*Math.sin(t*.004-k*.6),al=.2+1.15*w,L=19*Math.pow(PHI,-k*.38),y=86-9.4*k,sx=48+sw*(1-(y-12)/80)*1.1;
          [-1,1].forEach(side=>{
            const ang=-Math.PI/2+side*al,cx=sx+Math.cos(ang)*L/2,cy=y+Math.sin(ang)*L/2;
            x.globalAlpha=.92;x.fillStyle=col[k];x.beginPath();x.ellipse(cx,cy,L/2,L*.25,ang,0,TAU);x.fill();
          });
        }
        dot(x,48+sw*1.2,12,2.6,TH.c2,1);
        x.globalAlpha=1;
      });
  }
};

function Mimosa(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Mimosa };
