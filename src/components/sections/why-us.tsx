import { CalendarCheck, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

/** Why a local business would hire us: a short line each. */
export const reasons = [
  { icon: MapPin, title: "Down the road", line: "Based in Grand Cayman. We come to you.", color: "#1e3a8a" },
  { icon: MessageCircle, title: "No middlemen", line: "You talk to the people building it.", color: "#0f766e" },
  { icon: CalendarCheck, title: "Working in weeks", line: "Not a big reveal after six months.", color: "#e0961f" },
  { icon: ShieldCheck, title: "Here after launch", line: "We host it, fix it and keep improving it.", color: "#f2613f" },
];

export function WhyUs({ tone = "paper" }: { tone?: "paper" | "mist" }) {
  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <h2 className="text-h2 font-semibold text-ink">
            Why businesses <span className="accent-serif">hire us</span>
          </h2>
          <p className="mt-3 max-w-sm text-lead text-muted">A local team that designs, builds and looks after your software.</p>
          <Button href="/contact" size="lg" arrow className="mt-8 max-lg:hidden">
            Discuss your project
          </Button>
        </Reveal>
        {/* A compact 2x2 on phones; roomier cards from sm up. */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
          {reasons.map(({ icon: Icon, ...r }, i) => (
            <Reveal as="li" key={r.title} delay={i * 80}>
              <div className="group relative isolate h-full rounded-card bg-white p-4 shadow-soft transition-[translate] duration-500 ease-[var(--ease-out-soft)] after:pointer-events-none after:absolute after:inset-0 after:-z-20 after:rounded-card after:opacity-0 after:shadow-lift after:transition-opacity after:duration-500 hover:-translate-y-1.5 hover:after:opacity-100 sm:p-6">
                {/* A soft wash of the card's colour from the icon's corner, a little stronger on hover */}
                <span
                  aria-hidden
                  style={{ background: `radial-gradient(130% 100% at 0% 0%, ${r.color}3d, transparent 65%), radial-gradient(90% 80% at 100% 100%, ${r.color}1f, transparent 70%)` }}
                  className="absolute inset-0 -z-10 rounded-card opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                  <span
                    style={{ background: `linear-gradient(140deg, ${r.color}b3, ${r.color})` }}
                    className="grid size-10 shrink-0 place-items-center rounded-xl text-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.5,0.64,1)] group-hover:scale-110"
                  >
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-title text-ink">{r.title}</h3>
                </div>
                <p className="mt-1.5 text-body text-ink-2 sm:mt-2">{r.line}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        {/* On phones and tablets the button follows the reasons. */}
        <div className="lg:hidden">
          <Button href="/contact" size="lg" arrow>
            Discuss your project
          </Button>
        </div>
      </Container>
    </Section>
  );
}
