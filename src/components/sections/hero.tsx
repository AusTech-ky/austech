import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Mockup } from "@/components/mockups";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { HeroSunset } from "./hero-sunset";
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
      {/* Dark brand band with an island sunset behind the headline */}
      <div className="relative isolate overflow-hidden bg-[#0b1220] pb-40 pt-28 sm:pb-52 sm:pt-36 lg:pt-40">
        <HeroSunset className="pointer-events-none absolute -right-[22%] top-14 -z-10 w-[62%] opacity-40 sm:-right-[8%] sm:top-14 sm:w-[62%] sm:opacity-70 lg:right-[2%] lg:top-16 lg:w-[46%] lg:opacity-100" />

        <Container>
          <div className="max-w-[46rem]">
            <h1 className="enter text-display font-semibold text-white" style={d(80)}>
              <span className="sr-only">Software built around your business.</span>
              <span aria-hidden>Software built</span>
              {/* One line at every width: shrinks on narrow phones so the longest phrase (~8em) still fits */}
              <TypedPhrases
                phrases={phrases}
                className="whitespace-nowrap text-[length:min(1em,calc((100vw_-_2.5rem)/8))] font-[250] tracking-[-0.03em] text-sun"
              />
            </h1>

            <p className="enter mt-7 max-w-[38rem] text-lead text-white/65" style={d(160)}>
              <span className="sm:hidden">
                We&apos;re a small team in Grand Cayman building software, apps and websites for local businesses.
              </span>
              <span className="hidden sm:inline">
                We&apos;re a small team in Grand Cayman. We build the software, apps and websites that local businesses
                run on: fewer spreadsheets, quicker answers for customers, and a clear view of how things are going.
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

      {/* Product composition, overlapping the band */}
      <Container className="relative -mt-28 sm:-mt-36">
        <div className="enter relative" style={d(360)}>
          <div className="relative pr-[9%] sm:pr-[12%]">
            <Mockup view={{ product: "relay", view: "inbox", frame: "browser" }} className="rounded-b-none!" />
          </div>

          {/* Phone */}
          <div className="absolute -bottom-6 right-0 w-[27%] animate-float sm:w-[23%] lg:w-[21%]">
            <Mockup view={{ product: "fuelup", view: "mobile", frame: "phone" }} />
          </div>

          {/* Floating notifications */}
          <div className="enter absolute -left-2 top-[22%] hidden w-[270px] md:block lg:-left-10" style={d(900)}>
            <div className="flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-lift ring-1 ring-ink/5 backdrop-blur">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fcebea]">
                <AlertTriangle className="size-4 text-negative" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.8rem] font-medium text-ink">KY-1184 left rental zone</p>
                <p className="text-[0.72rem] text-muted">Swift Fleet · just now</p>
              </div>
            </div>
          </div>
          <div className="enter absolute -left-2 top-[48%] hidden w-[280px] lg:-left-16 lg:block" style={d(1100)}>
            <div className="flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-lift ring-1 ring-ink/5 backdrop-blur">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-relay-soft">
                <CheckCircle2 className="size-4 text-relay" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.8rem] font-medium text-ink">Statements sent to 231 accounts</p>
                <p className="text-[0.72rem] text-muted">Fuel Up · automated</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <div className="relative h-px bg-line" />
    </section>
  );
}
