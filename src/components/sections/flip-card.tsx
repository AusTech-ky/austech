"use client";

import { useState } from "react";
import { CalendarClock, Files, PhoneCall, RotateCw } from "lucide-react";
import { cn } from "@/lib/cn";

/** Brand colours only: navy with a sky glow, and the sea teal as the one quiet accent. */
const tones = {
  sky: {
    back: "bg-sky-soft", dot: "bg-sky", ink: "text-navy", glowInk: "text-[#9cc5fb]", icon: Files,
    front: "bg-[#0b1430] [background-image:radial-gradient(ellipse_80%_80%_at_90%_0%,rgb(96_165_250/0.4),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(30_58_138/0.7),transparent_70%)]",
  },
  sea: {
    back: "bg-sea-soft", dot: "bg-sea", ink: "text-sea", glowInk: "text-[#7fe3d6]", icon: PhoneCall,
    front: "bg-[#061a22] [background-image:radial-gradient(ellipse_80%_80%_at_90%_0%,rgb(20_184_166/0.38),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(30_58_138/0.55),transparent_70%)]",
  },
  deep: {
    back: "bg-sky-soft", dot: "bg-navy", ink: "text-navy", glowInk: "text-[#9cc5fb]", icon: CalendarClock,
    front: "bg-[#0b1220] [background-image:radial-gradient(ellipse_80%_80%_at_90%_0%,rgb(30_58_138/0.95),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(20_184_166/0.2),transparent_70%)]",
  },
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
  const Icon = t.icon;
  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`Before: ${before} After: ${title}. ${example}`}
      onClick={() => setFlipped((f) => !f)}
      className="flip group block h-[17rem] w-full cursor-pointer text-left [perspective:1200px] focus-visible:outline-offset-4"
      data-flipped={flipped}
    >
      <span className="flip-inner relative block size-full">
        {/* Before: the headache, in the customer's own words */}
        <span className={cn("flip-face absolute inset-0 isolate flex flex-col overflow-hidden rounded-[1.5rem] p-7 text-white sm:p-8", t.front)}>
          <span className="font-[family-name:var(--font-display)] text-[1.35rem] font-semibold leading-snug tracking-[-0.02em]">
            &ldquo;{before}&rdquo;
          </span>
          <span className="mt-auto flex items-center justify-between gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-label font-semibold text-navy transition-transform duration-300 group-hover:scale-105"
            >
              <RotateCw className="flip-nudge size-3.5" />
              Flip to fix it
            </span>
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-white/10">
              <Icon className={cn("size-[18px]", t.glowInk)} strokeWidth={1.8} />
            </span>
          </span>
        </span>

        {/* After */}
        <span className={cn("flip-face flip-back absolute inset-0 flex flex-col rounded-[1.5rem] p-7 sm:p-8", t.back)}>
          <span className={cn("inline-flex items-center gap-2 text-label font-semibold", t.ink)}>
            <span className={cn("size-2.5 rounded-full", t.dot)} />
            After
          </span>
          <span className="mt-4 font-[family-name:var(--font-display)] text-title text-ink">
            {title}
          </span>
          <span className="mt-auto text-body text-ink-2">{example}</span>
        </span>
      </span>
    </button>
  );
}
