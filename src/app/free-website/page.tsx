import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  Code2,
  FileText,
  Globe,
  LayoutTemplate,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { site } from "@/content/site";
import {
  buildIncludes,
  faqs,
  included,
  fromPrice,
  notIncluded,
  plans,
  price,
  steps,
} from "@/content/free-website";
import { ApplyForm } from "@/components/free-website/apply-form";
import { OfferNav } from "@/components/free-website/offer-nav";
import { StepsLine } from "@/components/free-website/steps-line";
import { HeroPointer } from "@/components/free-website/hero-pointer";
import { RotatingWord } from "@/components/free-website/rotating-word";
import { TiltCard } from "@/components/free-website/tilt-card";
import { Swipe } from "@/components/free-website/swipe";
import { SampleDesktop, SampleSite } from "@/components/free-website/sample-site";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Free website for Cayman businesses",
  description: `${site.name} will design and build a website for your Cayman business for free. You just pay monthly hosting from ${fromPrice}, with an hour of updates included. No minimum term. Apply in two minutes.`,
  alternates: { canonical: "/free-website" },
};

const d = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

const icons = { layout: LayoutTemplate, mail: Mail, phone: Smartphone, search: Search };

/** Caribbean accents used alongside the brand navy: sea, coral, sun, navy. */
const tones = ["#0f766e", "#f2613f", "#e0961f", "#1e3a8a"];

/** The button row at the bottom of a pricing card; its arrow nudges forward when the card is hovered. */
function PlanCta({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("relative mt-7 flex items-center justify-between gap-3 rounded-full px-5 py-3 text-[0.92rem] font-semibold", className)}>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </span>
  );
}

function Heading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Reveal className="slide-left">
      <h2 className={cn("max-w-2xl text-h2 font-semibold text-ink", className)}>{children}</h2>
    </Reveal>
  );
}


export default async function FreeWebsitePage() {
  // Rendered per request so the Turnstile key is read from the runtime environment, as on /contact.
  await connection();

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section id="offer-hero" className="relative isolate overflow-hidden bg-[#0b1220] pb-12 pt-24 sm:pb-24 sm:pt-36">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_80%_35%,rgb(20_184_166/0.45),transparent_70%),radial-gradient(ellipse_45%_50%_at_70%_95%,rgb(255_122_89/0.35),transparent_70%),radial-gradient(ellipse_60%_70%_at_20%_10%,rgb(30_58_138/0.6),transparent_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:linear-gradient(rgb(96_165_250/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(96_165_250/0.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_30%,black,transparent_75%)]"
        />

        <HeroPointer />
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="enter text-[clamp(2rem,1.1rem+3.4vw,3.4rem)] font-medium lg:text-[clamp(2.4rem,0.6rem+3vw,3.4rem)] leading-[1.08] tracking-[-0.03em] text-white" style={d(70)}>
              A free website
              <br />
              <span className="whitespace-nowrap">
              for your{" "}
              <RotatingWord
                words={["café.", "salon.", "shop.", "boat tours.", "gym.", "business."]}
                className="accent-serif bg-[linear-gradient(90deg,#ffcf6b,#ff7a59)] bg-clip-text pb-[0.08em] text-transparent!"
              />
              </span>
            </h1>
            <p className="enter mt-3 text-[0.9rem] font-medium text-[#ffcf80]" style={d(100)}>
              *Limited spots each month
            </p>
            <p className="enter mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/70 sm:text-base" style={d(140)}>
              We&apos;re a local team in Grand Cayman. We design and build your website for free. You just pay a
              monthly hosting plan to keep it live and up to date.
            </p>

            <ul className="enter mt-7 flex max-w-xl flex-wrap gap-x-5 gap-y-2.5 text-[0.9rem] text-white sm:text-[1rem]" style={d(180)}>
              {[
                "Free to build",
                `Hosting from ${fromPrice}/mo`,
                "1 hr of updates/mo",
              ].map((x) => (
                <li key={x} className="flex items-center gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#2dd4bf]">
                    <Check className="size-3 text-[#0b1220]" strokeWidth={3.5} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>

            <div className="enter mt-8 flex flex-col gap-2 sm:mt-10 sm:flex-row sm:items-center sm:gap-3" style={d(230)}>
              <Button href="#apply" size="lg" arrow className="bg-[#ffb547]! text-[#0b1220]! hover:bg-[#ffc76e]!">
                Apply now
              </Button>
              <a href={site.phone.href} className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap px-2 text-[0.95rem] text-white/75 transition-colors hover:text-white">
                <Phone className="size-4" /> or call {site.phone.display}
              </a>
            </div>
          </div>

          {/* The example site on a laptop and a phone, with the offer pinned around it. */}
          <div className="enter relative mx-auto hidden w-full max-w-[640px] sm:block lg:col-span-7 lg:max-w-none xl:-mr-10" style={d(160)}>
            <div aria-hidden className="absolute inset-x-[-10%] top-[5%] -z-10 h-[90%] rounded-full bg-[radial-gradient(closest-side,rgb(45_212_191/0.4),rgb(255_122_89/0.25),transparent)] blur-2xl" />
            <div
              className="pb-[13%] pl-[15%] pt-[4%] transition-transform duration-300 ease-out"
              style={{ transform: "perspective(1400px) rotateY(calc(var(--tx, 0) * 5deg)) rotateX(calc(var(--ty, 0) * -4deg))" }}
            >
              <SampleDesktop className="ring-1 ring-white/10" />
            </div>
            <div
              className="absolute bottom-0 left-0 w-[26%] transition-transform duration-300 ease-out"
              style={{ transform: "translate(calc(var(--tx, 0) * -14px), calc(var(--ty, 0) * -10px))" }}
            >
              <div className="animate-float">
              <SampleSite className="-rotate-[3deg]" />
              </div>
            </div>
            <div
              className="absolute -top-7 left-[22%] transition-transform duration-500 ease-out"
              style={{ transform: "translate(calc(var(--tx, 0) * 18px), calc(var(--ty, 0) * 12px))" }}
            >
            <p className="chip-pop flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[0.9rem] text-ink shadow-lift" style={{ animationDelay: "600ms, -2s" }}>
              <span className="grid size-8 place-items-center rounded-full bg-[#f2613f] text-white">
                <Sparkles className="size-4" />
              </span>
              <span>
                Designed and built <b className="font-semibold text-[#f2613f]">free</b>
              </span>
            </p>
            </div>
            <div
              className="absolute bottom-[2%] right-[4%] transition-transform duration-500 ease-out"
              style={{ transform: "translate(calc(var(--tx, 0) * 26px), calc(var(--ty, 0) * 16px))" }}
            >
            <p className="chip-pop flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[0.9rem] text-ink shadow-lift" style={{ animationDelay: "850ms, -4s" }}>
              <span className="grid size-8 place-items-center rounded-full bg-[#0f766e] text-white">
                <ShieldCheck className="size-4" />
              </span>
              <span>
                Hosting from <b className="font-semibold text-[#0f766e]">{fromPrice}</b>/mo
              </span>
            </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Local strip ──────────────────────────────────────── */}
      <div className="border-b border-line bg-white">
        <Container className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 text-center text-[0.85rem] text-ink-2 sm:gap-x-10 sm:py-5 sm:text-[0.92rem]">
          <span className="flex items-center gap-2">
            <MapPin className="size-4 text-[#ff7a59]" /> Based in Grand Cayman
          </span>
          <span className="flex items-center gap-2">
            <Phone className="size-4 text-[#0f766e]" /> Real people on the phone
          </span>
          <span className="flex items-center gap-2">
            <BadgeCheck className="size-4 text-[#e0961f]" /> Here to help
          </span>
        </Container>
      </div>

      {/* ── Example site, desktop and phone ──────────────────── */}
      <Section id="example" className="overflow-hidden py-14! sm:hidden">
        <Container>
          <Heading>
            Looks great on <span className="accent-serif text-[#ea580c]!">every screen.</span>
          </Heading>
          <p className="mt-3 max-w-xl text-[0.95rem] text-muted sm:text-lead">
            An example of the kind of site we build: an online home store, on a laptop and on a phone.
          </p>
          <div className="relative mt-8 pb-6 sm:mt-14 sm:pr-[12%]">
            <div aria-hidden className="absolute inset-x-[10%] top-[15%] -z-10 h-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(45_212_191/0.25),rgb(255_181_71/0.18),transparent)] blur-2xl" />
            <Reveal className="slide-left">
              <SampleDesktop />
            </Reveal>
            <Reveal delay={150} className="slide-right absolute -bottom-2 right-0 w-[30%] max-w-[250px] sm:w-[22%]">
              <SampleSite className="rotate-[3deg]" />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ── What you get ─────────────────────────────────────── */}
      <Section id="what" className="scroll-mt-16 py-12! sm:py-16! lg:py-20!">
        <Container>
          <Heading>
            Everything you need <span className="accent-serif text-[#0d9488]!">to get found.</span>
          </Heading>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
            {included.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <Reveal key={item.title} delay={i * 90} className="zoom h-full">
                  <div className="group relative isolate h-full rounded-card bg-white p-4 shadow-soft transition-[translate] duration-500 ease-[var(--ease-out-soft)] after:pointer-events-none after:absolute after:inset-0 after:-z-20 after:rounded-card after:opacity-0 after:shadow-lift after:transition-opacity after:duration-500 hover:-translate-y-1.5 hover:after:opacity-100 sm:p-6">
                    {/* A soft wash of the card's colour fades in from the icon's corner */}
                    <span
                      aria-hidden
                      style={{ background: `radial-gradient(120% 90% at 0% 0%, ${tones[i % tones.length]}24, transparent 70%)` }}
                      className="absolute inset-0 -z-10 rounded-card opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span
                      style={{ background: tones[i % tones.length] }}
                      className="grid size-10 place-items-center rounded-xl text-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.5,0.64,1)] group-hover:scale-110 sm:size-12 sm:rounded-2xl"
                    >
                      <Icon className="size-5 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-0.5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 text-[1rem] font-semibold leading-snug text-ink sm:mt-6 sm:text-[1.15rem]">{item.title}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted sm:mt-2 sm:text-[0.95rem]">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ── Pricing ──────────────────────────────────────────── */}
      <Section id="pricing" tone="canvas" className="scroll-mt-16 py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading>
            Simple pricing. <span className="accent-serif text-[#ea580c]!">No surprises.</span>
          </Heading>

          <div className="mt-8 sm:mt-12">
          <Swipe label="Pricing" gridClassName="lg:grid-cols-3 lg:gap-4">
            <Reveal className="slide-right h-full">
              <TiltCard
                href="#apply"
                light="rgb(255 255 255 / 0.14)"
                className="rounded-[1.5rem] bg-[linear-gradient(150deg,#1e3a8a,#0f766e)] p-6 text-white shadow-lift sm:p-8"
              >
                <p className="relative text-[0.85rem] font-medium text-white/70">Your website</p>
                <p className="relative mt-3 origin-left text-[2.6rem] font-bold leading-none tracking-[-0.04em] transition-transform duration-300 group-hover:scale-105 sm:text-[3.25rem]">FREE</p>
                <p className="relative mt-3 text-[0.9rem] text-white/65">Designed and built at no cost</p>
                <ul className="relative mt-5 flex-1 space-y-2.5 sm:mt-7 sm:space-y-3">
                  {buildIncludes.map((x) => (
                    <li key={x} className="flex gap-3 text-[0.95rem]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#ffcf6b]" strokeWidth={3} /> {x}
                    </li>
                  ))}
                </ul>
                <PlanCta className="bg-white/12 text-white group-hover:bg-[#ffb547] group-hover:text-[#0b1220]">Apply now</PlanCta>
              </TiltCard>
            </Reveal>

            {plans.map((plan, i) => {
              const tone = i ? "#f2613f" : "#0f766e";
              return (
                <Reveal key={plan.key} delay={90 * (i + 1)} className="slide-right h-full">
                  <TiltCard
                    href="#apply"
                    className="rounded-[1.5rem] p-6 sm:p-8"
                    style={
                      {
                        background: i ? "#fdf0ea" : "#e6f4f1",
                        "--ring": i ? "rgb(242 97 63 / 0.22)" : "rgb(15 118 110 / 0.2)",
                        "--tone": tone,
                      } as React.CSSProperties
                    }
                  >
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1.5px_var(--ring)] transition-shadow duration-300 group-hover:shadow-[inset_0_0_0_2px_var(--tone),0_24px_50px_-24px_rgb(13_16_20/0.35)]" />
                    <span className="relative inline-block self-start rounded-full px-3 py-1 text-[0.8rem] font-semibold text-white" style={{ background: tone }}>
                      {plan.name}
                    </span>
                    <p className="relative mt-3 flex items-baseline gap-3">
                      <span className="origin-left text-[2.6rem] font-bold leading-none tracking-[-0.04em] text-ink transition-transform duration-300 group-hover:scale-105 sm:text-[3.25rem]">{price(plan.monthly)}</span>
                      <span className="text-muted">/month</span>
                    </p>
                    <p className="relative mt-3 text-[0.9rem] text-muted">{plan.for}</p>
                    <ul className="relative mt-5 flex-1 space-y-2.5 sm:mt-7 sm:space-y-3">
                      {plan.includes.map((x) => (
                        <li key={x} className="flex gap-3 text-[0.95rem] text-ink-2">
                          <Check className="mt-0.5 size-4 shrink-0" style={{ color: tone }} strokeWidth={3} /> {x}
                        </li>
                      ))}
                    </ul>
                    <PlanCta className="bg-white text-ink transition-colors duration-300 group-hover:bg-[var(--tone)] group-hover:text-white">
                      Apply with {plan.name}
                    </PlanCta>
                  </TiltCard>
                </Reveal>
              );
            })}
          </Swipe>
          </div>

          <Reveal className="mt-6 grid justify-items-center gap-4 rounded-[1.5rem] bg-white p-5 text-center shadow-soft sm:mt-8 sm:p-6">
            <ul className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-6">
              {["Hosting starts on launch day", "Cancel any time"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-[0.95rem] font-medium text-ink">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0f766e]">
                    <Check className="size-3.5 text-white" strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-3">
              <p className="shrink-0 text-[0.9rem] text-muted">Quoted separately:</p>
              <ul className="flex flex-wrap justify-center gap-2">
                {notIncluded.map((x, i) => {
                  const Icon = [Clock, Sparkles, Globe][i % 3];
                  const tint = [
                    ["#fff3dc", "#b7791f"],
                    ["#fdf0ea", "#f2613f"],
                    ["#e6f4f1", "#0f766e"],
                  ][i % 3];
                  return (
                    <li key={x} className="flex items-center gap-1.5 rounded-full py-1.5 pl-2 pr-3 text-[0.85rem] font-medium text-ink-2" style={{ background: tint[0] }}>
                      <Icon className="size-3.5" style={{ color: tint[1] }} strokeWidth={2.2} />
                      {x}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ── How it works: a slide deck that holds still while you scroll ── */}
      <Section id="how" className="scroll-mt-16 py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading>
            Live in <span className="accent-serif text-[#ea580c]!">four steps.</span>
          </Heading>
          <ol className="relative mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
            <StepsLine />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="slide-right relative flex items-start gap-4 sm:block">
                <span style={{ background: tones[i % tones.length] }} className="relative grid size-10 shrink-0 place-items-center rounded-full font-semibold text-white ring-[6px] ring-paper sm:size-12 sm:text-[1.1rem] sm:ring-8">
                  {i + 1}
                </span>
                <div className="pt-1.5 sm:pt-0">
                  <h3 className="text-[1.1rem] font-semibold text-ink sm:mt-5 sm:text-[1.2rem]">{s.title}</h3>
                  <p className="mt-1 text-[0.95rem] text-muted sm:mt-1.5">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ── The fine print ───────────────────────────────────── */}
      <Section tone="canvas" className="py-14! sm:py-20!">
        <Container>
          <Heading>
            Three things <span className="accent-serif text-[#0d9488]!">to know.</span>
          </Heading>
          <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-3">
            {[
              {
                Icon: BadgeCheck,
                title: "A small credit",
                body: (
                  <>
                    Your site shows <b className="font-medium text-ink">Designed by Austech</b> at the bottom.
                  </>
                ),
              },
              { Icon: Megaphone, title: "We can show it off", body: "We may feature your site in our ads and portfolio." },
              {
                Icon: Code2,
                title: "We own the code",
                body: "You use it while you're on a hosting plan. Your content, logo and domain stay yours.",
              },
            ].map(({ Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 60} className={cn(i % 2 ? "slide-right" : "slide-left", "flex gap-4 rounded-card bg-white p-5 ring-1 ring-line sm:p-6")}>
                <Icon className="size-6 shrink-0" style={{ color: tones[i] }} strokeWidth={1.8} />
                <div>
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 sm:mt-8">
            <Link
              href="/free-website/terms"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-[0.95rem] font-medium text-ink shadow-soft transition-colors duration-300 hover:bg-[#0f766e] hover:text-white"
            >
              <span className="grid size-9 place-items-center rounded-full bg-[#0f766e] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#0f766e]">
                <FileText className="size-4" strokeWidth={2} />
              </span>
              Read the full terms and conditions
              <ArrowRight className="size-4 text-[#f2613f] transition-[translate,color] duration-300 group-hover:translate-x-1 group-hover:text-white" />
            </Link>
          </Reveal>
        </Container>
      </Section>

      {/* ── Apply ────────────────────────────────────────────── */}
      <section id="apply" className="relative isolate scroll-mt-16 overflow-clip bg-[#0b1220] py-14 sm:py-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_15%_20%,rgb(20_184_166/0.35),transparent_70%),radial-gradient(ellipse_50%_50%_at_90%_90%,rgb(255_122_89/0.3),transparent_70%)]"
        />
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="contents lg:sticky lg:top-24 lg:col-span-5 lg:block lg:self-start">
            <h2 className="text-h1 font-semibold text-white">
              Claim your <span className="accent-serif bg-[linear-gradient(90deg,#ffcf6b,#ff7a59)] bg-clip-text text-transparent!">free website.</span>
            </h2>
            <p className="-mt-8 max-w-md text-lead text-white/65 lg:mt-5">Takes two minutes. We&apos;ll call you to talk it through.</p>
            <div className="order-last space-y-3 border-t border-white/10 pt-8 text-[0.95rem] lg:mt-10">
              <p className="text-white/50">Rather talk to someone?</p>
              <a href={site.phone.href} className="flex items-center gap-3 font-medium text-white transition-colors hover:text-sky">
                <Phone className="size-4 text-white/50" /> {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-medium text-white transition-colors hover:text-sky">
                <Mail className="size-4 text-white/50" /> {site.email}
              </a>
            </div>
          </div>
          <div className="-mt-4 lg:col-span-7 lg:mt-0">
            <ApplyForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY} />
            <p className="mt-4 text-center text-[0.75rem] text-white/45">
              <Link href="/privacy" className="underline underline-offset-2 hover:text-white/75">
                Privacy policy
              </Link>
            </p>
          </div>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <Section id="faq" className="scroll-mt-16 py-14! sm:py-28! lg:py-32!">
        <Container className="max-w-[860px]">
          <Heading>Good questions.</Heading>
          <div className="mt-8 space-y-2.5 sm:mt-10 sm:space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white px-5 ring-1 ring-line open:shadow-soft sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1rem] font-medium text-ink sm:py-5 sm:text-[1.05rem] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-[#f2613f] transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="-mt-1 max-w-[44rem] pb-5 text-[0.97rem] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10">
            <Button href="#apply" size="lg" arrow>
              Apply now
            </Button>
          </div>
        </Container>
      </Section>

      <OfferNav />
    </>
  );
}
