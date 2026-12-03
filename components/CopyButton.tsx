"use client";

import { useRef, useState } from "react";

interface Props {
  /** Pass either a ready string (works from server components) or a function that builds it on click. */
  text?: string;
  getText?: () => string;
  label: string;
  doneLabel: string;
  className?: string;
}

function legacyCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(ta);
  }
}

export function CopyButton({ text: fixed, getText, label, doneLabel, className = "btn" }: Props) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  async function copy() {
    const text = fixed ?? getText?.() ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      legacyCopy(text);
    }
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
  }

  return (
    <button type="button" className={className} onClick={copy}>
      <span>{done ? doneLabel : label}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {done ? doneLabel : ""}
      </span>
    </button>
  );
}
