import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Check, MapPin, Minus, Phone } from "lucide-react";
import { site } from "@/content/site";
import {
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
import { HeroNetwork } from "@/components/sections/hero-network";
import { Button } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Free website for Cayman businesses",
  description: `${site.name} will design and build a one-page website with a contact form for your Cayman business for free. Just ${price(offer.monthly)} a month for hosting, with an hour of changes included. Apply in two minutes.`,
  alternates: { canonical: "/free-website" },
};

const d = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

/** The credit every free site carries, shown as it appears in a client's footer. */
function DesignedByCredit() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.85rem] text-[#6B7280]">
      Designed by Austech
      <svg width="16" height="16" viewBox="1 1 22 22" fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
      </svg>
    </span>
  );
}

export default async function FreeWebsitePage() {
  // Rendered per request so the Turnstile key is read from the runtime environment, as on /contact.
  await connection();
  return (
    <>
      {/* Hero: the contact page's dark band, with the offer at a glance. */}
      <section className="relative isolate overflow-hidden bg-[#0b1220] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_80%_30%,rgb(30_58_138/0.55),transparent_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:linear-gradient(rgb(96_165_250/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(96_165_250/0.07)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_30%,black,transparent_75%)]"
        />
        <HeroNetwork className="enter pointer-events-none absolute -right-[70%] top-24 -z-10 h-[420px] w-auto opacity-20 sm:top-10 sm:-right-[15%] sm:h-[680px] sm:opacity-40 lg:hidden" />

        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="enter inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-[0.8rem] text-white/75 ring-1 ring-inset ring-white/15" style={d(0)}>
              <MapPin className="size-3.5 text-sky" /> For businesses in the Cayman Islands
            </p>
            <h1 className="enter mt-6 text-h1 font-semibold text-white" style={d(70)}>
              Your business deserves a website. <span className="accent-serif text-sky!">We&apos;ll build it free.</span>
            </h1>
            <p className="enter mt-6 max-w-xl text-lead text-white/65" style={d(140)}>
              We&apos;re a local team in Grand Cayman. We&apos;ll design and build a modern one-page website, with a contact
              form, for your business at no cost. You just pay {price(offer.monthly)} a month for hosting, with an hour of changes
              included every month.
            </p>
            <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={d(210)}>
              <Button href="#apply" size="lg" arrow className="bg-white! text-navy! hover:bg-white/90!">
                Apply now
              </Button>
              <Button
                href="/free-website/terms"
                size="lg"
                className="bg-white/10! text-white! shadow-none! ring-1 ring-white/15 hover:bg-white/15!"
              >
                Read the terms
              </Button>
            </div>
          </div>

          <div className="enter lg:col-span-5" style={d(180)}>
            <dl className="divide-y divide-white/10 rounded-[1.5rem] bg-white/[0.04] p-2 ring-1 ring-inset ring-white/12 backdrop-blur-sm">
              {[
                ["Design and build", "Free", "A one-page website with a contact form"],
                ["Hosting and support", `${price(offer.monthly)}/mo`, `Includes ${offer.supportHours} hour of changes each month`],
                ["Full setup", `${price(offer.setup)}`, "Optional, one time: domain, email, Google, social"],
              ].map(([k, v, note]) => (
                <div key={k} className="flex items-center justify-between gap-6 px-5 py-5">
                  <div>
                    <dt className="text-[0.95rem] font-medium text-white">{k}</dt>
                    <p className="mt-1 text-[0.82rem] text-white/55">{note}</p>
                  </div>
                  <dd className="shrink-0 text-[1.4rem] font-semibold tracking-[-0.02em] text-sky">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-center text-[0.75rem] text-white/45">
              Terms and conditions apply.{" "}
              <Link href="/free-website/terms" className="underline underline-offset-2 hover:text-white/75">
                See the full terms
              </Link>
            </p>
          </div>
        </Container>
      </section>

      {/* What you get */}
      <Section>
        <Container>
          <SectionHeader
            title={
              <>
                Everything a small business needs <span className="accent-serif">to be found online.</span>
              </>
            }
            intro="Most customers in Cayman look you up on their phone before they call or visit. A clear, fast page with your details on it wins those customers."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((item, i) => (
              <Reveal key={item.title} delay={i * 60} className="rounded-card bg-white p-6 shadow-soft ring-1 ring-line">
                <span className="grid size-9 place-items-center rounded-full bg-accent-soft">
                  <Check className="size-4 text-navy" strokeWidth={2.5} />
                </span>
                <h3 className="mt-5 text-[1.05rem] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Pricing */}
      <Section tone="canvas">
        <Container>
          <SectionHeader
            title={
              <>
                Simple pricing. <span className="accent-serif">No surprises.</span>
              </>
            }
            intro="The website is free. You pay a monthly fee to keep it online and up to date, and you can add our setup package if you want us to handle the rest."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Reveal className="rounded-[1.5rem] bg-ink p-7 text-white sm:p-9">
              <p className="eyebrow text-sky!">Hosting and support</p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-[2.75rem] font-semibold tracking-[-0.03em]">{price(offer.monthly)}</span>
                <span className="text-white/55">per month</span>
              </p>
              <p className="mt-2 text-[0.9rem] text-white/55">
                Starts when your site goes live. Minimum {offer.minimumMonths} months.
              </p>
              <ul className="mt-7 space-y-3">
                {monthlyIncludes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem] text-white/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-sky" strokeWidth={2.5} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={80} className="rounded-[1.5rem] bg-white p-7 ring-1 ring-line sm:p-9">
              <p className="eyebrow">Optional setup package</p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-[2.75rem] font-semibold tracking-[-0.03em] text-ink">{price(offer.setup)}</span>
                <span className="text-muted">one time</span>
              </p>
              <p className="mt-2 text-[0.9rem] text-muted">We set up everything around your website, so you don&apos;t have to.</p>
              <ul className="mt-7 space-y-3">
                {setupIncludes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem] text-ink-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-navy" strokeWidth={2.5} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-5 grid gap-8 rounded-[1.5rem] bg-white p-7 ring-1 ring-line sm:p-9 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Priced separately</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                Need more than one page? We&apos;ll quote anything extra before we start, so you always know the cost
                up front.
              </p>
              <ul className="mt-5 space-y-2.5">
                {notIncluded.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.92rem] text-ink-2">
                    <Minus className="mt-0.5 size-4 shrink-0 text-faint" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">The fine print, in plain English</p>
              <ul className="mt-5 space-y-3 text-[0.92rem] leading-relaxed text-ink-2">
                <li>
                  Your site carries a small credit at the bottom of the page:
                  <span className="mt-2 flex w-fit rounded-lg bg-canvas px-3 py-2 ring-1 ring-line">
                    <DesignedByCredit />
                  </span>
                </li>
                <li>We may show your site in our own marketing and portfolio.</li>
                <li>
                  {site.name} owns the code and design, and licenses them to you while you&apos;re a customer. Your
                  content, logo, photos and domain stay yours.
                </li>
                <li>
                  <Link href="/free-website/terms" className="font-medium text-navy underline underline-offset-2">
                    Read the full terms and conditions
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* How it works */}
      <Section>
        <Container>
          <SectionHeader
            title={
              <>
                Local people, <span className="accent-serif">here to help.</span>
              </>
            }
            intro="We're based in Grand Cayman, so you can talk to a real person who knows the island. Here's how it works."
          />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="rounded-card bg-white p-6 ring-1 ring-line">
                <span className="grid size-8 place-items-center rounded-full bg-navy font-mono text-[0.78rem] text-white">{i + 1}</span>
                <h3 className="mt-5 text-[1.05rem] font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Apply */}
      <Section id="apply" tone="canvas" className="scroll-mt-16">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-semibold text-ink">
              Apply for your <span className="accent-serif">free website</span>
            </h2>
            <p className="mt-5 text-lead text-muted">
              Tell us a little about your business. We review every application and take on a limited number of sites
              each month.
            </p>
            <div className="mt-10 space-y-3 border-t border-line pt-8 text-[0.92rem]">
              <p className="text-muted">Rather talk to someone?</p>
              <a href={site.phone.href} className="flex items-center gap-3 font-medium text-ink transition-colors hover:text-navy">
                <Phone className="size-4 text-faint" /> {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="block font-medium text-ink transition-colors hover:text-navy">
                {site.email}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ApplyForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY} />
            <p className="mt-4 text-center text-[0.75rem] text-muted">
              <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                Privacy policy
              </Link>
            </p>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container className="max-w-[860px]">
          <SectionHeader title="Questions" />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.05rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-[1.3rem] font-light text-faint transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[44rem] text-[0.97rem] leading-relaxed text-muted">{f.a}</p>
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
    </>
  );
}
