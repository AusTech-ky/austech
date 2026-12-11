"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Braces, Globe, LayoutDashboard, Plug, Workflow } from "lucide-react";
import type { Service, ServiceKey } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { shots } from "@/components/sections/service-showcase";
import { cn } from "@/lib/cn";

const icons = { globe: Globe, layout: LayoutDashboard, code: Braces, workflow: Workflow, plug: Plug } as const;
const iconFor = (s: Service) => icons[s.icon as keyof typeof icons] ?? LayoutDashboard;

/** Soft gradients per service, and a dark glow version for the stage. */
const grads: Record<ServiceKey, { soft: string; dark: string; ink: string }> = {
  "business-apps": { soft: "bg-[linear-gradient(150deg,#fffaf0,#f8e3b5)]", dark: "bg-[radial-gradient(ellipse_80%_80%_at_85%_0%,rgb(235_197_70/0.35),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(47_82_136/0.6),transparent_70%)] bg-[#0a1430]", ink: "text-[#ffd27a]" },
  "bespoke-software": { soft: "bg-[linear-gradient(150deg,#fbf8f3,#e8dcc6)]", dark: "bg-[radial-gradient(ellipse_80%_80%_at_85%_0%,rgb(185_162_124/0.4),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(60_50_40/0.7),transparent_70%)] bg-[#14110d]", ink: "text-[#e6d2ad]" },
  websites: { soft: "bg-[linear-gradient(150deg,#f5fcfb,#c9e9e3)]", dark: "bg-[radial-gradient(ellipse_80%_80%_at_85%_0%,rgb(20_184_166/0.38),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(15_60_110/0.6),transparent_70%)] bg-[#041a1d]", ink: "text-[#7fe3d6]" },
  automation: { soft: "bg-[linear-gradient(150deg,#f6f9ff,#d3e0fa)]", dark: "bg-[radial-gradient(ellipse_80%_80%_at_85%_0%,rgb(96_165_250/0.38),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(30_58_138/0.8),transparent_70%)] bg-[#0b1220]", ink: "text-[#9cc5fb]" },
  integrations: { soft: "bg-[linear-gradient(150deg,#fff8f5,#f7d5c8)]", dark: "bg-[radial-gradient(ellipse_80%_80%_at_85%_0%,rgb(226_88_11/0.4),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(223_90_71/0.25),transparent_70%)] bg-[#170d0a]", ink: "text-[#ffab8f]" },
};

function Screens({ k, className }: { k: ServiceKey; className?: string }) {
  const shot = shots[k];
  return (
    <div className={cn("relative", shot.phone && "pr-[16%]", className)}>
      <Mockup view={shot.main} />
      {shot.phone && (
        <div className="absolute -bottom-5 right-0 w-[26%]">
          <Mockup view={shot.phone} />
        </div>
      )}
    </div>
  );
}

/** B: pill tabs over one dark stage, in that service's colour. */
export function ShowcaseStage({ services }: { services: Service[] }) {
  const [i, setI] = useState(0);
  const s = services[i];
  const g = grads[s.key];
  return (
    <div className="mt-10">
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {services.map((x, j) => {
          const Icon = iconFor(x);
          return (
            <button
              key={x.key}
              type="button"
              onClick={() => setI(j)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[0.92rem] font-semibold transition-colors",
                j === i ? "bg-ink text-white" : "bg-white text-ink-2 hover:bg-white/70",
              )}
            >
              <Icon className="size-4" strokeWidth={1.8} />
              {x.title}
            </button>
          );
        })}
      </div>
      <div key={s.key} className={cn("showcase-in mt-5 grid items-center gap-8 overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:grid-cols-12 lg:p-12", g.dark)}>
        <div className="text-white lg:col-span-4">
          <span className={cn("text-[0.85rem] font-semibold", g.ink)}>Example: {shots[s.key].from}</span>
          <h3 className="mt-2 text-[1.6rem] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
          <p className="mt-3 text-[0.98rem] font-light leading-relaxed text-white/70">{s.short}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {s.deliverables.slice(0, 3).map((d) => (
              <li key={d} className="rounded-full bg-white/10 px-3 py-1 text-[0.78rem] text-white/85">{d}</li>
            ))}
          </ul>
          <Link href={`/services#${s.key}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.9rem] font-semibold text-ink">
            How we do it <ArrowRight className="size-4" />
          </Link>
        </div>
        <Screens k={s.key} className="pb-6 lg:col-span-8" />
      </div>
    </div>
  );
}

/** C: a bento grid; every service is a gradient tile with its screen rising out of the bottom. */
export function ShowcaseBento({ services }: { services: Service[] }) {
  const span = ["lg:col-span-4 lg:row-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => {
        const Icon = iconFor(s);
        const big = i === 0;
        return (
          <li key={s.key} className={cn(span[i], i === 0 && "sm:col-span-2")}>
            <Link
              href={`/services#${s.key}`}
              className={cn("group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 transition-shadow duration-300 hover:shadow-lift sm:p-7", grads[s.key].soft)}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white">
                  <Icon className="size-[18px] text-ink" strokeWidth={1.8} />
                </span>
                <h3 className={cn("font-semibold tracking-[-0.02em] text-ink", big ? "text-[1.5rem]" : "text-[1.15rem]")}>{s.title}</h3>
              </div>
              <p className={cn("mt-3 font-light text-ink-2", big ? "max-w-md text-[1rem]" : "text-[0.92rem]")}>{s.short}</p>
              <div className={cn("relative mt-6 transition-transform duration-500 group-hover:-translate-y-2", big ? "mx-2 -mb-2" : "-mb-16 ml-6 mr-[-2rem]")}>
                <Screens k={s.key} />
              </div>
              <span className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-white/80 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** D: a swipeable deck of big cards, with arrows and dots. */
export function ShowcaseDeck({ services }: { services: Service[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const go = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.children[Math.max(0, Math.min(services.length - 1, n))] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  return (
    <div className="mt-10">
      <ul
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          const w = (el.children[0] as HTMLElement).offsetWidth + 20;
          setAt(Math.round(el.scrollLeft / w));
        }}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
      >
        {services.map((s) => {
          const Icon = iconFor(s);
          const g = grads[s.key];
          return (
            <li key={s.key} className={cn("w-[88%] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[70%] lg:w-[62%]", g.dark)}>
              <div className="grid h-full gap-6 p-7 text-white sm:p-9 md:grid-cols-5">
                <div className="md:col-span-2">
                  <span className="grid size-10 place-items-center rounded-xl bg-white/10">
                    <Icon className={cn("size-[18px]", g.ink)} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[1.45rem] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-3 text-[0.95rem] font-light text-white/70">{s.short}</p>
                  <Link href={`/services#${s.key}`} className={cn("mt-5 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold", g.ink)}>
                    How we do it <ArrowRight className="size-4" />
                  </Link>
                </div>
                <div className="self-end md:col-span-3">
                  <Screens k={s.key} className="pb-5" />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          {services.map((s, j) => (
            <button key={s.key} type="button" aria-label={s.title} onClick={() => go(j)} className={cn("h-2 rounded-full transition-all", j === at ? "w-7 bg-ink" : "w-2 bg-ink/20")} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" onClick={() => go(at - 1)} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-sm hover:bg-white/80">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next" onClick={() => go(at + 1)} className="grid size-11 place-items-center rounded-full bg-ink text-white hover:bg-ink/90">
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
