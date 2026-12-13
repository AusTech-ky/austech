import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getCaseStudies, getNextProject, getProduct, getProject, serviceTitle } from "@/lib/content";
import { accentClasses } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { panelLayers, panelThemes } from "@/lib/panel-themes";
import { Mockup } from "@/components/mockups";
import { stageTints } from "@/components/sections/stage";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { StickyProductBar } from "@/components/work/sticky-product-bar";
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

      {/* The problem: one line, then the pain points on soft tiles. */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="text-h3 font-semibold text-ink">The problem</h2>
            <p className="mt-4 max-w-md text-[1.05rem] font-light leading-relaxed text-ink-2 sm:text-[1.12rem]">{challenge.intro}</p>
          </Reveal>
          <ul className={cn("grid gap-3 lg:col-span-7", challenge.points.length > 2 && "sm:grid-cols-2")}>
            {challenge.points.map((p, i) => (
              <Reveal
                as="li"
                key={p}
                delay={i * 60}
                className={cn("flex items-center gap-4 rounded-2xl bg-gradient-to-br px-5 py-4", stageTints[project.accent])}
              >
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full bg-white text-[0.75rem] font-semibold shadow-soft", a.text)}>
                  {i + 1}
                </span>
                <span className="text-[0.95rem] leading-snug text-ink">{p}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* What we built: a soft band in the product's colour, with the features on white tiles. */}
      <section className={cn("bg-gradient-to-b py-16 sm:py-24", stageTints[project.accent])}>
        <Container>
          <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h2 className="text-h2 font-semibold text-ink lg:col-span-5">
              What we <span className={a.text}>built</span>
            </h2>
            <p className="max-w-xl text-[1.02rem] font-light leading-relaxed text-ink-2 lg:col-span-7">{solution.intro}</p>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {solution.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 60} className="flex gap-4 rounded-2xl bg-white/80 p-5 shadow-soft">
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", a.soft)}>
                  <Check className={cn("size-4", a.text)} strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="text-[1rem] font-semibold tracking-[-0.01em] text-ink">{f.title}</h3>
                  <p className="mt-1 text-[0.9rem] font-light leading-relaxed text-muted">{f.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* The walkthrough: screens that change as you scroll (swipe on phones). */}
      {story && (
        <section className="pt-16 sm:pt-24 lg:pt-12">
          <Container>
            <Reveal>
              <h2 className="text-h3 font-semibold text-ink">{story.title}</h2>
              <p className="mt-2 text-[1rem] font-light text-muted">{story.intro}</p>
            </Reveal>
            <div className="mt-8 lg:mt-0">
              <CaseStory story={story} accent={project.accent} />
            </div>
          </Container>
        </section>
      )}

      {/* The result, then the product's own call to action. */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="rounded-[1.75rem] bg-canvas p-6 sm:p-10 lg:p-14">
            <Reveal>
              <h2 className="text-h2 font-semibold text-ink">
                The <span className={a.text}>result</span>
              </h2>
              <p className="mt-3 max-w-xl text-[1.02rem] font-light leading-relaxed text-ink-2">{impact.intro}</p>
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-10">
              {impact.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 80}>
                  {item.metric && <p className="nums text-[2.2rem] font-semibold tracking-[-0.04em] text-ink">{item.metric}</p>}
                  <h3 className="text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.92rem] font-light leading-relaxed text-muted">{item.description}</p>
                </Reveal>
              ))}
            </div>

            {product && (
              <div id="product-cta" className="mt-12">
                <Reveal className="flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div>
                    <p className="text-[1.05rem] font-semibold text-ink">
                      {product.website ? `${product.name} is now part of ${product.website.label}` : `${product.name} is available as a product`}
                      {product.international && (
                        <span className="font-normal text-muted"> (including for companies outside the Cayman Islands)</span>
                      )}
                    </p>
                    <p className="mt-1 text-[0.92rem] font-light text-muted">{product.tagline}</p>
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
          </div>
        </Container>
      </section>

      {/* Next project */}
      {next && next.slug !== project.slug && (
        <section className="border-t border-line">
          <Container>
            <Link href={`/work/${next.slug}`} className="group flex flex-col gap-4 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-24">
              <div>
                <p className="text-[0.9rem] text-muted">Next case study</p>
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
