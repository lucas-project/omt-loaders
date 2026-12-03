/*!
 * Binary Stars loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Binary Stars",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const d=34,m1=PHI,m2=1,r1=d*m2/(m1+m2),r2=d*m1/(m1+m2);
      return (t=>{
        const a=t*.0035,p1=[48-r1*Math.cos(a),48-r1*Math.sin(a)],p2=[48+r2*Math.cos(a),48+r2*Math.sin(a)],pa=-t*.0011+1;
        const H=[];for(let n=35;n>=0;n--){const aa=(t-n*28)*.0035;H.push([[48-r1*Math.cos(aa),48-r1*Math.sin(aa)],[48+r2*Math.cos(aa),48+r2*Math.sin(aa)]])}
        x.clearRect(0,0,96,96);
        H.forEach((h,i)=>{const k=i/H.length;dot(x,h[0][0],h[0][1],.5+2.6*k,TH.c1,.06+.3*k);dot(x,h[1][0],h[1][1],.5+2.2*k,TH.c2,.06+.3*k)});
        dot(x,p1[0],p1[1],7,TH.c1,1);dot(x,p2[0],p2[1],5.4,TH.c2,1);
        dot(x,48+40*Math.cos(pa),48+40*Math.sin(pa),2,P(2)[0],.9);x.globalAlpha=1;
      });
  }
};

function BinaryStars(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { BinaryStars };
