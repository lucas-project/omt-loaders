/*!
 * Little Sun loading animation, from onemilliontools.com
 * MIT License, Copyright (c) 2026 onemilliontools.com
 * Keep this notice in copies of the file. Linking back to onemilliontools.com is appreciated, not required.
 */
"use client";

import * as React from "react";

export interface SunProps extends Omit<React.ComponentProps<"svg">, "ref"> {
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
.omt-sun {
  --omt-c1: #2979FF;
  --omt-c2: #FF9100;
  --omt-speed: 1;
  --omt-size: 96px;
  width: var(--omt-size);
  height: var(--omt-size);
  display: block;
}
.omt-sun-body { fill: none; stroke: var(--omt-c1); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.omt-sun-rays path { fill: none; stroke: var(--omt-c2); stroke-width: 3; stroke-linecap: round; }
.omt-sun-eyes circle { fill: var(--omt-c1); }
.omt-sun-rays {
  transform-box: view-box;
  transform-origin: 48px 48px;
  animation: omt-sun-spin calc(3s / var(--omt-speed)) linear infinite;
}
.omt-sun-eyes {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: omt-sun-blink calc(3s / var(--omt-speed)) linear infinite;
}
@keyframes omt-sun-spin { to { transform: rotate(360deg); } }
@keyframes omt-sun-blink { 0%, 84%, 100% { transform: scaleY(1); } 92% { transform: scaleY(.1); } }
@media (prefers-reduced-motion: reduce) {
  .omt-sun-rays, .omt-sun-eyes { animation: none; }
}
`;

function Sun({ size, speed, c1, c2, style, ...props }: SunProps) {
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
    <svg className="omt-sun" style={vars} {...props} viewBox="0 0 96 96" role="img" aria-label="Loading">
      <g className="omt-sun-rays">
        <path d="M48 18V25" transform="rotate(0 48 48)"/>
        <path d="M48 18V25" transform="rotate(45 48 48)"/>
        <path d="M48 18V25" transform="rotate(90 48 48)"/>
        <path d="M48 18V25" transform="rotate(135 48 48)"/>
        <path d="M48 18V25" transform="rotate(180 48 48)"/>
        <path d="M48 18V25" transform="rotate(225 48 48)"/>
        <path d="M48 18V25" transform="rotate(270 48 48)"/>
        <path d="M48 18V25" transform="rotate(315 48 48)"/>
      </g>
      <circle className="omt-sun-body" cx="48" cy="48" r="15"/>
      <g className="omt-sun-eyes"><circle cx="43" cy="46" r="2.2"/><circle cx="53" cy="46" r="2.2"/></g>
      <path className="omt-sun-body" style={{ strokeWidth: 2.4 }} d="M43 53q5 5 10 0"/>
    </svg>
    </>
  );
}

export { Sun };
