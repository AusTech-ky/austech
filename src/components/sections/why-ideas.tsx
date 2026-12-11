import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { ReasonCards } from "./why-us";

/** Where the heading and line of "Why businesses hire us" could sit. Same words and cards throughout. */

function Title({ className = "" }: { className?: string }) {
  return (
    <h2 className={`text-h2 font-semibold text-ink ${className}`}>
      Why businesses <span className="accent-serif">hire us</span>
    </h2>
  );
}
const intro = "A local team that designs, builds and looks after your software.";

/** 1: centred heading and line above, the four cards in one row, button underneath. */
export function WhyCentred() {
  return (
    <Section>
      <Container>
        <Reveal className="mx-auto max-w-xl text-center">
          <Title />
          <p className="mt-3 text-lead text-muted">{intro}</p>
        </Reveal>
        <ReasonCards className="mt-10 lg:grid-cols-4" />
        <div className="mt-8 flex justify-center">
          <Button href="/contact" size="lg" arrow>
            Discuss your project
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/** 2: heading on the left, line and button on the right, in one row above the four cards. */
export function WhySplit() {
  return (
    <Section>
      <Container>
        <Reveal className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-12">
          <Title />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
            <p className="max-w-sm text-lead text-muted">{intro}</p>
            <Button href="/contact" arrow className="shrink-0 self-start sm:self-auto">
              Discuss your project
            </Button>
          </div>
        </Reveal>
        <ReasonCards className="mt-10 lg:grid-cols-4" />
      </Container>
    </Section>
  );
}

/** 3: heading and line top left, button top right, cards in a 2x2 below at full width. */
export function WhyStacked() {
  return (
    <Section>
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Title />
            <p className="mt-3 max-w-md text-lead text-muted">{intro}</p>
          </div>
          <Button href="/contact" size="lg" arrow className="self-start sm:self-auto">
            Discuss your project
          </Button>
        </Reveal>
        <ReasonCards className="mt-10" />
      </Container>
    </Section>
  );
}

/** 4: mirrored. Cards on the left, heading, line and button on the right. */
export function WhyMirror() {
  return (
    <Section>
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:order-2 lg:col-span-4">
          <Title />
          <p className="mt-3 max-w-sm text-lead text-muted">{intro}</p>
          <Button href="/contact" size="lg" arrow className="mt-8">
            Discuss your project
          </Button>
        </Reveal>
        <ReasonCards className="lg:order-1 lg:col-span-8" />
      </Container>
    </Section>
  );
}
