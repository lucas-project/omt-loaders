/*!
 * Nautilus loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Nautilus",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const r0=3.2,TM=5.35*Math.PI;
      const S=(th: any)=>{const r=r0*Math.pow(PHI,th/Math.PI);return [r*Math.cos(th),r*Math.sin(th)]};
      const pts=[];for(let th=0;th<=TM;th+=.05)pts.push(S(th));
      const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
      const mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);
      const s=84/Math.max(mxx-mnx,mxy-mny),cx=(mnx+mxx)/2,cy=(mny+mxy)/2;
      const T=(q: any)=>[48+(q[0]-cx)*s,48+(q[1]-cy)*s];
      const sp=pts.map(T),septa: any[]=[];
      for(let th=2*Math.PI+.2;th<=TM;th+=.38)septa.push([T(S(th)),T(S(th-2*Math.PI))]);
      return (t=>{
        x.clearRect(0,0,96,96);
        const col=P(8);
        septa.forEach(([a,b],j)=>{
          const w=Math.pow(.5+.5*Math.cos(j*.5-t*.005),3);
          x.globalAlpha=.12+.88*w;x.strokeStyle=col[Math.min(7,Math.floor(j/septa.length*8))];x.lineWidth=1.2;
          x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();
        });
        x.globalAlpha=.95;x.strokeStyle=TH.c1;x.lineWidth=2.4;x.lineCap='round';x.lineJoin='round';
        x.beginPath();sp.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
        dot(x,sp[0][0],sp[0][1],2.2,TH.c2,1);
        x.globalAlpha=1;
      });
  }
};

function Nautilus(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Nautilus };
