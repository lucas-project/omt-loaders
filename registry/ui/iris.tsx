/*!
 * Iris loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Iris",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=72,rn: any[]=[],ci: any[]=[];
      for(let i=0;i<N;i++){const f=Math.abs(Math.sin(i*12.9898)*43758.5453)%1;rn.push(33+7*f);ci.push(Math.floor(f*10))}
      return (t=>{
        const rp=9+7*(.5-.5*Math.cos(t*.0028)),col=P(10);
        x.clearRect(0,0,96,96);x.lineWidth=1.1;x.lineCap='round';
        for(let i=0;i<N;i++){
          const a=i*TAU/N,w=.5+.5*Math.sin(i*.7-t*.004);
          x.globalAlpha=.3+.7*w;x.strokeStyle=col[ci[i]];
          x.beginPath();x.moveTo(48+rp*Math.cos(a),48+rp*Math.sin(a));x.lineTo(48+rn[i]*Math.cos(a),48+rn[i]*Math.sin(a));x.stroke();
        }
        x.globalAlpha=.5;x.strokeStyle=TH.c1;x.lineWidth=1.4;x.beginPath();x.arc(48,48,42,0,TAU);x.stroke();
        x.globalAlpha=.95;x.strokeStyle=TH.c2;x.lineWidth=1.6;x.beginPath();x.arc(48,48,rp,0,TAU);x.stroke();
        for(let i=0;i<36;i++){const a=i*TAU/36;dot(x,48+(rp+(24-rp)*.5+10)*Math.cos(a),48+(rp+(24-rp)*.5+10)*Math.sin(a),.9,TH.c2,.6)}
        x.globalAlpha=1;
      });
  }
};

function Iris(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Iris };
