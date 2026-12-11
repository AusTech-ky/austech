import { getServices } from "@/lib/content";
import { ServiceShowcase } from "@/components/sections/service-showcase";
import { IdeaBigList, IdeaIWant, IdeaSimple, IdeaStack } from "@/components/sections/service-ideas";
import { Container, Section, SectionHeader } from "@/components/ui/layout";

// Temporary page to compare "What we build" designs. Not for merge.

function Label({ children }: { children: React.ReactNode }) {
  return <div className="my-10 bg-ink py-3 text-center text-sm font-semibold text-white">{children}</div>;
}

export default async function Preview() {
  const services = await getServices();
  return (
    <div className="pb-32 pt-16">
      <Label>Option H: simple, in the style of the flip cards (words only, no pictures)</Label>
      <div id="opt-h"><IdeaSimple /></div>
      <Label>Option A: current</Label>
      <Section tone="mist">
        <Container>
          <SectionHeader title={<>What we <span className="accent-serif">build</span></>} intro="Anything from a website that brings in enquiries to the system your whole team runs on." />
          <ServiceShowcase services={services} />
        </Container>
      </Section>
      <Label>Option E: &quot;I want...&quot; (the whole section changes colour with what you pick)</Label>
      <div id="opt-e"><IdeaIWant /></div>
      <Label>Option F: big type on the plain page, with a coloured glow behind the picture</Label>
      <div id="opt-f"><IdeaBigList /></div>
      <Label>Option G: how it fits together, on a dark scene like the product panels</Label>
      <div id="opt-g"><IdeaStack /></div>
    </div>
  );
}
