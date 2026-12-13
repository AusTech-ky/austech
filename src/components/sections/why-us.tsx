import { CalendarCheck, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { CaymanOutline } from "@/components/sections/cayman-outline";
import { cn } from "@/lib/cn";

/** Why a local business would hire us: a short line each. */
export const reasons = [
  { icon: MapPin, title: "Down the road", line: "Based in Grand Cayman. We come to you.", color: "#1e3a8a", soft: "#f6f9ff,#d3e0fa" },
  { icon: MessageCircle, title: "No middlemen", line: "You talk to the people building it.", color: "#0f766e", soft: "#f5fcfb,#c9e9e3" },
  { icon: CalendarCheck, title: "Working in weeks", line: "Not a big reveal after six months.", color: "#e0961f", soft: "#fffaf0,#f8e3b5" },
  { icon: ShieldCheck, title: "Here after launch", line: "We host it, fix it and keep improving it.", color: "#f2613f", soft: "#fff8f5,#f7d5c8" },
];

export function WhyUs({ tone = "paper" }: { tone?: "paper" | "mist" }) {
  return (
    <Section tone={tone} className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#e6eefc,#e9f5f2_50%,#fbf1e1)]">
      <CaymanOutline />
      <Container>
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-h2 font-semibold text-ink">
            Why businesses <span className="accent-serif">hire us</span>
          </h2>
          <p className="mt-3 text-lead text-muted">A local team that designs, builds and looks after your software.</p>
        </Reveal>
        <ReasonCards className="mt-10 lg:grid-cols-4" />
        <div className="mt-8 flex justify-center">
          <Button href="/contact" size="lg" arrow>
            Discuss your project
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/** The four reasons, as cards like the "Everything you need" ones on the free website page. */
export function ReasonCards({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4", className)}>
      {reasons.map(({ icon: Icon, ...r }, i) => (
        <Reveal as="li" key={r.title} delay={i * 90} className="zoom h-full">
          <div className="group relative isolate h-full rounded-card bg-white p-4 shadow-soft transition-[translate] duration-500 ease-[var(--ease-out-soft)] after:pointer-events-none after:absolute after:inset-0 after:-z-20 after:rounded-card after:opacity-0 after:shadow-lift after:transition-opacity after:duration-500 hover:-translate-y-1.5 hover:after:opacity-100 sm:p-6">
            {/* A soft wash of the card's colour from the icon's corner, stronger on hover */}
            <span
              aria-hidden
              style={{ background: `radial-gradient(120% 90% at 0% 0%, ${r.color}2e, transparent 70%)` }}
              className="absolute inset-0 -z-10 rounded-card opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span
              style={{ background: r.color }}
              className="grid size-10 place-items-center rounded-xl text-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.5,0.64,1)] group-hover:scale-110 sm:size-12 sm:rounded-2xl"
            >
              <Icon className="size-5 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-0.5" strokeWidth={1.8} />
            </span>
            <h3 className="mt-4 text-title text-ink sm:mt-6">{r.title}</h3>
            <p className="mt-1.5 text-body text-ink-2 sm:mt-2">{r.line}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
