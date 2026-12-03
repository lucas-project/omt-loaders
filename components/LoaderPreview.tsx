"use client";

import { PREVIEWS } from "./previews.generated";
import type { Loader } from "../lib/registry";

interface Props {
  loader: Loader;
  c1: string;
  c2: string;
  speed: number;
  size: number;
}

/** Renders the very component a visitor installs, not a copy of it. */
export function LoaderPreview({ loader, c1, c2, speed, size }: Props) {
  const Component = PREVIEWS[loader.slug];
  if (!Component) return null;
  return (
    <div className="preview">
      <Component c1={c1} c2={c2} speed={speed} size={size} />
    </div>
  );
}
