import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { WorkCards } from "@/components/work/work-cards";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies of software we've designed and built: fuel management platforms, incoming-stock and warehouse systems, live vehicle tracking and shared WhatsApp inboxes for businesses in the Cayman Islands.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        title={
          <>
            Software in production, <span className="accent-serif">doing real work</span>
          </>
        }
        lead="A selection of platforms we've designed and built. Each one started with a business problem, not a feature list."
      />

      <section className="pb-14 sm:pb-20">
        <Container>
          <WorkCards projects={projects} stack />
        </Container>
      </section>

      <CtaBand
        title={
          <>
            Your project could be <span className="accent-serif">next.</span>
          </>
        }
        body="If you've got a process, product or platform idea you'd like to talk through, we'd love to hear about it."
      />
    </>
  );
}
