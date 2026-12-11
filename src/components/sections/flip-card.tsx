"use client";

import { useState } from "react";
import { CalendarClock, Files, PhoneCall, RotateCw } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  sun: { back: "bg-sun-soft", dot: "bg-sun", ink: "text-sun-ink", icon: Files },
  sea: { back: "bg-sea-soft", dot: "bg-sea", ink: "text-sea", icon: PhoneCall },
  coral: { back: "bg-coral-soft", dot: "bg-coral", ink: "text-coral", icon: CalendarClock },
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
  variant?: "navy" | "tint" | "white" | "navy-inline";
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
        {variant === "navy" && (
          <span className="flip-face absolute inset-0 flex flex-col overflow-hidden rounded-[1.5rem] bg-navy-deep p-7 text-white sm:p-8">
            <span aria-hidden className="relative grid size-12 place-items-center rounded-2xl bg-white/10">
              <Icon className="size-[22px] text-white" strokeWidth={1.8} />
            </span>
            <span className="relative mt-6 font-[family-name:var(--font-display)] text-[1.2rem] font-semibold leading-snug tracking-[-0.02em]">
              &ldquo;{before}&rdquo;
            </span>
            <span className="relative mt-auto inline-flex items-center gap-2 self-start rounded-full bg-white px-3.5 py-1.5 text-[0.85rem] font-semibold text-navy transition-transform duration-300 group-hover:scale-105">
              <RotateCw className="flip-nudge size-3.5" />
              Flip to fix it
            </span>
          </span>
        )}
        {variant === "tint" && (
          <span className={cn("flip-face absolute inset-0 flex flex-col rounded-[1.5rem] p-7 sm:p-8", t.back)}>
            <span className="flex items-center gap-3">
              <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-white">
                <Icon className={cn("size-5", t.ink)} strokeWidth={1.8} />
              </span>
              <span className="text-[0.9rem] font-medium text-ink-2">Sound familiar?</span>
            </span>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
              &ldquo;{before}&rdquo;
            </span>
            <span className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-ink px-3.5 py-1.5 text-[0.85rem] font-semibold text-white">
              <RotateCw className="flip-nudge size-3.5" />
              Flip to fix it
            </span>
          </span>
        )}
        {variant === "white" && (
          <span className="flip-face absolute inset-0 flex flex-col rounded-[1.5rem] bg-white p-7 shadow-soft sm:p-8">
            <span className="flex items-center gap-3">
              <span aria-hidden className={cn("grid size-10 place-items-center rounded-xl", t.back)}>
                <Icon className={cn("size-5", t.ink)} strokeWidth={1.8} />
              </span>
              <span className="text-[0.9rem] font-medium text-muted">The problem</span>
            </span>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
              &ldquo;{before}&rdquo;
            </span>
            <span className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-navy px-3.5 py-1.5 text-[0.85rem] font-semibold text-white">
              <RotateCw className="flip-nudge size-3.5" />
              Flip to fix it
            </span>
          </span>
        )}
        {variant === "navy-inline" && (
          <span className="flip-face absolute inset-0 flex flex-col rounded-[1.5rem] bg-navy-deep p-7 text-white sm:p-8">
            <span className="flex items-center gap-3">
              <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-white/10">
                <Icon className="size-5 text-white" strokeWidth={1.8} />
              </span>
              <span className="text-[0.9rem] font-medium text-white/70">The problem</span>
            </span>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[1.35rem] font-semibold leading-snug tracking-[-0.02em]">
              &ldquo;{before}&rdquo;
            </span>
            <span className="mt-auto flex items-center justify-between">
              <span className="text-[0.85rem] text-white/60">Hover or tap to see the fix</span>
              <span className="grid size-10 place-items-center rounded-full bg-white text-navy transition-transform duration-500 group-hover:rotate-180">
                <RotateCw className="size-4" />
              </span>
            </span>
          </span>
        )}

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
