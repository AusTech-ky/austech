import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { FlipCard } from "./flip-card";

/** Each card: the headache first, then what changes, with a real example from our own work. */
const outcomes = [
  {
    before: "The same order typed into three different places.",
    title: "Less typing things in twice",
    example: "At Fuel Up, invoices and statements now go out by themselves.",
    tone: "sun" as const,
  },
  {
    before: "Customers ringing to ask what they could have looked up.",
    title: "Customers stop waiting on you",
    example: "With Roster, staff check their rota and payslips on their phone.",
    tone: "sea" as const,
  },
  {
    before: "Finding out how the month went once the month is over.",
    title: "You can see how things are going",
    example: "Swift's bank statements sort themselves into the right accounts.",
    tone: "coral" as const,
  },
];

export function Outcomes() {
  return (
    <Section className="mx-2 rounded-[2rem] bg-[linear-gradient(160deg,#eef3fc,#f8f7f3)] sm:mx-4 sm:rounded-[2.75rem]">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="text-h2 font-semibold text-ink">
            Fix what <span className="accent-serif">slows you down</span>
          </h2>
          <p className="mt-3 text-lead text-muted">
            We start with what you want to be different, and work backwards from there.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {outcomes.map((o, i) => (
            <Reveal as="li" key={o.title} delay={i * 90}>
              <FlipCard {...o} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
