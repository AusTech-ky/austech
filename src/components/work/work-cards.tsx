import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Accent, Project } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** A soft card colour per project accent. */
const cardColours: Record<Accent, string> = {
  fuel: "bg-[linear-gradient(150deg,#f3f7ff,#e3ecfd)]",
  swift: "bg-[linear-gradient(150deg,#f3f7ff,#e3ecfd)]",
  relay: "bg-[linear-gradient(150deg,#f2faf9,#dcefeb)]",
  property: "bg-[linear-gradient(150deg,#f3f7ff,#e3ecfd)]",
  people: "bg-[linear-gradient(150deg,#f3f7ff,#e3ecfd)]",
  sea: "bg-[linear-gradient(150deg,#f2faf9,#dcefeb)]",
  accent: "bg-[linear-gradient(150deg,#f3f7ff,#e3ecfd)]",
};

/**
 * Live work: a crisp crop of the real screen on the project's colour, then the
 * result in one line and the link. Side by side on desktop, a swipeable row on phones.
 */
export function WorkCards({ projects, upcoming }: { projects: Project[]; upcoming: Project[] }) {
  return (
    <>
      <ul className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 90} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <Link
              href={`/work/${p.slug}`}
              className="group flex h-full flex-col rounded-[26px] bg-white p-2 shadow-[0_1px_2px_rgb(15_23_42/0.05),0_12px_32px_-16px_rgb(30_58_138/0.25)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.05),0_18px_40px_-16px_rgb(30_58_138/0.35)]"
            >
              {/* The top of the real screen, big enough to read, rising slightly on hover */}
              <div className={cn("relative h-44 overflow-hidden rounded-[20px] px-5 pt-5", cardColours[p.accent])}>
                <div className="w-[135%] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-2">
                  <Mockup view={p.hero} />
                </div>
              </div>
              <div className="flex flex-1 items-center justify-between gap-4 px-3 pb-2 pt-4">
                <div>
                  <h3 className="text-title text-ink">{p.name}</h3>
                  <p className="mt-0.5 text-label text-muted">{p.clientNamed ? `${p.client} · ${p.sector}` : p.sector}</p>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-white transition-[transform,background-color] duration-300 group-hover:translate-x-0.5 group-hover:bg-sky">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>

      {upcoming.length > 0 && (
        <Reveal className="mt-4 sm:mt-5">
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-sky-soft px-4 py-2 text-label text-ink-2">
            <span className="font-semibold text-navy">Coming next</span>
            {upcoming.map((p) => p.name).join(" and ")}
          </p>
        </Reveal>
      )}
    </>
  );
}
