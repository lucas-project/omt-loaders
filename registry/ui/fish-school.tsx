/*!
 * Fish School Vortex loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Fish School Vortex",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=44,col=[];
      return (t=>{
        const c8=P(8);
        x.clearRect(0,0,96,96);
        for(let i=0;i<N;i++){
          const a=i*TAU/N+t*.0012,rr=26+9*Math.sin(i*2.399963+t*.003),dp=Math.sin(a);
          const X=48+rr*Math.cos(a),Y=48+rr*dp*.55+4*Math.sin(i*1.7+t*.004);
          dot(x,X,Y,1.4+1.6*(dp+1)/2,c8[i%8],.35+.65*(dp+1)/2);
        }
        x.globalAlpha=1;
      });
  }
};

function FishSchool(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { FishSchool };
