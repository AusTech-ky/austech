import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** One colour per step, so the four read as a path rather than a table. */
const tones = [
  { bg: "bg-sky-soft", num: "text-navy", rot: "", shift: "" },
  { bg: "bg-sea-soft", num: "text-sea", rot: "", shift: "lg:translate-y-5" },
  { bg: "bg-sun-soft", num: "text-sun-ink", rot: "", shift: "" },
  { bg: "bg-coral-soft", num: "text-coral", rot: "", shift: "lg:translate-y-5" },
];

export function Process({ steps, tone = "paper" }: { steps: { title: string; description: string }[]; tone?: "paper" | "canvas" | "mist" }) {
  return (
    <Section tone={tone}>
      <Container>
        <SectionHeader
          title={
            <>
              How a project <span className="accent-serif">goes</span>
            </>
          }
          intro="You see working software early and often, and you're part of every decision that shapes it."
        />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((s, i) => {
            const t = tones[i % tones.length];
            return (
              <Reveal as="li" key={s.title} delay={i * 90} className={t.shift}>
                <div className={cn("tile h-full rounded-[1.5rem] p-7 sm:p-8", t.bg, t.rot)}>
                  <span className={cn("text-[2.6rem] font-semibold leading-none tracking-[-0.05em]", t.num)}>{i + 1}</span>
                  <h3 className="mt-6 text-[1.1rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] font-light leading-relaxed text-ink-2/85">{s.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
