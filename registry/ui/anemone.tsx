/*!
 * Sea Anemone loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Sea Anemone",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const N=12;
      return (t=>{
        x.clearRect(0,0,96,96);x.lineCap='round';x.lineWidth=3.6;
        for(let i=0;i<N;i++){
          const a=i*TAU/N,sw=.4*Math.sin(t*.004-i*.52),w=.5+.5*Math.sin(t*.004-i*.52);
          const bx=48+9*Math.cos(a),by=48+9*Math.sin(a);
          const L=26+5*w,ex=48+(9+L)*Math.cos(a+sw*.5),ey=48+(9+L)*Math.sin(a+sw*.5);
          const mx=48+(9+L*.5)*Math.cos(a+sw),my=48+(9+L*.5)*Math.sin(a+sw);
          const col=i%2?TH.c2:TH.c1;
          x.globalAlpha=.55+.4*w;x.strokeStyle=col;
          x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();
          dot(x,ex,ey,2.3+1.4*w,col,.9);
        }
        dot(x,48,48,7,TH.c2,1);
        x.globalAlpha=1;
      });
  }
};

function Anemone(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Anemone };
