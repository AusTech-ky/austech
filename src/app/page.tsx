import { getCaseStudies, getFeaturedProjects, getProcess, getProducts } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { Outcomes } from "@/components/sections/outcomes";
import { WhatWeBuild } from "@/components/sections/what-we-build";
import { Process } from "@/components/sections/process";
import { WhyUs } from "@/components/sections/why-us";
import { CtaBand } from "@/components/sections/cta-band";
import { WorkCards } from "@/components/work/work-cards";
import { ProductSpotlights } from "@/components/products/product-spotlight";
import { Button } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";

export default async function HomePage() {
  const [featured, caseStudies, products, steps] = await Promise.all([
    getFeaturedProjects(),
    getCaseStudies(),
    getProducts(),
    getProcess(),
  ]);
  // Products with a panel up top aren't shown again in the work list.
  const lit = new Set(products.filter((p) => p.spotlight).map((p) => p.slug));
  const live = caseStudies.filter((p) => !p.productSlug || !lit.has(p.productSlug));
  const upcoming = featured.filter((p) => p.status === "coming-soon");

  return (
    <>
      <Hero />
      <WhyUs />
      <Outcomes />
      <WhatWeBuild />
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
            <Button href="/products" arrow className="self-start sm:self-auto">
              All products
            </Button>
          </div>
        }
      />

      {/* Selected work */}
      <Section id="work" className="pt-12 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14">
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
            <Button href="/work" arrow className="self-start sm:self-auto">
              All work
            </Button>
          </div>
          <WorkCards projects={live} upcoming={upcoming} />
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
