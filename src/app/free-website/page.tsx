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
  monthlyIncludes,
  notIncluded,
  offer,
  price,
  setupIncludes,
  steps,
} from "@/content/free-website";
import { ApplyForm } from "@/components/free-website/apply-form";
import { MobileApplyBar } from "@/components/free-website/mobile-apply-bar";
import { SampleSite } from "@/components/free-website/sample-site";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Free website for Cayman businesses",
  description: `${site.name} will design and build a one-page website with a contact form for your Cayman business for free. Just ${price(offer.monthly)} a month for hosting, with an hour of changes included. No minimum term. Apply in two minutes.`,
  alternates: { canonical: "/free-website" },
};

const d = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

const icons = { layout: LayoutTemplate, mail: Mail, phone: Smartphone, search: Search };

function Heading({ eyebrow, children, className }: { eyebrow: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-h2 font-semibold text-ink">{children}</h2>
    </div>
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
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_78%_40%,rgb(30_58_138/0.7),transparent_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:linear-gradient(rgb(96_165_250/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(96_165_250/0.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_30%,black,transparent_75%)]"
        />

        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="enter inline-flex items-center gap-2 rounded-full bg-sky/15 px-3 py-1 text-[0.8rem] font-medium text-sky ring-1 ring-inset ring-sky/30"
              style={d(0)}
            >
              <Sparkles className="size-3.5" /> Limited spots each month
            </p>
            <h1 className="enter mt-6 text-display font-semibold text-white" style={d(70)}>
              Get a website <span className="accent-serif text-sky!">for free.</span>
            </h1>
            <p className="enter mt-6 max-w-lg text-lead text-white/70" style={d(140)}>
              We&apos;re a local team in Grand Cayman. We&apos;ll design and build your business a one-page website
              with a contact form, at no cost.
            </p>

            <ul className="enter mt-7 grid max-w-lg grid-cols-2 gap-x-4 gap-y-3 text-[0.9rem] text-white sm:text-[1rem]" style={d(180)}>
              {[
                "Free to build",
                `${price(offer.monthly)}/mo hosting`,
                "1 hr of updates/mo",
                "No contract",
              ].map((x) => (
                <li key={x} className="flex items-center gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-sky">
                    <Check className="size-3 text-[#0b1220]" strokeWidth={3.5} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>

            <div className="enter mt-8 flex flex-col gap-2 sm:mt-10 sm:flex-row sm:items-center sm:gap-3" style={d(230)}>
              <Button href="#apply" size="lg" arrow className="bg-sky! text-[#0b1220]! hover:bg-white!">
                Apply for your free website
              </Button>
              <a href={site.phone.href} className="inline-flex h-12 items-center justify-center gap-2 px-2 text-[0.95rem] text-white/75 transition-colors hover:text-white">
                <Phone className="size-4" /> or call {site.phone.display}
              </a>
            </div>
          </div>

          {/* An example site on a phone, with the offer pinned around it. */}
          <div className="enter relative mx-auto w-full mt-2 max-w-[240px] sm:mt-0 sm:max-w-[300px] lg:col-span-5 lg:max-w-[330px]" style={d(160)}>
            <div aria-hidden className="absolute inset-x-[-20%] top-[10%] -z-10 h-[80%] rounded-full bg-sky/25 blur-3xl" />
            <SampleSite className="rotate-[2deg]" />
            <div className="absolute -left-12 -bottom-[1%] rounded-2xl bg-white px-3.5 py-2.5 shadow-lift sm:-left-20 sm:px-4 sm:py-3">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">Design and build</p>
              <p className="text-[1.6rem] font-bold leading-tight tracking-[-0.02em] text-navy">FREE</p>
            </div>
            <div className="absolute -right-12 top-[11%] rounded-2xl bg-navy px-4 py-3 text-white shadow-lift ring-1 ring-white/10 sm:-right-14">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-white/60">Hosting</p>
              <p className="text-[1.3rem] font-bold leading-tight tracking-[-0.02em]">
                {price(offer.monthly)}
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
            <MapPin className="size-4 text-navy" /> Based in Grand Cayman
          </span>
          <span className="flex items-center gap-2">
            <Phone className="size-4 text-navy" /> Real people on the phone
          </span>
          <span className="flex items-center gap-2">
            <BadgeCheck className="size-4 text-navy" /> Here to help
          </span>
        </Container>
      </div>

      {/* ── What you get ─────────────────────────────────────── */}
      <Section className="py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading eyebrow="What you get">
            Everything you need <span className="accent-serif">to get found.</span>
          </Heading>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
            {included.map((item, i) => {
              const Icon = icons[item.icon];
              return (
                <Reveal key={item.title} delay={i * 60} className="group rounded-card bg-white p-4 shadow-soft ring-1 ring-line transition-shadow hover:shadow-lift sm:p-6">
                  <span className="grid size-10 place-items-center rounded-xl bg-navy text-white transition-transform duration-300 group-hover:-rotate-6 sm:size-12 sm:rounded-2xl">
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
      <Section tone="canvas" className="py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading eyebrow="Pricing">
            Simple pricing. <span className="accent-serif">No surprises.</span>
          </Heading>

          <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-3">
            <Reveal className="relative overflow-hidden rounded-[1.5rem] bg-navy p-6 text-white shadow-lift sm:p-8">
              <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-sky/25 blur-2xl" />
              <p className="relative text-[0.85rem] font-medium text-white/70">Your website</p>
              <p className="relative mt-3 text-[2.6rem] font-bold leading-none sm:text-[3.25rem] tracking-[-0.04em]">FREE</p>
              <p className="relative mt-3 text-[0.9rem] text-white/65">Design and build, no cost</p>
              <ul className="relative mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                {buildIncludes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem]">
                    <Check className="mt-0.5 size-4 shrink-0 text-sky" strokeWidth={3} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={60} className="rounded-[1.5rem] bg-white p-6 ring-1 ring-line sm:p-8">
              <p className="text-[0.85rem] font-medium text-muted">Hosting and support</p>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="text-[2.6rem] font-bold leading-none sm:text-[3.25rem] tracking-[-0.04em] text-ink">{price(offer.monthly)}</span>
                <span className="text-muted">/month</span>
              </p>
              <p className="mt-3 text-[0.9rem] text-muted">From launch day. Cancel any time.</p>
              <ul className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                {monthlyIncludes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem] text-ink-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-navy" strokeWidth={3} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120} className="rounded-[1.5rem] bg-white p-6 ring-1 ring-line sm:p-8">
              <p className="flex items-center justify-between text-[0.85rem] font-medium text-muted">
                Full setup
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.75rem] text-navy">Optional</span>
              </p>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="text-[2.6rem] font-bold leading-none sm:text-[3.25rem] tracking-[-0.04em] text-ink">{price(offer.setup)}</span>
                <span className="text-muted">once</span>
              </p>
              <p className="mt-3 text-[0.9rem] text-muted">We set up everything around it.</p>
              <ul className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                {setupIncludes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem] text-ink-2">
                    <Plus className="mt-0.5 size-4 shrink-0 text-navy" strokeWidth={3} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="shrink-0 text-[0.9rem] font-medium text-ink">Quoted separately:</p>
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
      <Section className="py-14! sm:py-28! lg:py-32!">
        <Container>
          <Heading eyebrow="How it works">
            Live in <span className="accent-serif">four steps.</span>
          </Heading>
          <ol className="relative mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
            <span aria-hidden className="absolute bottom-6 left-5 top-6 w-px bg-[linear-gradient(180deg,var(--color-navy),var(--color-sky))] sm:hidden" />
            <span aria-hidden className="absolute left-6 right-6 top-6 hidden h-px bg-[linear-gradient(90deg,var(--color-navy),var(--color-sky))] lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="relative flex items-start gap-4 sm:block">
                <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-navy font-semibold text-white ring-[6px] ring-paper sm:size-12 sm:text-[1.1rem] sm:ring-8">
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
          <Heading eyebrow="The fine print">
            Three things <span className="accent-serif">to know.</span>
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
                body: "You use it while you're a customer. Your content, logo and domain stay yours.",
              },
            ].map(({ Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 60} className="flex gap-4 rounded-card bg-white p-5 ring-1 ring-line sm:p-6">
                <Icon className="size-6 shrink-0 text-navy" strokeWidth={1.8} />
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
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_15%_20%,rgb(30_58_138/0.6),transparent_70%)]"
        />
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="contents lg:block lg:col-span-5">
            <h2 className="text-h1 font-semibold text-white">
              Claim your <span className="accent-serif text-sky!">free website.</span>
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
      <Section className="py-14! sm:py-28! lg:py-32!">
        <Container className="max-w-[860px]">
          <Heading eyebrow="Questions">Good questions.</Heading>
          <div className="mt-8 space-y-2.5 sm:mt-10 sm:space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white px-5 ring-1 ring-line open:shadow-soft sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1rem] font-medium text-ink sm:py-5 sm:text-[1.05rem] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-navy transition-transform duration-200 group-open:rotate-45" />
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

      <MobileApplyBar label="Apply for a free website" />
    </>
  );
}
