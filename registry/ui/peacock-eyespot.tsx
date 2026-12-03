/*!
 * Peacock Eyespot loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import * as React from "react";

export interface PeacockEyespotProps extends Omit<React.ComponentProps<"svg">, "ref"> {
  /** Width and height in px. */
  size?: number;
  /** Playback speed, 1 = normal. */
  speed?: number;
  /** Main colour, any CSS colour. */
  c1?: string;
  /** Second colour, any CSS colour. */
  c2?: string;
}

const css = `
.omt-eye {
  --omt-c1: #2979FF;
  --omt-c2: #FF9100;
  --omt-speed: 1;
  --omt-size: 96px;
  width: var(--omt-size);
  height: var(--omt-size);
  display: block;
}
.omt-eye-r {
  transform-box: fill-box;
  transform-origin: center;
  animation: omt-eye calc(1.3s / var(--omt-speed)) ease-in-out infinite;
}
.omt-eye-r.r0, .omt-eye-r.r2, .omt-eye-r.r4 { fill: var(--omt-c1); }
.omt-eye-r.r1, .omt-eye-r.r3 { fill: var(--omt-c2); }
.omt-eye-r.r1 { animation-delay: calc(.13s / var(--omt-speed)); }
.omt-eye-r.r2 { animation-delay: calc(.26s / var(--omt-speed)); }
.omt-eye-r.r3 { animation-delay: calc(.39s / var(--omt-speed)); }
.omt-eye-r.r4 { animation-delay: calc(.52s / var(--omt-speed)); }
@keyframes omt-eye { 0%, 100% { transform: scale(1); } 50% { transform: scale(.8); } }
@media (prefers-reduced-motion: reduce) {
  .omt-eye-r { animation: none; }
}
`;

function PeacockEyespot({ size, speed, c1, c2, style, ...props }: PeacockEyespotProps) {
  const vars = {
    ...(c1 ? { "--omt-c1": c1 } : null),
    ...(c2 ? { "--omt-c2": c2 } : null),
    ...(speed != null ? { "--omt-speed": speed } : null),
    ...(size != null ? { "--omt-size": size + "px" } : null),
    ...style,
  } as React.CSSProperties;
  return (
    <>
      <style>{css}</style>
    <svg className="omt-eye" style={vars} {...props} viewBox="0 0 100 100" role="img" aria-label="Loading">
      <circle className="omt-eye-r r0" cx="50" cy="50" r="44.00"/>
      <circle className="omt-eye-r r1" cx="50" cy="50" r="27.19"/>
      <circle className="omt-eye-r r2" cx="50" cy="50" r="16.81"/>
      <circle className="omt-eye-r r3" cx="50" cy="50" r="10.39"/>
      <circle className="omt-eye-r r4" cx="50" cy="50" r="6.42"/>
    </svg>
    </>
  );
}

export { PeacockEyespot };
