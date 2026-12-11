import { CalendarCheck, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** Why a local business would hire us: a short line each. */
export const reasons = [
  { icon: MapPin, title: "Down the road", line: "Based in Grand Cayman. We come to you.", tone: "bg-[linear-gradient(150deg,#f3f7ff,#dfe9fc)]", ink: "text-navy" },
  { icon: MessageCircle, title: "No middlemen", line: "You talk to the people building it.", tone: "bg-[linear-gradient(150deg,#f2faf9,#d6eee9)]", ink: "text-sea" },
  { icon: CalendarCheck, title: "Working in weeks", line: "Not a big reveal after six months.", tone: "bg-[linear-gradient(150deg,#fffaf0,#fbe8bf)]", ink: "text-sun-ink" },
  { icon: ShieldCheck, title: "Here after launch", line: "We host it, fix it and keep improving it.", tone: "bg-[linear-gradient(150deg,#fff7f4,#f9dccf)]", ink: "text-coral" },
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
              <div className={cn("h-full rounded-[1.5rem] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-6", r.tone)}>
                <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white">
                    <Icon className={cn("size-5", r.ink)} strokeWidth={1.8} />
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
