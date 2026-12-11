import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** What changes for a client, each with a real example from our own work. */
const outcomes = [
  {
    title: "Less typing things in twice",
    body: "Work moves through the business on its own, so people spend their time on the parts that need a person.",
    example: "At Fuel Up, invoices and statements go out by themselves.",
    tone: "bg-sun-soft",
    mark: "bg-sun",
    rot: "lg:-rotate-[1.5deg]", shift: "lg:translate-y-6",
  },
  {
    title: "Customers stop waiting on you",
    body: "Answers, updates and self-service whenever they want them, without a phone call or office hours.",
    example: "With Roster, staff check their rota and payslips on their phone.",
    tone: "bg-sea-soft",
    mark: "bg-sea",
    rot: "lg:rotate-[1deg]", shift: "",
  },
  {
    title: "You can see how things are going",
    body: "One live picture of the business, so you find out today, not at the end of the month.",
    example: "Swift's bank statements sort themselves into the right accounts.",
    tone: "bg-coral-soft",
    mark: "bg-coral",
    rot: "lg:-rotate-[0.75deg]", shift: "lg:translate-y-10",
  },
];

export function Outcomes() {
  return (
    <Section className="pb-0! sm:pb-0! lg:pb-0!">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="text-h2 font-semibold text-ink">What changes when it&apos;s <span className="accent-serif">done right</span></h2>
          <p className="mt-5 text-lead text-muted">
            We start with what you want to be different, and work backwards from there.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {outcomes.map((o, i) => (
            <Reveal as="li" key={o.title} delay={i * 90} className={cn("zoom", o.shift)}>
              <div className={cn("tile flex h-full flex-col rounded-[1.5rem] p-7 sm:p-8", o.tone, o.rot)}>
                <span aria-hidden className={cn("block size-3 rounded-full", o.mark)} />
                <h3 className="mt-6 text-[1.4rem] font-semibold leading-tight tracking-[-0.025em] text-ink">{o.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2/80">{o.body}</p>
                <p className="mt-auto pt-6 text-[0.9rem] font-medium text-ink">{o.example}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
