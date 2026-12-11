import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** One colour per step, so the four read as a path rather than a table. */
const tones = [
  { bg: "bg-sky-soft", num: "text-navy", rot: "", shift: "" },
  { bg: "bg-sea-soft", num: "text-sea", rot: "", shift: "lg:translate-y-5" },
  { bg: "bg-sun-soft", num: "text-sun-ink", rot: "", shift: "" },
  { bg: "bg-coral-soft", num: "text-coral", rot: "", shift: "lg:translate-y-5" },
];

/** Background treatments being compared. "none" is the plain page. */
const looks = {
  none: { section: "", dark: false, tile: "" },
  dark: {
    section: "mx-2 rounded-[2rem] bg-[#0b1220] sm:mx-4 sm:rounded-[2.75rem] [background-image:radial-gradient(ellipse_60%_70%_at_90%_0%,rgb(30_58_138/0.85),transparent_70%),radial-gradient(ellipse_45%_60%_at_0%_100%,rgb(20_184_166/0.22),transparent_70%)]",
    dark: true,
    tile: "bg-white/[0.07]! backdrop-blur-sm",
  },
  sea: {
    section: "mx-2 rounded-[2rem] sm:mx-4 sm:rounded-[2.75rem] bg-[linear-gradient(135deg,#0f3d5c_0%,#0f766e_100%)] [background-image:radial-gradient(ellipse_50%_60%_at_100%_0%,rgb(255_181_71/0.25),transparent_70%),linear-gradient(135deg,#123a63_0%,#0f766e_100%)]",
    dark: true,
    tile: "bg-white/[0.1]! backdrop-blur-sm",
  },
  sand: {
    section: "mx-2 rounded-[2rem] sm:mx-4 sm:rounded-[2.75rem] bg-[linear-gradient(150deg,#fff6e6,#fde4d8)]",
    dark: false,
    tile: "bg-white/80!",
  },
  sky: {
    section: "mx-2 rounded-[2rem] sm:mx-4 sm:rounded-[2.75rem] bg-[linear-gradient(160deg,#e6efff,#e6f6f3)]",
    dark: false,
    tile: "bg-white/85!",
  },
} as const;
const darkNum = ["text-[#9cc5fb]", "text-[#7fe3d6]", "text-[#ffd27a]", "text-[#ffab8f]"];

export function Process({
  steps,
  tone = "paper",
  look = "none",
}: {
  steps: { title: string; description: string }[];
  tone?: "paper" | "canvas" | "mist";
  look?: keyof typeof looks;
}) {
  const l = looks[look];
  return (
    <Section tone={tone} className={l.section}>
      <Container>
        <div className="max-w-2xl">
          <h2 className={cn("text-h2 font-semibold", l.dark ? "text-white" : "text-ink")}>
            From idea to <span className="accent-serif">up and running</span>
          </h2>
          <p className={cn("mt-3 text-lead", l.dark ? "text-white/65" : "text-muted")}>You see it working early, and you have a say at every step.</p>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((s, i) => {
            const t = tones[i % tones.length];
            return (
              <Reveal as="li" key={s.title} delay={i * 90} className={t.shift}>
                <div className={cn("tile h-full rounded-[1.5rem] p-7 sm:p-8", t.bg, t.rot, l.tile)}>
                  <span className={cn("text-[2.6rem] font-semibold leading-none tracking-[-0.05em]", l.dark ? darkNum[i % 4] : t.num)}>{i + 1}</span>
                  <h3 className={cn("mt-6 text-[1.1rem] font-semibold tracking-[-0.02em]", l.dark ? "text-white" : "text-ink")}>{s.title}</h3>
                  <p className={cn("mt-2.5 text-[0.92rem] font-light leading-relaxed", l.dark ? "text-white/70" : "text-ink-2/85")}>{s.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
