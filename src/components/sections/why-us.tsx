import { Handshake, LifeBuoy, MapPin, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** Why a local business would hire us: a short line each, and a big icon to carry it. */
const reasons = [
  { icon: MapPin, title: "Down the road", line: "Based in Grand Cayman. We come to you.", tone: "bg-sky-soft", ink: "text-navy" },
  { icon: Handshake, title: "No middlemen", line: "You talk to the people building it.", tone: "bg-sea-soft", ink: "text-sea" },
  { icon: Zap, title: "Working in weeks", line: "Not a big reveal after six months.", tone: "bg-sun-soft", ink: "text-sun-ink" },
  { icon: LifeBuoy, title: "Here after launch", line: "We host it, fix it and keep improving it.", tone: "bg-coral-soft", ink: "text-coral" },
];

export function WhyUs({ tone = "paper" }: { tone?: "paper" | "mist" }) {
  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <h2 className="text-h2 font-semibold text-ink">
            Why businesses <span className="accent-serif">hire us</span>
          </h2>
          <p className="mt-3 max-w-sm text-lead text-muted">A local team that designs, builds and looks after your software.</p>
          <Button href="/contact" size="lg" arrow className="mt-8">
            Discuss your project
          </Button>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {reasons.map(({ icon: Icon, ...r }, i) => (
            <Reveal as="li" key={r.title} delay={i * 80}>
              <div className={cn("group relative h-full min-h-[11rem] overflow-hidden rounded-[1.5rem] p-6 sm:p-7", r.tone)}>
                <Icon
                  aria-hidden
                  strokeWidth={1.4}
                  className={cn(
                    "absolute -bottom-5 -right-5 size-32 opacity-20 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 group-hover:scale-110",
                    r.ink,
                  )}
                />
                <h3 className={cn("relative text-[1.6rem] font-semibold leading-tight tracking-[-0.03em]", r.ink)}>{r.title}</h3>
                <p className="relative mt-2 max-w-[15rem] text-[0.98rem] font-light text-ink-2">{r.line}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
