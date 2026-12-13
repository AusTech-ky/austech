"use client";

import { useState } from "react";
import { Check, RotateCw, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { panelLayers, type PanelTheme } from "@/lib/panel-themes";

/**
 * A case study's problem point that flips to how it was fixed, like the home page's flip cards.
 * The front is a dark panel in the product's colours; hover flips it on desktop, a tap (or Enter/Space) anywhere.
 */
export function ProblemCard({
  problem,
  fix,
  theme,
  accentText,
  accentBg,
  accentHex,
}: {
  problem: string;
  fix: string;
  theme: PanelTheme;
  accentText: string;
  accentBg: string;
  accentHex: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`Problem: ${problem}. Fix: ${fix}`}
      onClick={() => setFlipped((f) => !f)}
      className="flip group block h-[10.5rem] w-full sm:h-[12.5rem] cursor-pointer text-left [perspective:1200px] focus-visible:outline-offset-4"
      data-flipped={flipped}
    >
      <span className="flip-inner relative block size-full">
        {/* Front: what got in the way */}
        <span className={cn("flip-face absolute inset-0 isolate flex flex-col overflow-hidden rounded-[1.5rem] p-6 text-white shadow-soft", theme.bg)}>
          <span aria-hidden className={cn(panelLayers.glow, theme.glow)} />
          <span className="font-[family-name:var(--font-display)] text-[1.12rem] font-semibold leading-snug tracking-[-0.015em]">
            {problem}
          </span>
          <span className="mt-auto flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-label font-semibold text-navy transition-transform duration-300 group-hover:scale-105">
              <RotateCw className="flip-nudge size-3.5" />
              See the fix
            </span>
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-white/10">
              <X className={cn("size-4", theme.dot)} strokeWidth={2} />
            </span>
          </span>
        </span>

        {/* Back: how it was fixed */}
        <span
          className="flip-face flip-back absolute inset-0 flex flex-col rounded-[1.5rem] bg-white p-6 shadow-soft"
          style={{ backgroundImage: `linear-gradient(150deg, ${accentHex}26, ${accentHex}0a 60%, transparent)` }}
        >
          <span className={cn("inline-flex items-center gap-2 text-label font-semibold", accentText)}>
            <span className={cn("grid size-5 place-items-center rounded-full text-white", accentBg)}>
              <Check className="size-3" strokeWidth={2.6} />
            </span>
            Fixed
          </span>
          <span className="mt-4 font-[family-name:var(--font-display)] text-[1.12rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
            {fix}
          </span>
          <span className="mt-auto text-[0.85rem] leading-snug text-muted">{problem}</span>
        </span>
      </span>
    </button>
  );
}
