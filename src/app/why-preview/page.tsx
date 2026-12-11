import type { Metadata } from "next";
import { WhyNumbers, WhyStrip, WhyType } from "@/components/sections/why-ideas";
import { WhyInteractive } from "@/components/sections/why-interactive";
import { Hero } from "@/components/sections/hero";

export const metadata: Metadata = { title: "Why us: options", robots: { index: false } };

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-12 sm:px-8">
      <span className="rounded-full bg-navy px-3 py-1 text-label font-semibold text-white">{children}</span>
    </div>
  );
}

/** Temporary page for choosing a layout for "Why businesses hire us". All use the current wording. */
export default function WhyPreview() {
  return (
    <>
      <Hero />
      <WhyStrip />
      <Label>E: big coloured type</Label>
      <WhyType />
      <Label>F: one sentence, hover or tap a phrase</Label>
      <WhyInteractive />
      <Label>G: big gradient numbers</Label>
      <WhyNumbers />
    </>
  );
}
