import type { Metadata } from "next";
import { WhyA, WhyB, WhyC } from "@/components/sections/why-ideas";
import { WhyUs } from "@/components/sections/why-us";

export const metadata: Metadata = { title: "Why us: options", robots: { index: false } };

function Label({ children, first }: { children: React.ReactNode; first?: boolean }) {
  return (
    <div className={first ? "mx-auto max-w-[1200px] px-5 pt-28 sm:px-8" : "mx-auto max-w-[1200px] px-5 pt-10 sm:px-8"}>
      <span className="rounded-full bg-navy px-3 py-1 text-label font-semibold text-white">{children}</span>
    </div>
  );
}

/** Temporary page for choosing a layout for "Why businesses hire us". */
export default function WhyPreview() {
  return (
    <>
      <Label first>Now</Label>
      <WhyUs />
      <Label>A: new words, one colour band, no cards</Label>
      <WhyA />
      <Label>B: new words, open list with big icons</Label>
      <WhyB />
      <Label>C: new words, dark heading panel with colour strips</Label>
      <WhyC />
    </>
  );
}
