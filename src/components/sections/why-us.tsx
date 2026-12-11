import { Handshake, LifeBuoy, MapPin, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** Why a local business would hire us: a short line each. */
export const reasons = [
  { icon: MapPin, title: "Down the road", line: "Based in Grand Cayman. We come to you.", tone: "bg-sky-soft", ink: "text-navy" },
  { icon: Handshake, title: "No middlemen", line: "You talk to the people building it.", tone: "bg-sea-soft", ink: "text-sea" },
  { icon: Zap, title: "Working in weeks", line: "Not a big reveal after six months.", tone: "bg-sun-soft", ink: "text-sun-ink" },
  { icon: LifeBuoy, title: "Here after launch", line: "We host it, fix it and keep improving it.", tone: "bg-coral-soft", ink: "text-coral" },
];

type Mobile = "stack" | "swipe" | "grid" | "list";

/** How the reasons sit on phones; from sm up they are always the 2x2 tinted cards. */
const mobileList: Record<Mobile, string> = {
  stack: "grid gap-4",
  swipe: "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:overflow-visible sm:px-0",
  grid: "grid grid-cols-2 gap-3",
  list: "grid gap-1 rounded-[1.5rem] bg-canvas p-2 sm:gap-4 sm:bg-transparent sm:p-0",
};
const mobileItem: Record<Mobile, string> = {
  stack: "",
  swipe: "w-[72%] shrink-0 snap-start sm:w-auto",
  grid: "",
  list: "",
};
const mobileCard: Record<Mobile, string> = {
  stack: "p-6",
  swipe: "p-5 sm:p-6",
  grid: "p-4 sm:p-6",
  list: "bg-transparent! p-3 sm:p-6 sm:[&]:bg-[unset]",
};

export function WhyUs({ tone = "paper", mobile = "stack" }: { tone?: "paper" | "mist"; mobile?: Mobile }) {
  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <h2 className="text-h2 font-semibold text-ink">
            Why businesses <span className="accent-serif">hire us</span>
          </h2>
          <p className="mt-3 max-w-sm text-lead text-muted">A local team that designs, builds and looks after your software.</p>
          <Button href="/contact" size="lg" arrow className={cn("mt-8", mobile !== "stack" && "hidden lg:inline-flex")}>
            Discuss your project
          </Button>
        </Reveal>
        <ul className={cn(mobileList[mobile], "sm:grid-cols-2 lg:col-span-8")}>
          {reasons.map(({ icon: Icon, ...r }, i) => (
            <Reveal as="li" key={r.title} delay={i * 80} className={mobileItem[mobile]}>
              <div className={cn("h-full rounded-[1.5rem] transition-transform duration-300 hover:-translate-y-1 sm:p-6", r.tone, mobileCard[mobile])}>
                <div className={cn("flex items-center gap-3", mobile === "grid" && "flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3")}>
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", mobile === "list" ? cn(r.tone, "sm:bg-white") : "bg-white")}>
                    <Icon className={cn("size-5", r.ink)} strokeWidth={1.8} />
                  </span>
                  <h3 className={cn("font-semibold tracking-[-0.02em] text-ink", mobile === "grid" ? "text-[1.02rem] leading-tight sm:text-[1.2rem]" : "text-[1.2rem]")}>{r.title}</h3>
                </div>
                <p className={cn("mt-3 font-light text-ink-2", mobile === "grid" ? "mt-1.5 text-[0.85rem] sm:mt-3 sm:text-[0.95rem]" : "text-[0.95rem]", mobile === "list" && "mt-1 pl-[3.25rem] sm:mt-3 sm:pl-0")}>
                  {r.line}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
