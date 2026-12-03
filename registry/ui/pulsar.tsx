/*!
 * Pulsar loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Pulsar",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    return (t=>{
        const a=t*.0045,rp=((a/Math.PI)%1);
        x.clearRect(0,0,96,96);
        x.strokeStyle=TH.c1;x.lineWidth=1;x.globalAlpha=(1-rp)*.55;x.beginPath();x.arc(48,48,4+40*rp,0,TAU);x.stroke();
        ([[.2,TH.c1,.38],[.07,TH.c2,.8]] as [number,string,number][]).forEach(([w,col,al])=>{
          x.fillStyle=col;x.globalAlpha=al;
          [0,Math.PI].forEach(o=>{x.beginPath();x.moveTo(48,48);x.lineTo(48+44*Math.cos(a+o-w),48+44*Math.sin(a+o-w));x.lineTo(48+44*Math.cos(a+o+w),48+44*Math.sin(a+o+w));x.closePath();x.fill()});
        });
        dot(x,48,48,4,TH.c2,1);x.globalAlpha=1;
      });
  }
};

function Pulsar(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Pulsar };
