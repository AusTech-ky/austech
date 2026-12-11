import { WhyUs, reasons } from "@/components/sections/why-us";
import { Container } from "@/components/ui/layout";
import { cn } from "@/lib/cn";

// Temporary page to compare designs for the "Why businesses hire us" cards. Not for merge.

const solid: Record<string, string> = {
  "text-navy": "bg-navy",
  "text-sea": "bg-sea",
  "text-sun-ink": "bg-[#e0961f]",
  "text-coral": "bg-coral",
};

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return <div className="mt-16 bg-ink py-3 text-center text-sm font-semibold text-white">Option {n}: {children}</div>;
}

export default function Preview() {
  return (
    <div className="pb-32 pt-16">
      <Label n="A">Current</Label>
      <div id="opt-a"><WhyUs /></div>

      <Label n="B">Icon chip on top, tinted cards</Label>
      <section id="opt-b" className="py-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, ...r }) => (
              <li key={r.title} className={cn("rounded-[1.5rem] p-6 transition-transform duration-300 hover:-translate-y-1", r.tone)}>
                <span className="grid size-11 place-items-center rounded-xl bg-white">
                  <Icon className={cn("size-5", r.ink)} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">{r.title}</h3>
                <p className="mt-1.5 text-[0.95rem] font-light text-ink-2">{r.line}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Label n="C">One navy panel, matching the flip cards</Label>
      <section id="opt-c" className="py-16">
        <Container>
          <div className="grid gap-x-10 gap-y-8 rounded-[1.75rem] bg-navy-deep p-8 text-white sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, ...r }) => (
              <div key={r.title}>
                <span className={cn("grid size-11 place-items-center rounded-xl", solid[r.ink])}>
                  <Icon className="size-5 text-white" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[1.2rem] font-semibold tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-1.5 text-[0.95rem] font-light text-white/70">{r.line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Label n="D">Compact white cards with a coloured icon</Label>
      <section id="opt-d" className="py-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, ...r }) => (
              <li key={r.title} className="flex items-center gap-5 rounded-[1.25rem] bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-lift">
                <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl", r.tone)}>
                  <Icon className={cn("size-6", r.ink)} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">{r.title}</h3>
                  <p className="mt-0.5 text-[0.95rem] font-light text-ink-2">{r.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Label n="E">Big words, line slides in on hover</Label>
      <section id="opt-e" className="py-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, ...r }) => (
              <li key={r.title} className={cn("group flex h-56 flex-col justify-between rounded-[1.5rem] p-6", r.tone)}>
                <Icon className={cn("size-8 transition-transform duration-500 group-hover:scale-110", r.ink)} strokeWidth={1.6} />
                <div>
                  <h3 className={cn("text-[1.6rem] font-semibold leading-tight tracking-[-0.03em]", r.ink)}>{r.title}</h3>
                  <p className="mt-2 text-[0.95rem] font-light text-ink-2 opacity-70 transition-all duration-500 group-hover:opacity-100">{r.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
