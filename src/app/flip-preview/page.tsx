import { FlipCard } from "@/components/sections/flip-card";
import { Container } from "@/components/ui/layout";

// Temporary page to compare flip card designs. Not for merge.

const cards = [
  { before: "The same order typed into three different places.", title: "Less typing things in twice", example: "At Fuel Up, invoices and statements now go out by themselves.", tone: "sun" as const },
  { before: "Customers ringing to ask what they could have looked up.", title: "Customers stop waiting on you", example: "With Roster, staff check their rota and payslips on their phone.", tone: "sea" as const },
  { before: "Finding out how the month went once the month is over.", title: "You can see how things are going", example: "Swift's bank statements sort themselves into the right accounts.", tone: "coral" as const },
];

const variants = [
  ["a", "navy", "Current: navy, icon on top"],
  ["b", "tint", "Soft colour front, icon beside the label (matches Why us)"],
  ["c", "white", "White card, coloured icon beside the label"],
  ["d", "navy-inline", "Navy, icon beside the label, round flip button"],
] as const;

export default function Preview() {
  return (
    <div className="pb-32 pt-16">
      {variants.map(([id, v, label]) => (
        <div key={id}>
          <div className="mt-12 bg-ink py-3 text-center text-sm font-semibold text-white">
            Option {id.toUpperCase()}: {label}
          </div>
          <section id={`opt-${id}`} className="py-12">
            <Container>
              <ul className="grid gap-5 lg:grid-cols-3">
                {cards.map((c) => (
                  <li key={c.title}>
                    <FlipCard {...c} variant={v} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        </div>
      ))}
    </div>
  );
}
