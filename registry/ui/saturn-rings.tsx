/*!
 * Saturn Rings loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Saturn Rings",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=130,Pt: any[]=[],tilt=-.35,ct=Math.cos(tilt),st=Math.sin(tilt);
      for(let i=0;i<N;i++){const r=16+14*fr(i+1);Pt.push([r,fr(i*5+2)*TAU,.0045*Math.pow(20/r,1.5),(r-16)/14])}
      return (t=>{
        const col=P(8);
        const pos=Pt.map(([r,p0,w,k])=>{const a=p0+w*t,X=r*Math.cos(a),Y=r*Math.sin(a)*.32;return [48+X*ct-Y*st,48+X*st+Y*ct,Math.sin(a),k]});
        x.clearRect(0,0,96,96);
        pos.filter(q=>q[2]<0).forEach(q=>dot(x,q[0],q[1],.8+.3*q[3],col[Math.floor(q[3]*7.99)],.45));
        dot(x,48,48,11,TH.c1,1);
        pos.filter(q=>q[2]>=0).forEach(q=>dot(x,q[0],q[1],1.1+.5*q[3],col[Math.floor(q[3]*7.99)],.95));
        x.globalAlpha=1;
      });
  }
};

function SaturnRings(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { SaturnRings };
