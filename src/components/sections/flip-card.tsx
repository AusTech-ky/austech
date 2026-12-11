"use client";

import { useState } from "react";
import { CalendarClock, Files, PhoneCall, RotateCw } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  sun: { back: "bg-sun-soft", dot: "bg-sun", ink: "text-sun-ink", icon: Files },
  sea: { back: "bg-sea-soft", dot: "bg-sea", ink: "text-sea", icon: PhoneCall },
  coral: { back: "bg-coral-soft", dot: "bg-coral", ink: "text-coral", icon: CalendarClock },
};

/** Front backgrounds. "glow" matches the dark product panels, in each card's colour. */
type Front = { bg: string; glow?: string; dark: boolean };
const same = (f: Front) => ({ sun: f, sea: f, coral: f });
const fronts: Record<string, Record<keyof typeof tones, Front>> = {
  navy: same({ bg: "bg-navy-deep", dark: true }),
  glow: {
    sun: { bg: "bg-[#0a1430]", glow: "bg-[radial-gradient(ellipse_80%_80%_at_90%_0%,rgb(235_197_70/0.38),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(47_82_136/0.6),transparent_70%)]", dark: true },
    sea: { bg: "bg-[#041a1d]", glow: "bg-[radial-gradient(ellipse_80%_80%_at_90%_0%,rgb(20_184_166/0.4),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(15_60_110/0.6),transparent_70%)]", dark: true },
    coral: { bg: "bg-[#170d0a]", glow: "bg-[radial-gradient(ellipse_80%_80%_at_90%_0%,rgb(226_88_11/0.45),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(223_90_71/0.25),transparent_70%)]", dark: true },
  },
  brand: same({
    bg: "bg-[#0b1220]",
    glow: "bg-[radial-gradient(ellipse_90%_90%_at_85%_10%,rgb(30_58_138/0.9),transparent_70%),radial-gradient(ellipse_60%_60%_at_0%_100%,rgb(96_165_250/0.25),transparent_70%)]",
    dark: true,
  }),
  soft: {
    sun: { bg: "bg-[linear-gradient(160deg,#fffdf7,#fbe6b9)]", dark: false },
    sea: { bg: "bg-[linear-gradient(160deg,#f7fdfc,#cdebe6)]", dark: false },
    coral: { bg: "bg-[linear-gradient(160deg,#fffaf8,#f9d6ca)]", dark: false },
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
  variant = "navy",
}: {
  before: string;
  title: string;
  example: string;
  tone: keyof typeof tones;
  /** Front design. Only "navy" is used on the site; the others are for comparing. */
  variant?: keyof typeof fronts;
}) {
  const [flipped, setFlipped] = useState(false);
  const t = tones[tone];
  const Icon = t.icon;
  const f = fronts[variant][tone];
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
        <span className={cn("flip-face absolute inset-0 isolate flex flex-col overflow-hidden rounded-[1.5rem] p-7 sm:p-8", f.bg, f.dark ? "text-white" : "text-ink")}>
          {f.glow && <span aria-hidden className={cn("absolute inset-0 -z-10", f.glow)} />}
          <span aria-hidden className={cn("grid size-12 place-items-center rounded-2xl", f.dark ? "bg-white/10" : "bg-white")}>
            <Icon className={cn("size-[22px]", f.dark ? "text-white" : t.ink)} strokeWidth={1.8} />
          </span>
          <span className="mt-6 font-[family-name:var(--font-display)] text-[1.2rem] font-semibold leading-snug tracking-[-0.02em]">
            &ldquo;{before}&rdquo;
          </span>
          <span
            className={cn(
              "mt-auto inline-flex items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-[0.85rem] font-semibold transition-transform duration-300 group-hover:scale-105",
              f.dark ? "bg-white text-navy" : "bg-ink text-white",
            )}
          >
            <RotateCw className="flip-nudge size-3.5" />
            Flip to fix it
          </span>
        </span>

        {/* After */}
        <span className={cn("flip-face flip-back absolute inset-0 flex flex-col rounded-[1.5rem] p-7 sm:p-8", t.back)}>
          <span className={cn("inline-flex items-center gap-2 text-[0.9rem] font-semibold", t.ink)}>
            <span className={cn("size-2.5 rounded-full", t.dot)} />
            After
          </span>
          <span className="mt-4 font-[family-name:var(--font-display)] text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {title}
          </span>
          <span className="mt-auto text-[0.95rem] font-medium leading-relaxed text-ink-2">{example}</span>
        </span>
      </span>
    </button>
  );
}
