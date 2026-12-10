import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  BadgeCheck,
  Check,
  Code2,
  LayoutTemplate,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Plus,
  Search,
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
import { Swipe } from "@/components/free-website/swipe";
import { SampleSite } from "@/components/free-website/sample-site";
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

function Heading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Reveal className="slide-left">
      <h2 className={cn("max-w-2xl text-h2 font-semibold text-ink", className)}>{children}</h2>
    </Reveal>
  );
}

/** Kinds of local business, for the moving band under the hero. */
const businesses = [
  "Restaurants", "Salons", "Boat tours", "Contractors", "Fitness studios", "Landscapers",
  "Cafés", "Dive shops", "Cleaning services", "Auto repair", "Photographers", "Real estate",
];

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

        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="enter inline-flex items-center gap-2 rounded-full bg-[#ffb547]/15 px-3 py-1 text-[0.8rem] font-medium text-[#ffcf80] ring-1 ring-inset ring-[#ffb547]/35"
              style={d(0)}
            >
              <Sparkles className="size-3.5" /> Limited spots each month
            </p>
            <h1 className="enter mt-6 text-display font-semibold text-white" style={d(70)}>
              Get a website <span className="accent-serif bg-[linear-gradient(90deg,#ffcf6b,#ff7a59)] bg-clip-text text-transparent!">for free.</span>
            </h1>
            <p className="enter mt-6 max-w-lg text-lead text-white/70" style={d(140)}>
              We&apos;re a local team in Grand Cayman. We design and build your website for free. You just pay a
              monthly hosting plan to keep it live and up to date.
            </p>

            <ul className="enter mt-7 grid max-w-lg grid-cols-2 gap-x-4 gap-y-3 text-[0.9rem] text-white sm:text-[1rem]" style={d(180)}>
              {[
                "Free to build",
                `Hosting from ${fromPrice}/mo`,
                "1 hr of updates/mo",
                "No contract",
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
                Apply for your free website
              </Button>
              <a href={site.phone.href} className="inline-flex h-12 items-center justify-center gap-2 px-2 text-[0.95rem] text-white/75 transition-colors hover:text-white">
                <Phone className="size-4" /> or call {site.phone.display}
              </a>
            </div>
          </div>

          {/* An example site on a phone, with the offer pinned around it. */}
          <div className="enter relative mx-auto w-full mt-2 max-w-[240px] sm:mt-0 sm:max-w-[300px] lg:col-span-5 lg:max-w-[330px]" style={d(160)}>
            <div aria-hidden className="absolute inset-x-[-20%] top-[10%] -z-10 h-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(45_212_191/0.4),rgb(255_122_89/0.25),transparent)] blur-2xl" />
            <div className="animate-float">
              <SampleSite className="rotate-[2deg]" />
            </div>
            <div className="absolute -left-12 -bottom-[1%] rounded-2xl bg-white px-3.5 py-2.5 shadow-lift sm:-left-20 sm:px-4 sm:py-3">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">Design and build</p>
              <p className="text-[1.6rem] font-bold leading-tight tracking-[-0.02em] text-[#ff7a59]">FREE</p>
            </div>
            <div className="absolute -right-12 top-[11%] rounded-2xl bg-[#0f766e] px-4 py-3 text-white shadow-lift ring-1 ring-white/10 sm:-right-14">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-white/60">Hosting from</p>
              <p className="text-[1.3rem] font-bold leading-tight tracking-[-0.02em]">
                {fromPrice}
                <span className="text-[0.8rem] font-medium text-white/60">/mo</span>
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

      {/* ── Ticker ───────────────────────────────────────────── */}
      <div className="overflow-hidden bg-[linear-gradient(90deg,#0f766e,#1e3a8a_50%,#c2410c)] py-3.5 text-white" aria-label={`For ${businesses.join(", ")} and more`}>
        <div className="marquee flex w-max" aria-hidden>
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0 items-center">
              {businesses.map((b) => (
                <span key={b} className="flex items-center gap-5 px-2.5 text-[0.95rem] font-medium sm:text-[1.05rem]">
                  {b}
                  <span className="size-1.5 rounded-full bg-[#ffb547]" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── What you get ─────────────────────────────────────── */}
      <Section id="what" className="scroll-mt-16 py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading>
            Everything you need <span className="accent-serif text-[#0d9488]!">to get found.</span>
          </Heading>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
            {included.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <Reveal key={item.title} delay={i * 90} className="zoom group rounded-card bg-white p-4 shadow-soft ring-1 ring-line transition-shadow hover:shadow-lift sm:p-6">
                  <span style={{ background: tones[i % tones.length] }} className="grid size-10 place-items-center rounded-xl text-white transition-transform duration-300 group-hover:-rotate-6 sm:size-12 sm:rounded-2xl">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 text-[1rem] font-semibold leading-snug text-ink sm:mt-6 sm:text-[1.15rem]">{item.title}</h3>
                  <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted sm:mt-2 sm:text-[0.95rem]">{item.body}</p>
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
          <Swipe label="Pricing" gridClassName="sm:gap-4 lg:grid-cols-3">
            <Reveal className="slide-right relative overflow-hidden rounded-[1.5rem] bg-[linear-gradient(150deg,#1e3a8a,#0f766e)] p-6 text-white shadow-lift sm:p-8">
              <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-[#ffb547]/30 blur-2xl" />
              <p className="relative text-[0.85rem] font-medium text-white/70">Your website</p>
              <p className="relative mt-3 text-[2.6rem] font-bold leading-none sm:text-[3.25rem] tracking-[-0.04em]">FREE</p>
              <p className="relative mt-3 text-[0.9rem] text-white/65">Designed and built at no cost</p>
              <ul className="relative mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                {buildIncludes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#ffcf6b]" strokeWidth={3} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>

            {plans.map((plan, i) => (
              <Reveal key={plan.key} delay={90 * (i + 1)} className="slide-right relative overflow-hidden rounded-[1.5rem] bg-white p-6 ring-1 ring-line sm:p-8">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ background: i ? "#f2613f" : "#0f766e" }} />
                <p className="text-[0.85rem] font-medium text-muted">{plan.name}</p>
                <p className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-[2.6rem] font-bold leading-none tracking-[-0.04em] text-ink sm:text-[3.25rem]">{price(plan.monthly)}</span>
                  <span className="text-muted">/month</span>
                </p>
                <p className="mt-3 text-[0.9rem] text-muted">{plan.for}</p>
                <ul className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                  {plan.includes.map((x) => (
                    <li key={x} className="flex gap-3 text-[0.95rem] text-ink-2">
                      <Check className="mt-0.5 size-4 shrink-0" style={{ color: i ? "#f2613f" : "#0f766e" }} strokeWidth={3} /> {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </Swipe>
          </div>

          <Reveal className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="shrink-0 text-[0.9rem] font-medium text-muted">Hosting starts on launch day. Cancel any time. Quoted separately:</p>
            <ul className="flex flex-wrap gap-2">
              {notIncluded.map((x) => (
                <li key={x} className="rounded-full bg-white px-3 py-1 text-[0.85rem] text-ink-2 ring-1 ring-line">
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* ── How it works ─────────────────────────────────────── */}
      <Section id="how" className="scroll-mt-16 py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading>
            Live in <span className="accent-serif">four steps.</span>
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
          <p className="mt-6 text-[0.9rem] text-muted">
            <Link href="/free-website/terms" className="font-medium text-navy underline underline-offset-4">
              Read the full terms and conditions
            </Link>
          </p>
        </Container>
      </Section>

      {/* ── Apply ────────────────────────────────────────────── */}
      <section id="apply" className="relative isolate scroll-mt-16 overflow-hidden bg-[#0b1220] py-14 sm:py-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_15%_20%,rgb(20_184_166/0.35),transparent_70%),radial-gradient(ellipse_50%_50%_at_90%_90%,rgb(255_122_89/0.3),transparent_70%)]"
        />
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="contents lg:block lg:col-span-5">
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
              Apply for your free website
            </Button>
          </div>
        </Container>
      </Section>

      <OfferNav />
    </>
  );
}
