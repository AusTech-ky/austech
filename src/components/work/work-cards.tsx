import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Accent, Project } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** A soft card colour per project accent. */
const cardColours: Record<Accent, string> = {
  fuel: "bg-[#fbe6c8]",
  swift: "bg-[#e1eafc]",
  relay: "bg-[#d6f0e5]",
  property: "bg-[#e7e3fb]",
  people: "bg-[#fbe2d9]",
  sea: "bg-[#d9eeea]",
  accent: "bg-[#e3e9f7]",
};

/**
 * Live work: a crisp crop of the real screen on the project's colour, then the
 * result in one line and the link. Side by side on desktop, a swipeable row on phones.
 */
export function WorkCards({ projects, upcoming }: { projects: Project[]; upcoming: Project[] }) {
  return (
    <>
      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 90} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <Link href={`/work/${p.slug}`} className="group flex h-full flex-col">
              {/* The top of the real screen, big enough to read, rising slightly on hover */}
              <div className={cn("relative h-52 overflow-hidden rounded-[22px] px-6 pt-6", cardColours[p.accent])}>
                <div className="w-[135%] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-2">
                  <Mockup view={p.hero} />
                </div>
              </div>
              <div className="flex flex-1 items-start justify-between gap-4 px-1 pt-5">
                <div>
                  <p className="text-[0.82rem] text-muted">{p.clientNamed ? p.client : p.sector}</p>
                  <h3 className="mt-1.5 text-[1.2rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                    {p.headline?.title} <span className="font-light text-ink-2/70">{p.headline?.accent}</span>
                  </h3>
                </div>
                <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>

      {upcoming.length > 0 && (
        <Reveal className="mt-8 text-[0.95rem] text-muted">
          <span className="font-medium text-ink">Coming next:</span> {upcoming.map((p) => p.name).join(" and ")}
        </Reveal>
      )}
    </>
  );
}
