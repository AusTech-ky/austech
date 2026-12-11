import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Accent, Project } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** A soft card colour per project accent. */
const cardColours: Record<Accent, string> = {
  fuel: "bg-[linear-gradient(150deg,#fffaf0,#fbe8bf)]",
  swift: "bg-[linear-gradient(150deg,#f3f7ff,#dfe9fc)]",
  relay: "bg-[linear-gradient(150deg,#f2faf9,#d6eee9)]",
  property: "bg-[linear-gradient(150deg,#f3f7ff,#dfe9fc)]",
  people: "bg-[linear-gradient(150deg,#fff7f4,#f9dccf)]",
  sea: "bg-[linear-gradient(150deg,#f2faf9,#d6eee9)]",
  accent: "bg-[linear-gradient(150deg,#f3f7ff,#dfe9fc)]",
};

/**
 * Live work: a crisp crop of the real screen on the project's colour, then the
 * result in one line and the link. Side by side on desktop, a swipeable row on phones.
 */
export function WorkCards({ projects, stack, className }: { projects: Project[]; stack?: boolean; className?: string }) {
  return (
    <>
      <ul
        className={cn(
          stack
            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
            : "-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 70} className={stack ? undefined : "w-[85%] shrink-0 snap-start sm:w-auto"}>
            <Card project={p} />
          </Reveal>
        ))}
      </ul>

    </>
  );
}

function Card({ project: p }: { project: Project }) {
  const soon = p.status === "coming-soon";
  const line = p.card ? p.card.line : p.clientNamed ? `${p.client} · ${p.sector}` : p.sector;
  const body = (
    <>
      {/* The top of the real screen, big enough to read, rising slightly on hover */}
      <div className={cn("relative h-44 overflow-hidden rounded-[20px] px-5 pt-5", cardColours[p.accent])}>
        <div className="w-[135%] transform-gpu transition-transform duration-500 ease-[var(--ease-out-soft)] will-change-transform group-hover:-translate-y-1.5">
          <Mockup view={p.hero} />
        </div>
      </div>
      <div className="flex flex-1 items-center justify-between gap-4 px-3 pb-2 pt-4">
        <div>
          <h3 className="text-title text-ink">{p.card?.title ?? p.name}</h3>
          {line && <p className="mt-0.5 text-label text-muted">{line}</p>}
        </div>
        {soon ? (
          <span className="shrink-0 rounded-full bg-sky-soft px-3 py-1 text-label font-semibold text-navy">Soon</span>
        ) : (
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-white transition-[translate,background-color] duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1 group-hover:bg-sky">
            <ArrowRight className="size-4" />
          </span>
        )}
      </div>
    </>
  );
  const shell =
    "group relative flex h-full flex-col rounded-[26px] bg-white p-2 shadow-soft after:pointer-events-none after:absolute after:inset-0 after:rounded-[26px] after:opacity-0 after:shadow-lift after:transition-opacity after:duration-300";
  return soon ? (
    <div className={shell}>{body}</div>
  ) : (
    <Link href={`/work/${p.slug}`} className={cn(shell, "hover:after:opacity-100")}>
      {body}
    </Link>
  );
}
