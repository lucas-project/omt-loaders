/*!
 * Koi Yin-Yang loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import { CanvasLoader, type CanvasLoaderProps, type LoaderApi, type LoaderSpec } from "@/components/ui/canvas-loader";

const spec: LoaderSpec = {
  w: 96, h: 96, label: "Koi Yin-Yang",
  create(g: LoaderApi) {
    const { x, dot, P, TH, TAU, mix, fr, hx, pal } = g, D = Math.PI / 180, PHI = (1 + Math.sqrt(5)) / 2;
    const M=16,LA=1.15;
      function fish(head: any,col: any,t: any){
        const up=[],lo=[],pos=(s: any,side: any)=>{
          const a=head-s*LA,off=(.4+3.2*s*s)*Math.sin(s*5.2-t*.009);
          let w=s<.78?5.2*Math.pow(Math.sin(Math.PI*Math.min(1,(s+.06)/.84)),.75):.7+(s-.78)/.22*4.2;
          const rr=26+off+side*w;return [48+rr*Math.cos(a),48+rr*Math.sin(a)];
        };
        for(let m=0;m<=M;m++){up.push(pos(m/M,1));lo.push(pos(m/M,-1))}
        const nose=pos(-.03,0),notch=pos(.94,0);
        x.globalAlpha=.94;x.fillStyle=col;x.beginPath();x.moveTo(nose[0],nose[1]);
        up.forEach(q=>x.lineTo(q[0],q[1]));x.lineTo(notch[0],notch[1]);
        for(let m=M;m>=0;m--)x.lineTo(lo[m][0],lo[m][1]);
        x.closePath();x.fill();
        const e=pos(.1,.45);dot(x,e[0],e[1],1.2,'#fff',.95);
      }
      return (t=>{
        x.clearRect(0,0,96,96);
        fish(t*.0014,TH.c1,t);fish(t*.0014+Math.PI,TH.c2,t);
        x.globalAlpha=1;
      });
  }
};

function Koi(props: CanvasLoaderProps) {
  return <CanvasLoader spec={spec} {...props} />;
}

export { Koi };
