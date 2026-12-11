import { getCaseStudies, getFeaturedProjects, getProcess, getProducts, getServices } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { Outcomes } from "@/components/sections/outcomes";
import { ServiceShowcase } from "@/components/sections/service-showcase";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";
import { WorkCards } from "@/components/work/work-cards";
import { ProductSpotlights } from "@/components/products/product-spotlight";
import { Button } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";

export default async function HomePage() {
  const [featured, caseStudies, products, services, steps] = await Promise.all([
    getFeaturedProjects(),
    getCaseStudies(),
    getProducts(),
    getServices(),
    getProcess(),
  ]);
  // Products with a panel up top aren't shown again in the work list.
  const lit = new Set(products.filter((p) => p.spotlight).map((p) => p.slug));
  const live = caseStudies.filter((p) => !p.productSlug || !lit.has(p.productSlug));
  const upcoming = featured.filter((p) => p.status === "coming-soon");

  return (
    <>
      <Hero />
      <Outcomes />
      <Section tone="mist" id="services">
        <Container>
          <SectionHeader
            title={
              <>
                What we <span className="accent-serif">build</span>
              </>
            }
            intro="Anything from a website that brings in enquiries to the system your whole team runs on. Pick one to see real work."
          />
          <ServiceShowcase services={services} />
        </Container>
      </Section>
      <Process steps={steps} />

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
      <Section tone="mist" id="work">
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
          <WorkCards projects={live} upcoming={upcoming} />
        </Container>
      </Section>

      <CtaBand
        withReasons
        title={
          <>
            Let&apos;s talk about <span className="accent-serif">your business</span>
          </>
        }
        body="A free, no-pressure chat with the people who'd build it. We'll tell you honestly what software could do for you."
      />
    </>
  );
}
