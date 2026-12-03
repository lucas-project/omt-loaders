/*!
 * Synchronising Fireflies loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Synchronising Fireflies",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=44,pos: any[]=[],th: any[]=[],om: any[]=[];
      for(let i=0;i<N;i++){const r=5.8*Math.sqrt(i+.5),a=i*2.399963;pos.push([48+r*Math.cos(a),48+r*Math.sin(a)]);th.push(Math.random()*TAU);om.push(4+(Math.random()-.5)*1.4)}
      return ((t,dt)=>{
        const K=1+Math.sin(t*.0006);
        let cx=0,sy=0;
        for(let i=0;i<N;i++){cx+=Math.cos(th[i]);sy+=Math.sin(th[i])}
        cx/=N;sy/=N;
        const R=Math.hypot(cx,sy),psi=Math.atan2(sy,cx);
        x.clearRect(0,0,96,96);
        for(let i=0;i<N;i++){
          th[i]+=(om[i]+K*R*Math.sin(psi-th[i]))*dt*.001;
          const b=Math.pow(.5+.5*Math.cos(th[i]),6);
          dot(x,pos[i][0],pos[i][1],.9+2.4*b,b>.5?TH.c2:TH.c1,.2+.8*b);
        }
        x.globalAlpha=1;
      });
  }
};

function Fireflies(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Fireflies };
