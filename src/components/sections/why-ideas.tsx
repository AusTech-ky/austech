import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { reasons as current } from "./why-us";

/** Fresh words for the options; same icons and colours as now. */
const words = [
  { title: "We're on the island", line: "Meet in person, any week." },
  { title: "One team, start to finish", line: "The people you talk to are the people building it." },
  { title: "Something to try in weeks", line: "You test real software early, not slides." },
  { title: "We stay after launch", line: "Hosting, fixes and updates are on us." },
];
const reasons = current.map((r, i) => ({ ...r, ...words[i] }));
const intro = "A small team in Grand Cayman. You deal with us from the first chat to years after launch.";

/** Layout ideas for "Why businesses hire us", shown side by side on /why-preview. Same words and colours. */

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

function Title() {
  return (
    <h2 className="text-h2 font-semibold text-ink">
      Made here, <span className="accent-serif">looked after here</span>
    </h2>
  );
}

/** A: centred heading, four open columns with no cards, on one soft multi-colour band. */
export function WhyA() {
  return (
    <Section>
      <Container>
        <Reveal className="mx-auto max-w-xl text-center">
          <Title />
          <p className="mt-3 text-lead text-muted">{intro}</p>
        </Reveal>
        <div className="mt-10 rounded-[2rem] bg-[linear-gradient(100deg,#e3ebfb,#dcefeb_35%,#fbeccb_68%,#fbe1d6)] p-6 shadow-soft sm:p-10">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 80}>
                <Tile r={r} />
                <h3 className="mt-4 text-title text-ink">{r.title}</h3>
                <p className="mt-1.5 text-body text-ink-2">{r.line}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

/** B: heading on the left; on the right, a plain list where each reason is one row with a big icon. */
export function WhyB() {
  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <Title />
          <p className="mt-3 max-w-sm text-lead text-muted">{intro}</p>
          <Button href="/contact" size="lg" arrow className="mt-8 max-lg:hidden">
            Discuss your project
          </Button>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-9 lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80} className="flex gap-4">
              <Tile r={r} size="lg" />
              <div>
                <h3 className="text-title text-ink">{r.title}</h3>
                <p className="mt-1 text-body text-ink-2">{r.line}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** C: the heading sits on a dark navy panel; the four reasons run beside it as colour-washed strips. */
export function WhyC() {
  return (
    <Section>
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] shadow-soft lg:grid-cols-12">
          <Reveal className="relative isolate bg-[#0b1430] p-8 text-white sm:p-10 lg:col-span-5">
            <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_100%_0%,rgb(96_165_250/0.35),transparent_70%),radial-gradient(ellipse_70%_60%_at_0%_100%,rgb(20_184_166/0.3),transparent_70%)]" />
            <h2 className="text-h2 font-semibold text-white">
              Made here, <span className="accent-serif">looked after here</span>
            </h2>
            <p className="mt-3 max-w-sm text-lead text-white/70">{intro}</p>
            <Button href="/contact" size="lg" arrow className="mt-8 bg-white! text-navy!">
              Discuss your project
            </Button>
          </Reveal>
          <ul className="grid grid-cols-2 lg:col-span-7">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 80}>
                <div style={{ background: `linear-gradient(150deg, ${r.soft})` }} className="h-full p-4 sm:p-8">
                  <Tile r={r} />
                  <h3 className="mt-4 text-title text-ink">{r.title}</h3>
                  <p className="mt-1.5 text-body text-ink-2">{r.line}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
