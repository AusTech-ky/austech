import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { HeroNetwork } from "./hero-network";
import { TypedPhrases } from "./typed-phrases";

const d = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Completes "Software built …". Everything we make is bespoke; the phrases say how.
 * Keep each one short enough to sit on one line at desktop width (about 18
 * characters), or the reserved space leaves a gap under the shorter ones.
 */
const phrases = [
  "to work better.",
  "to save time.",
  "to solve problems.",
  "just for you.",
  "for your needs.",
] as const;

export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* Dark brand band with the animated network behind the headline */}
      <div className="relative isolate overflow-hidden bg-[#0b1220] pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_75%_40%,rgb(30_58_138/0.55),transparent_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:linear-gradient(rgb(96_165_250/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(96_165_250/0.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]"
        />
        <HeroNetwork className="enter pointer-events-none absolute -right-[55%] top-16 -z-10 h-[55%] w-auto opacity-25 sm:-right-[12%] sm:top-8 sm:h-[90%] sm:opacity-60 lg:right-[2%] lg:top-6 lg:h-[95%] lg:opacity-100" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgb(96_165_250/0.6),transparent)]" />

        <Container>
          <div className="max-w-[46rem]">
            <p
              className="enter inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pl-1.5 pr-3.5 text-[0.8rem] text-white/75 ring-1 ring-inset ring-white/10 backdrop-blur"
              style={d(0)}
            >
              <span className="rounded-full bg-sky/15 px-2 py-0.5 text-[0.7rem] font-medium text-sky">
                {site.location.region}
              </span>
              Software for growing businesses
            </p>

            <h1 className="enter mt-6 text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white" style={d(80)}>
              <span className="sr-only">Software built around your business.</span>
              <span aria-hidden>Software built</span>
              {/* One line at every width: shrinks on narrow phones so the longest phrase (~8em) still fits */}
              <TypedPhrases
                phrases={phrases}
                className="whitespace-nowrap text-[length:min(1em,calc((100vw_-_2.5rem)/8))] font-[250] tracking-[-0.03em] text-sky"
              />
            </h1>

            <p className="enter mt-4 max-w-[34rem] text-[1rem] font-light leading-relaxed text-white/65" style={d(160)}>
              <span className="sm:hidden">
                Bespoke software, apps and websites for growing businesses.
              </span>
              <span className="hidden sm:inline">
                Bespoke software, apps and websites for growing businesses: less admin, happier customers, and a clear
                view of what&apos;s going on.
              </span>
            </p>

            <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={d(240)}>
              <Button href="/contact" size="lg" arrow className="bg-white! text-navy! hover:bg-white/90!">
                Discuss your project
              </Button>
              <Button
                href="/work"
                size="lg"
                className="bg-white/[0.06]! text-white! shadow-none! ring-1 ring-white/15 hover:bg-white/10!"
              >
                Explore our work
              </Button>
            </div>
          </div>
        </Container>
      </div>

    </section>
  );
}
