"use client";

import { useEffect, useState } from "react";

/** Cycles through words in place, each one rising in as the last fades out. */
export function RotatingWord({ words, className, interval = 2200 }: { words: string[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className="relative inline-block" aria-live="polite">
      <span key={i} className={`word-in inline-block ${className ?? ""}`}>
        {words[i]}
      </span>
    </span>
  );
}
