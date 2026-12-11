import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Accent, Project } from "@/content/types";
import { Reveal } from "@/components/ui/reveal";
import { accentClasses } from "@/lib/accent";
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
 * Live work as bold colour cards: the result first, three quick facts, then the
 * link. Full-page screenshots were too small to read here; the case studies have them.
 * Side by side on desktop, a swipeable row on phones.
 */
export function WorkCards({ projects, upcoming }: { projects: Project[]; upcoming: Project[] }) {
  return (
    <>
      <ul className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 90} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <Link
              href={`/work/${p.slug}`}
              className={cn(
                "group relative flex h-full min-h-[25rem] flex-col overflow-hidden rounded-[26px] p-7 text-ink transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 sm:p-8",
                cardColours[p.accent],
              )}
            >
              <span aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 size-48 rounded-full bg-white/40" />
              <span className="self-start rounded-full bg-white/70 px-3 py-1 text-[0.78rem] font-medium">
                {p.clientNamed ? p.client : p.sector}
              </span>
              <h3 className="mt-6 text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.03em]">
                {p.headline?.title} <span className="font-light text-ink-2/70">{p.headline?.accent}</span>
              </h3>
              <ul className="mt-6 space-y-2">
                {p.glance?.slice(0, 3).map((g) => (
                  <li
                    key={g.title}
                    className="flex items-baseline gap-2 rounded-xl bg-white/60 px-3 py-2 text-[0.9rem]"
                  >
                    <b className="font-semibold">{g.title}</b>
                    <span className="font-light text-ink-2/80">{g.detail}</span>
                  </li>
                ))}
              </ul>
              <span className="relative mt-auto flex items-center gap-3 pt-8 text-[0.95rem] font-medium">
                {p.name}
                <span className="ml-auto grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      {upcoming.length > 0 && (
        <Reveal className="mt-8 flex flex-wrap items-center gap-3 text-[0.95rem] text-muted">
          <span className="font-medium text-ink">Coming next:</span>
          {upcoming.map((p) => (
            <span key={p.slug} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-ink-2 shadow-soft">
              <span className={cn("size-2 rounded-full", accentClasses[p.accent].dot)} />
              {p.name}
              <span className="text-faint">· {p.sector}</span>
            </span>
          ))}
        </Reveal>
      )}
    </>
  );
}
