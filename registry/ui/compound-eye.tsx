/*!
 * Compound Eye loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Compound Eye",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const H: any[]=[];
      for(let q=-5;q<=5;q++)for(let r=-5;r<=5;r++){
        if(Math.max(Math.abs(q),Math.abs(r),Math.abs(-q-r))>5)continue;
        const u=Math.sqrt(3)*(q+r/2)/9.4,v=1.5*r/9.4,z=Math.sqrt(Math.max(0,1-u*u-v*v));
        H.push([u,v,z]);
      }
      return (t=>{
        const al=.7*Math.sin(t*.0015),be=.5*Math.sin(t*.0011+1),ca=Math.cos(al),sa=Math.sin(al),cb=Math.cos(be),sb=Math.sin(be),col=P(8);
        x.clearRect(0,0,96,96);
        H.forEach(([X,Y,Z])=>{
          const x1=X*ca+Z*sa,z1=-X*sa+Z*ca,y2=Y*cb-z1*sb,z2=Y*sb+z1*cb;
          if(z2<=.05)return;
          dot(x,48+x1*42,48+y2*42,.6+2.9*z2,col[Math.min(7,Math.floor(z2*8))],.3+.7*z2);
        });
        x.globalAlpha=1;
      });
  }
};

function CompoundEye(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { CompoundEye };
