/*!
 * Golden Fractal Tree loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Golden Fractal Tree",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    return (t=>{
        const tt=t%4600,g=Math.min(1,tt/2800)*8,fade=tt>3800?1-(tt-3800)/800:1,col=P(8);
        x.clearRect(0,0,96,96);x.lineCap='round';
        (function br(px,py,len,ang,d){
          const grow=Math.max(0,Math.min(1,g-d));
          if(grow<=0)return;
          const a=ang+Math.sin(t*.0015+d*.5)*.04*d,l=len*grow,ex=px+Math.sin(a)*l,ey=py-Math.cos(a)*l;
          x.globalAlpha=fade;x.strokeStyle=col[d];x.lineWidth=Math.max(.6,2.6*Math.pow(.66,d));
          x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke();
          if(d>=7){dot(x,ex,ey,1.4*grow,TH.c2,fade);return}
          if(grow<1)return;
          br(ex,ey,len/PHI,a+36*D,d+1);br(ex,ey,len/PHI,a-36*D,d+1);
        })(48,92,23,0,0);
        x.globalAlpha=1;
      });
  }
};

function GoldenTree(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { GoldenTree };
