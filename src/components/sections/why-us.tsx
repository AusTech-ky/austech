import { Handshake, LifeBuoy, MapPin, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** Why a local business would hire us, in plain terms. */
const reasons = [
  {
    icon: MapPin,
    title: "We're just down the road",
    body: "We're based in Grand Cayman, so we can come and see how you work, meet your team and sit down over coffee, not just on a video call.",
    tone: "bg-sky-soft",
    chip: "text-navy",
  },
  {
    icon: Handshake,
    title: "You talk to the people building it",
    body: "No account managers or hand-offs. The people you explain the problem to are the ones who design and build the fix.",
    tone: "bg-sea-soft",
    chip: "text-sea",
  },
  {
    icon: MousePointerClick,
    title: "You see it working early",
    body: "Clickable designs in the first weeks, then working software every couple of weeks, so there are no surprises at the end.",
    tone: "bg-sun-soft",
    chip: "text-sun-ink",
  },
  {
    icon: LifeBuoy,
    title: "We stay after launch",
    body: "We host it, keep it secure and keep improving it as your business changes.",
    tone: "bg-coral-soft",
    chip: "text-coral",
  },
];

export function WhyUs() {
  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-h2 font-semibold text-ink">
            Why businesses <span className="accent-serif">hire us</span>
          </h2>
          <p className="mt-5 max-w-md text-lead text-muted">
            We&apos;re a local team that designs, builds and looks after software for growing businesses. Tell us
            what&apos;s slowing you down and we&apos;ll give you an honest view of what would help.
          </p>
          <Button href="/contact" size="lg" arrow className="mt-8">
            Discuss your project
          </Button>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {reasons.map(({ icon: Icon, ...r }, i) => (
            <Reveal as="li" key={r.title} delay={i * 80}>
              <div className={cn("tile h-full rounded-[1.5rem] p-6 sm:p-7", r.tone)}>
                <span className="grid size-11 place-items-center rounded-xl bg-white">
                  <Icon className={cn("size-5", r.chip)} strokeWidth={1.9} />
                </span>
                <h3 className="mt-5 text-[1.05rem] font-semibold tracking-[-0.02em] text-ink">{r.title}</h3>
                <p className="mt-2 text-[0.92rem] font-light leading-relaxed text-ink-2/85">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
