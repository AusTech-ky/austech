"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  sun: { back: "bg-sun-soft", dot: "bg-sun", ink: "text-sun-ink" },
  sea: { back: "bg-sea-soft", dot: "bg-sea", ink: "text-sea" },
  coral: { back: "bg-coral-soft", dot: "bg-coral", ink: "text-coral" },
};

/**
 * A card that shows a business headache, and flips to what changes once it's fixed.
 * Hover flips it on desktop; a tap (or Enter/Space) flips it anywhere.
 */
export function FlipCard({
  before,
  title,
  example,
  tone,
}: {
  before: string;
  title: string;
  example: string;
  tone: keyof typeof tones;
}) {
  const [flipped, setFlipped] = useState(false);
  const t = tones[tone];
  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`${before} After: ${title}. ${example}`}
      onClick={() => setFlipped((f) => !f)}
      className="flip group block h-[17rem] w-full cursor-pointer text-left [perspective:1200px] focus-visible:outline-offset-4"
      data-flipped={flipped}
    >
      <span className="flip-inner relative block size-full">
        {/* Before */}
        <span className="flip-face absolute inset-0 flex flex-col rounded-[1.5rem] bg-canvas p-7 sm:p-8">
          <span className="text-[0.9rem] font-medium text-muted">Before</span>
          <span className="mt-4 font-[family-name:var(--font-display)] text-[1.45rem] font-semibold leading-snug tracking-[-0.02em] text-ink-2/70 line-through decoration-coral/60 decoration-2">
            {before}
          </span>
          <span className="mt-auto inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink-2">
            <RotateCw className="size-3.5 transition-transform duration-500 group-hover:rotate-180" />
            See the fix
          </span>
        </span>

        {/* After */}
        <span className={cn("flip-face flip-back absolute inset-0 flex flex-col rounded-[1.5rem] p-7 sm:p-8", t.back)}>
          <span className={cn("inline-flex items-center gap-2 text-[0.9rem] font-semibold", t.ink)}>
            <span className={cn("size-2.5 rounded-full", t.dot)} />
            After
          </span>
          <span className="mt-4 font-[family-name:var(--font-display)] text-[1.45rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {title}
          </span>
          <span className="mt-auto text-[0.95rem] font-medium leading-relaxed text-ink-2">{example}</span>
        </span>
      </span>
    </button>
  );
}
