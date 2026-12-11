import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { reasons as current } from "./why-us";
const reasons = current;

function Tile({ r, size = "md" }: { r: (typeof reasons)[number]; size?: "md" | "lg" }) {
  const Icon = r.icon;
  return (
    <span
      style={{ background: `linear-gradient(140deg, ${r.color}b3, ${r.color})` }}
      className={size === "lg" ? "grid size-14 shrink-0 place-items-center rounded-2xl text-white shadow-soft" : "grid size-11 shrink-0 place-items-center rounded-xl text-white shadow-soft"}
    >
      <Icon className={size === "lg" ? "size-6" : "size-5"} strokeWidth={1.8} />
    </span>
  );
}

function Title({ className = "" }: { className?: string }) {
  return (
    <h2 className={`text-h2 font-semibold text-ink ${className}`}>
      Why businesses <span className="accent-serif">hire us</span>
    </h2>
  );
}
const intro = "A local team that designs, builds and looks after your software.";

/** E: big coloured type. Each reason is a large phrase in its colour, its line underneath. No boxes. */
export function WhyType() {
  return (
    <Section>
      <Container>
        <Reveal className="max-w-xl">
          <Title />
          <p className="mt-3 text-lead text-muted">{intro}</p>
        </Reveal>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80}>
              <h3
                style={{ backgroundImage: `linear-gradient(120deg, ${r.color}, ${r.color}99)` }}
                className="bg-clip-text font-[family-name:var(--font-display)] text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-transparent sm:text-[2.3rem]"
              >
                {r.title}
              </h3>
              <p className="mt-3 text-body text-ink-2">{r.line}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** G: big gradient numbers. A numbered list read left to right, the number carrying the colour. */
export function WhyNumbers() {
  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Title />
          <p className="mt-3 max-w-sm text-lead text-muted">{intro}</p>
          <Button href="/contact" size="lg" arrow className="mt-8 max-lg:hidden">
            Discuss your project
          </Button>
        </Reveal>
        <ol className="grid grid-cols-2 gap-x-8 gap-y-8 lg:col-span-8">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80} className="flex gap-4">
              <span
                style={{ backgroundImage: `linear-gradient(160deg, ${r.color}, ${r.color}55)` }}
                className="bg-clip-text font-[family-name:var(--font-display)] text-[3rem] font-bold leading-none tracking-[-0.05em] text-transparent sm:text-[4rem]"
              >
                0{i + 1}
              </span>
              <span className="pt-1 sm:pt-2">
                <h3 className="text-title text-ink">{r.title}</h3>
                <p className="mt-1 text-body text-ink-2">{r.line}</p>
              </span>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/** D: the reasons as the last strip of the dark hero, so the hero runs straight into them. Old wording. */
export function WhyStrip() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b1220] pb-12 sm:pb-14">
      <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_120%_at_20%_100%,rgb(30_58_138/0.45),transparent_70%)]" />
      <Container>
        <div className="grid gap-8 rounded-[1.75rem] bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[13rem_repeat(4,1fr)] lg:gap-8">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-white">
              Why businesses <span className="accent-serif text-sky">hire us</span>
            </h2>
          </Reveal>
          <ul className="contents max-lg:grid max-lg:grid-cols-2 max-lg:gap-6">
            {current.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 80}>
                <Tile r={r} />
                <h3 className="mt-3 text-title text-white">{r.title}</h3>
                <p className="mt-1 text-body text-white/60">{r.line}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
