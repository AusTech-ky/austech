import type { Metadata } from "next";
import { WhyCentred, WhyMirror, WhySplit, WhyStacked } from "@/components/sections/why-ideas";
import { WhyUs } from "@/components/sections/why-us";

export const metadata: Metadata = { title: "Why us: options", robots: { index: false } };

function Label({ children, first }: { children: React.ReactNode; first?: boolean }) {
  return (
    <div className={first ? "mx-auto max-w-[1200px] px-5 pt-28 sm:px-8" : "mx-auto max-w-[1200px] px-5 pt-12 sm:px-8"}>
      <span className="rounded-full bg-navy px-3 py-1 text-label font-semibold text-white">{children}</span>
    </div>
  );
}

/** Temporary page for choosing where the heading of "Why businesses hire us" sits. Same words and cards throughout. */
export default function WhyPreview() {
  return (
    <>
      <Label first>Now</Label>
      <WhyUs />
      <Label>1: centred above, cards in one row</Label>
      <WhyCentred />
      <Label>2: heading left, line and button right, cards in one row</Label>
      <WhySplit />
      <Label>3: heading above, button on the right, cards 2x2</Label>
      <WhyStacked />
      <Label>4: mirrored, heading on the right</Label>
      <WhyMirror />
    </>
  );
}
