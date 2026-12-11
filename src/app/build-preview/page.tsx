import { getServices } from "@/lib/content";
import { ServiceShowcase } from "@/components/sections/service-showcase";
import { ShowcaseBento, ShowcaseDeck, ShowcaseStage } from "@/components/sections/service-variants";
import { Container, Section, SectionHeader } from "@/components/ui/layout";

// Temporary page to compare "What we build" designs. Not for merge.

export default async function Preview() {
  const services = await getServices();
  const options = [
    ["a", "Current: list on the left, picture on the right", <ServiceShowcase key="a" services={services} />],
    ["b", "Tabs across the top, one big dark stage in each service's colour", <ShowcaseStage key="b" services={services} />],
    ["c", "Bento grid: every service at once, screens rising out of soft gradient tiles", <ShowcaseBento key="c" services={services} />],
    ["d", "Swipeable deck of big cards with arrows and dots (like manage.ky)", <ShowcaseDeck key="d" services={services} />],
  ] as const;
  return (
    <div className="pb-32 pt-16">
      {options.map(([id, label, el]) => (
        <div key={id}>
          <div className="mt-12 bg-ink py-3 text-center text-sm font-semibold text-white">
            Option {id.toUpperCase()}: {label}
          </div>
          <Section tone="mist" id={`opt-${id}`} className="mt-6">
            <Container>
              <SectionHeader
                title={
                  <>
                    What we <span className="accent-serif">build</span>
                  </>
                }
                intro="Anything from a website that brings in enquiries to the system your whole team runs on."
              />
              {el}
            </Container>
          </Section>
        </div>
      ))}
    </div>
  );
}
