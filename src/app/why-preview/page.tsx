import { WhyUs } from "@/components/sections/why-us";

// Temporary page to compare how "Why businesses hire us" sits on phones. Not for merge.

function Label({ children }: { children: React.ReactNode }) {
  return <div className="my-6 bg-ink px-4 py-3 text-center text-sm font-semibold text-white">{children}</div>;
}

export default function Preview() {
  return (
    <div className="pb-32 pt-16">
      <Label>Current: four tall cards stacked</Label>
      <WhyUs />
      <Label>Option 1: swipe the cards sideways</Label>
      <div id="opt-1"><WhyUs mobile="swipe" /></div>
      <Label>Option 2: a compact 2x2 grid</Label>
      <div id="opt-2"><WhyUs mobile="grid" /></div>
      <Label>Option 3: a tight list in one panel</Label>
      <div id="opt-3"><WhyUs mobile="list" /></div>
    </div>
  );
}
