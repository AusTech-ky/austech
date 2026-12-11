import { getFeaturedProjects, getProcess, getProducts, getServices } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { Outcomes } from "@/components/sections/outcomes";
import { Capabilities } from "@/components/sections/capabilities";
import { WhyUs } from "@/components/sections/why-us";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectFeature } from "@/components/work/project-feature";
import { ProductSpotlights } from "@/components/products/product-spotlight";
import { Button } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";

export default async function HomePage() {
  const [featured, products, services, steps] = await Promise.all([
    getFeaturedProjects(),
    getProducts(),
    getServices(),
    getProcess(),
  ]);
  // Products with a panel up top aren't shown again in the work list.
  const lit = new Set(products.filter((p) => p.spotlight).map((p) => p.slug));
  const projects = featured.filter((p) => !p.productSlug || !lit.has(p.productSlug));

  return (
    <>
      <Hero />
      <Outcomes />
      <Capabilities services={services} />
      <WhyUs />

      {/* Products */}
      <ProductSpotlights
        products={products}
        header={
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              title={
                <>
                  Our own products, <span className="accent-serif">ready to go</span>
                </>
              }
              intro="Some problems kept coming up across the island, so we built our answers into products you can start using this month."
            />
            <Button href="/products" variant="secondary" arrow className="self-start sm:self-auto">
              All products
            </Button>
          </div>
        }
      />

      {/* Selected work */}
      <Section tone="canvas" id="work">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              title={
                <>
                  Running in Cayman <span className="accent-serif">right now</span>
                </>
              }
              intro="Things we've designed and built for local businesses, in use by their staff and customers today."
            />
            <Button href="/work" variant="secondary" arrow className="self-start sm:self-auto">
              All work
            </Button>
          </div>
          <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
            {projects.map((p, i) => (
              <ProjectFeature key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      <Process steps={steps} />
      <div className="pt-20 sm:pt-28" />
      <CtaBand />
    </>
  );
}
