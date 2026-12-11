import { Eye, HeartHandshake, Zap } from "lucide-react";
import { Outcomes } from "@/components/sections/outcomes";
import { Container } from "@/components/ui/layout";

// Temporary page to compare designs for the "What changes" section. Not for merge.

const items = [
  { icon: Zap, title: "Less typing things in", accent: "twice", before: "The same order typed into three different places.", example: "At Fuel Up, invoices and statements now go out by themselves.", c: "#e0961f", soft: "bg-sun-soft" },
  { icon: HeartHandshake, title: "Customers stop", accent: "waiting on you", before: "Customers ringing to ask what they could have looked up.", example: "With Roster, staff check their rota and payslips on their phone.", c: "#0f766e", soft: "bg-sea-soft" },
  { icon: Eye, title: "You can see how", accent: "things are going", before: "Finding out how the month went once the month is over.", example: "Swift's bank statements sort themselves into the right accounts.", c: "#f2613f", soft: "bg-coral-soft" },
];

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink py-3 text-center text-sm font-semibold text-white">
      Option {n}: {children}
    </div>
  );
}

export default function Preview() {
  return (
    <div className="pb-32">
      <div className="h-20" />
      <Label n="A">Before/after flip cards (hover or tap to flip)</Label>
      <div id="opt-a" className="pb-24">
        <Outcomes />
      </div>

      <Label n="B">Big statement lines</Label>
      <section id="opt-b" className="py-24">
        <Container>
          <h2 className="text-h2 max-w-2xl font-semibold text-ink">
            What changes when it&apos;s <span className="accent-serif">done right</span>
          </h2>
          <ul className="mt-14 space-y-14">
            {items.map((it) => (
              <li key={it.title} className="group grid gap-4 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-16">
                <p className="font-[family-name:var(--font-display)] text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                  {it.title} <span className="accent-serif">{it.accent}</span>
                  <span className="ml-2 inline-block size-[0.4em] rounded-full align-middle transition-transform duration-500 group-hover:scale-150" style={{ background: it.c }} />
                </p>
                <p className="text-[1rem] leading-relaxed text-muted">
                  <span className="text-ink-2 line-through decoration-2" style={{ textDecorationColor: it.c }}>{it.before}</span>{" "}
                  {it.example}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Label n="C">Original layout, new words, no lines</Label>
      <section id="opt-c" className="py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-h2 font-semibold text-ink">
                What changes when it&apos;s <span className="accent-serif">done right</span>
              </h2>
              <p className="mt-5 max-w-md text-lead text-muted">We start with what you want to be different, and work backwards from there.</p>
            </div>
            <ul className="space-y-4 lg:col-span-7">
              {items.map(({ icon: Icon, ...it }) => (
                <li key={it.title} className={`flex gap-5 rounded-[1.25rem] p-6 transition-transform duration-300 hover:translate-x-1 ${it.soft}`}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white">
                    <Icon className="size-5" style={{ color: it.c }} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3 className="text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">{it.title} {it.accent}</h3>
                    <p className="mt-1.5 text-[0.95rem] text-ink-2/80">{it.example}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
}
