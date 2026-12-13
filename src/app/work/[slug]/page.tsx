import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { getCaseStudies, getNextProject, getProduct, getProject, serviceTitle } from "@/lib/content";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { panelLayers, panelThemes } from "@/lib/panel-themes";
import type { MockupView } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { Stage } from "@/components/sections/stage";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { StickyProductBar } from "@/components/work/sticky-product-bar";
import { ChapterBar } from "@/components/work/chapter-bar";
import { CaseStory } from "@/components/work/case-story";

export async function generateStaticParams() {
  return (await getCaseStudies()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.seo?.title ?? `${project.name} case study`,
    description: project.seo?.description ?? project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name} case study`, description: project.summary, type: "article" },
  };
}

/** A body section's heading: a small numbered label, then one short line. */
function Heading({ n, label, title, tone, className }: { n: string; label: string; title: string; tone: string; className?: string }) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className={cn("flex items-center gap-2 text-[0.8rem] font-medium", tone)}>
        <span className="font-mono">{n}</span>
        <span className="text-faint">/</span>
        {label}
      </p>
      <h2 className="mt-3 text-h2 font-semibold text-ink">{title}</h2>
    </Reveal>
  );
}

function Gallery({ items, accent }: { items: MockupView[]; accent: Parameters<typeof Stage>[0]["accent"] }) {
  // Browser and tablet shots alternate sides; a shot's phone companion overlaps its corner.
  const browsers = items.filter((i) => i.frame !== "phone");
  const phones = items.filter((i) => i.frame === "phone");
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Picture about three-quarters wide, what it shows beside it; sides alternate row to row. */}
      {browsers.map((v, i) => (
        <Reveal key={i}>
          <figure className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
            <div className={cn("lg:col-span-9", i % 2 === 1 && "lg:order-2 lg:col-start-4")}>
              <Stage accent={accent} main={v} phone={"screenshot" in v ? v.companion : undefined} compact />
            </div>
            {(v.title || v.caption) && (
              <figcaption className={cn("lg:col-span-3", i % 2 === 1 && "lg:order-1 lg:col-start-1 lg:row-start-1")}>
                {v.title && <p className="text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">{v.title}</p>}
                {v.caption && <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{v.caption}</p>}
              </figcaption>
            )}
          </figure>
        </Reveal>
      ))}
      {phones.length > 0 && (
        <Reveal>
          <div className="grid items-center gap-8 rounded-[1.75rem] bg-canvas p-8 sm:grid-cols-[minmax(0,280px)_1fr] sm:p-12 lg:gap-16">
            <div className="mx-auto w-full max-w-[260px]">
              <Mockup view={phones[0]} />
            </div>
            <div>
              <p className="text-h3 font-semibold text-ink">{phones[0].caption}</p>
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
                Works on any phone, with nothing to download.
              </p>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const { challenge, solution, impact } = project;
  if (!challenge || !solution || !impact) notFound();

  const [next, product] = await Promise.all([
    getNextProject(project.slug),
    project.productSlug ? getProduct(project.productSlug) : null,
  ]);
  const a = accentClasses[project.accent];
  const t = panelThemes[project.accent];
  const phone = project.gallery.find((g) => g.frame === "phone");
  const { headline, glance, story } = project;

  const facts = [
    ...(project.clientNamed ? [{ k: "Client", v: project.client }] : []),
    { k: "Sector", v: project.sector },
    { k: "Services", v: project.services.map(serviceTitle).join(", ") },
    { k: "Platform", v: project.platforms.join(", ") },
  ];

  const chapters = [
    { id: "problem", label: "Problem" },
    { id: "built", label: "What we built" },
    story ? { id: "story", label: story.title } : { id: "closer-look", label: "Closer look" },
    { id: "result", label: "Result" },
  ];

  const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

  return (
    <article>
      {/* Header: a dark panel in the product's own colours, with its real screens rising out of the bottom. */}
      <header className="pt-20 sm:pt-24">
        <Container>
          <div className={cn("relative isolate overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]", t.bg)}>
            <div aria-hidden className={cn(panelLayers.glow, t.glow)} />
            <div aria-hidden className={cn(panelLayers.grid, t.grid)} />

            <div className="px-5 pt-7 sm:px-10 sm:pt-10 lg:px-16 lg:pt-12">
              <Link
                href="/work"
                className="enter group inline-flex items-center gap-1.5 text-[0.85rem] text-white/55 transition-colors hover:text-white"
              >
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> All work
              </Link>
              <p className="enter mt-9 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.85rem] text-white/60 sm:mt-12" style={enter(60)}>
                <span className={cn("size-2 rounded-full", t.badge)} />
                <span className="font-medium text-white">{project.name}</span>
                <span className="text-white/30">·</span>
                Case study
                {project.status === "live" && (
                  <span className="ml-1 rounded-full bg-[#13915f]/20 px-2 py-0.5 text-[0.7rem] font-medium text-[#7ee2b4] ring-1 ring-inset ring-[#7ee2b4]/25">
                    Live
                  </span>
                )}
              </p>
              <h1 className="enter mt-5 max-w-4xl text-h1 font-semibold text-white" style={enter(120)}>
                {headline ? (
                  <>
                    <span className="sr-only">{project.name}: </span>
                    {headline.title} <span className={cn("accent-serif", t.accent)}>{headline.accent}</span>
                  </>
                ) : (
                  project.name
                )}
              </h1>
              <p className="enter mt-6 max-w-[44rem] text-lead text-white/65" style={enter(180)}>
                {project.summary}
              </p>

              {glance && (
                <dl className="enter mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4" style={enter(240)}>
                  {glance.map((g) => (
                    <div key={g.title} className="rounded-2xl bg-white/[0.05] p-4 ring-1 ring-inset ring-white/10 sm:p-5">
                      <dt className="text-[clamp(1.2rem,0.95rem+1vw,1.7rem)] font-semibold leading-tight tracking-[-0.03em] text-white">
                        {g.title}
                      </dt>
                      <dd className="mt-1.5 text-[0.82rem] leading-snug text-white/60 sm:text-[0.88rem]">{g.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div
                className={cn("enter relative mx-auto mt-12 max-w-[1000px] sm:mt-14", project.hero.frame !== "browser" && "-mb-[5%]")}
                style={enter(320)}
              >
                <div className={cn("relative", phone && "pr-[12%]")}>
                  <Mockup view={project.hero} className="rounded-b-none! shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]!" />
                  {phone && (
                    <div className="absolute bottom-[-3%] right-0 w-[22%]">
                      <Mockup view={phone} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <dl className="enter mt-8 grid grid-cols-2 gap-x-6 gap-y-5 px-1 sm:mt-10 sm:px-10 lg:grid-cols-4 lg:px-16" style={enter(380)}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="eyebrow">{f.k}</dt>
                <dd className="mt-2 text-[0.92rem] leading-snug text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      {/* The chapters, with their bar pinned under the site header while they're on screen. */}
      <div>
      <ChapterBar chapters={chapters} activeClass={t.bg} />

      {/* 01 The problem: one line, then what got in the way. */}
      <section id="problem" className="scroll-mt-32 py-16 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Heading n="01" label="The problem" title={challenge.intro} tone={a.text} className="lg:col-span-5" />
          <ul className="grid gap-2.5 self-end lg:col-span-7">
            {challenge.points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 60} className="flex items-center gap-4 rounded-2xl bg-canvas px-5 py-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-faint ring-1 ring-line">
                  <X className="size-3.5" strokeWidth={2.2} />
                </span>
                <span className="text-[1rem] leading-snug text-ink-2">{p}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 02 What we built: one line, then the parts, a title and a few words each. */}
      <section id="built" className="scroll-mt-32 bg-canvas py-16 sm:py-24">
        <Container>
          <Heading n="02" label="What we built" title={solution.intro} tone={a.text} />
          <div className={cn("mt-10 grid grid-cols-2 gap-3 sm:gap-4", solution.features.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {solution.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 60} className="rounded-card bg-white p-5 shadow-soft sm:p-6">
                <span className={cn("grid size-9 place-items-center rounded-xl text-white", a.bg)}>
                  <Check className="size-4" strokeWidth={2.4} />
                </span>
                <h3 className="mt-5 text-[1.02rem] font-semibold leading-snug tracking-[-0.01em] text-ink">{f.title}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-snug text-muted">{f.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 03 The screens: one piece of work followed through, or a closer look. */}
      {story ? (
        <>
          <section id="story" className="scroll-mt-32 pt-16 sm:pt-24">
            <Container>
              <Heading n="03" label={story.title} title={story.intro} tone={a.text} />
            </Container>
          </section>
          <section className="pb-16 sm:pb-24 lg:pb-12">
            <Container>
              <CaseStory story={story} accent={project.accent} />
            </Container>
          </section>
        </>
      ) : (
        <section id="closer-look" className="scroll-mt-32 py-16 sm:py-24">
          <Container>
            <Heading n="03" label="A closer look" title="The screens" tone={a.text} />
            <div className="mt-12">
              <Gallery items={project.gallery} accent={project.accent} />
            </div>
          </Container>
        </section>
      )}

      {/* 04 The result: a dark panel in the product's colours, like the header. */}
      <section id="result" className="scroll-mt-32 pb-16 sm:pb-24">
        <Container>
          <Reveal className={cn("relative isolate overflow-hidden rounded-[1.5rem] px-6 py-10 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-16", t.bg)}>
            <div aria-hidden className={cn(panelLayers.glow, t.glow)} />
            <div aria-hidden className={cn(panelLayers.grid, t.grid)} />
            <p className="flex items-center gap-2 text-[0.8rem] font-medium text-white/60">
              <span className="font-mono">04</span>
              <span className="text-white/30">/</span>
              The result
            </p>
            <h2 className="mt-3 max-w-3xl text-h2 font-semibold text-white">{impact.intro}</h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {impact.items.map((item) => (
                <li key={item.title} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10 sm:p-6">
                  {item.metric ? (
                    <p className="nums text-[2.2rem] font-semibold tracking-[-0.04em] text-white">{item.metric}</p>
                  ) : (
                    <span className={cn("grid size-8 place-items-center rounded-full", t.badge)}>
                      <Check className="size-4 text-white" strokeWidth={2.4} />
                    </span>
                  )}
                  <h3 className="mt-5 text-[1.05rem] font-semibold tracking-[-0.01em] text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-snug text-white/60">{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          {product && (
            <div id="product-cta" className="mt-6">
              <Reveal className="flex flex-col gap-5 rounded-card bg-canvas p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="text-[1.05rem] font-semibold text-ink">
                    {product.website ? `${product.name} is now part of ${product.website.label}` : `${product.name} is available as a product`}
                    {product.international && <span className="font-normal text-muted"> (also outside the Cayman Islands)</span>}
                  </p>
                  <p className="mt-1 text-[0.92rem] text-muted">{product.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.website ? (
                    <Button href={product.website.href} arrow>
                      Visit {product.website.label}
                    </Button>
                  ) : (
                    <Button href={`/contact?project=${product.slug}`} arrow>
                      Request a demo
                    </Button>
                  )}
                  <Button href={`/products#${product.slug}`} variant="secondary">
                    See {product.name}
                  </Button>
                </div>
              </Reveal>
            </div>
          )}
        </Container>
      </section>
      </div>

      {/* Next project */}
      {next && next.slug !== project.slug && (
        <section className="border-t border-line">
          <Container>
            <Link href={`/work/${next.slug}`} className="group flex flex-col gap-4 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-24">
              <div>
                <p className="eyebrow">Next case study</p>
                <p className="mt-4 text-h1 font-semibold text-ink transition-colors group-hover:text-accent">{next.name}</p>
                <p className="mt-3 max-w-xl text-muted">{next.tagline}</p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full ring-1 ring-line transition-all duration-300 group-hover:bg-ink group-hover:ring-ink">
                <ArrowRight className="size-5 text-ink transition-all group-hover:translate-x-0.5 group-hover:text-white" />
              </span>
            </Link>
          </Container>
        </section>
      )}

      <CtaBand />
      {product && (
        <StickyProductBar
          name={product.name}
          slug={product.slug}
          tagline={product.tagline}
          international={product.international}
          website={product.website}
        />
      )}
    </article>
  );
}
