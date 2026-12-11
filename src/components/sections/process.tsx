import { StepsLine } from "@/components/free-website/steps-line";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

/** The same stepper as the free website page, one colour per step: numbers joined by a line that draws in. */
const tones = ["#1e3a8a", "#0f766e", "#e0961f", "#f2613f"];

export function Process({ steps, tone = "paper" }: { steps: { title: string; description: string }[]; tone?: "paper" | "canvas" | "mist" }) {
  return (
    <Section tone={tone} className="mx-2 rounded-[2rem] bg-[linear-gradient(160deg,#e8f0fe,#e7f6f2)] sm:mx-4 sm:rounded-[2.75rem]">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-h2 font-semibold text-ink">
            From idea to <span className="accent-serif">up and running</span>
          </h2>
          <p className="mt-3 text-lead text-muted">You see it working early, and you have a say at every step.</p>
        </div>
        <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
          <StepsLine colors={tones} />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="slide-right relative flex items-start gap-4 sm:block">
              <span
                style={{ background: tones[i % tones.length] }}
                className="relative grid size-10 shrink-0 place-items-center rounded-full font-semibold text-white ring-[6px] ring-[#e8f3f6] sm:size-12 sm:text-[1.1rem] sm:ring-8"
              >
                {i + 1}
              </span>
              <div className="pt-1.5 sm:pt-0">
                <h3 className="text-title text-ink sm:mt-5">{s.title}</h3>
                <p className="mt-1 text-body text-ink-2 sm:mt-1.5">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
