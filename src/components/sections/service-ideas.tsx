"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Braces, Globe, LayoutDashboard, Plug, Workflow } from "lucide-react";
import type { ServiceKey } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { shots } from "@/components/sections/service-showcase";
import { cn } from "@/lib/cn";

/** The same five services, said the way a customer would ask for them. */
const needs: {
  key: ServiceKey;
  want: string;
  build: string;
  line: string;
  result: string;
  icon: typeof Globe;
  soft: string;
  chip: string;
  ink: string;
}[] = [
  { key: "websites", want: "more customers finding me", build: "A website that brings in enquiries", line: "Fast, good-looking and easy to update, with a clear way to book or get in touch.", result: "A charter company now takes bookings straight from its site.", icon: Globe, soft: "bg-[linear-gradient(150deg,#f5fcfb,#c9e9e3)]", chip: "bg-sea-soft text-sea", ink: "text-sea" },
  { key: "business-apps", want: "less admin for my team", build: "An app your whole team runs on", line: "Accounts, orders, staff and stock in one place, on any screen.", result: "Fuel Up's cashiers, drivers and office all work from one app.", icon: LayoutDashboard, soft: "bg-[linear-gradient(150deg,#fffaf0,#f8e3b5)]", chip: "bg-sun-soft text-sun-ink", ink: "text-sun-ink" },
  { key: "automation", want: "the boring jobs done for me", build: "Automations that do the repetitive work", line: "Reminders, reports, statements and data entry that happen on their own.", result: "Swift's bank statements now sort themselves into the right accounts.", icon: Workflow, soft: "bg-[linear-gradient(150deg,#f6f9ff,#d3e0fa)]", chip: "bg-sky-soft text-navy", ink: "text-navy" },
  { key: "integrations", want: "my systems talking to each other", build: "Connections between the tools you already use", line: "Payroll, accounting, payments and messaging, without copying and pasting.", result: "Roster sends pay runs straight to the bank and the books.", icon: Plug, soft: "bg-[linear-gradient(150deg,#fff8f5,#f7d5c8)]", chip: "bg-coral-soft text-coral", ink: "text-coral" },
  { key: "bespoke-software", want: "something that fits how we work", build: "Software made for your business only", line: "When off-the-shelf tools stop fitting, we build the one that does.", result: "A furniture store tracks every piece across showroom and warehouse.", icon: Braces, soft: "bg-[linear-gradient(150deg,#fbf8f3,#e8dcc6)]", chip: "bg-[#f1ece4] text-[#7a6440]", ink: "text-[#7a6440]" },
];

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

function Head({ dark, intro }: { dark?: boolean; intro: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className={cn("text-h2 font-semibold", dark ? "text-white" : "text-ink")}>
        What we <span className="accent-serif">build</span>
      </h2>
      <p className={cn("mt-3 text-lead", dark ? "text-white/65" : "text-muted")}>{intro}</p>
    </div>
  );
}

/** E: "I want…" Visitors pick what they want; we show what we'd build and where we've done it. */
export function IdeaIWant() {
  const [i, setI] = useState(0);
  const n = needs[i];
  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-16 lg:py-20">
      {/* The whole section takes on the colour of what you pick. */}
      {needs.map((x, j) => (
        <div key={x.key} aria-hidden className={cn("absolute inset-0 -z-10 transition-opacity duration-700", x.soft, j === i ? "opacity-100" : "opacity-0")} />
      ))}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-paper to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-paper to-transparent" />
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <Head intro="Tell us what you want more of, or less of. We'll show you what we'd build." />
      <div className="mt-10">
      <p className="text-[1.5rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.9rem]">
        I want <span className={cn("transition-colors", n.ink)}>{n.want}</span>
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {needs.map((x, j) => (
          <button
            key={x.key}
            type="button"
            onClick={() => setI(j)}
            onMouseEnter={() => setI(j)}
            className={cn("rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors", j === i ? x.chip + " font-semibold" : "bg-white text-ink-2 hover:bg-white/70")}
          >
            {x.want}
          </button>
        ))}
      </div>
      <div key={n.key} className="showcase-in mt-6 grid items-center gap-8 overflow-hidden rounded-[2rem] bg-white/55 p-7 shadow-[0_30px_80px_-40px_rgb(15_23_42/0.35)] backdrop-blur-sm sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="text-[0.9rem] font-semibold text-ink-2">So we&apos;d build you</span>
          <h3 className="mt-1.5 text-[1.55rem] font-semibold leading-tight tracking-[-0.02em] text-ink">{n.build}</h3>
          <p className="mt-3 text-[0.98rem] font-light text-ink-2">{n.line}</p>
          <p className="mt-5 rounded-2xl bg-white/80 p-4 text-[0.92rem] text-ink">
            <span className={cn("font-semibold", n.ink)}>Real example: </span>
            {n.result}
          </p>
          <Link href={`/services#${n.key}`} className="mt-6 inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-ink">
            How we do it <ArrowRight className="size-4" />
          </Link>
        </div>
        <Screens k={n.key} className="pb-5 lg:col-span-7" />
      </div>
      </div>
      </div>
    </section>
  );
}

/** F: big type list. Hovering a row brings its screen up beside it. */
export function IdeaBigList() {
  const [i, setI] = useState<number | null>(null);
  const cur = needs[i ?? 0];
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <Head intro="In plain words. Hover one to see it running for a real business." />
    <div className="mt-10 grid gap-10 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {needs.map((n, j) => {
          const on = i === j;
          return (
            <li key={n.key}>
              <Link
                href={`/services#${n.key}`}
                onMouseEnter={() => setI(j)}
                onFocus={() => setI(j)}
                className={cn("group flex items-baseline gap-5 rounded-2xl px-4 py-4 transition-colors sm:px-5", on && "bg-canvas")}
              >
                <span className="w-6 shrink-0 font-mono text-[0.8rem] text-muted">0{j + 1}</span>
                <span className="flex-1">
                  <span className={cn("block text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] transition-colors sm:text-[1.8rem]", on ? n.ink : "text-ink")}>
                    {n.build}
                  </span>
                  <span className={cn("grid transition-[grid-template-rows] duration-500", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <span className="overflow-hidden">
                      <span className="block pt-2 text-[0.95rem] font-light text-ink-2">{n.result}</span>
                    </span>
                  </span>
                </span>
                <ArrowRight className={cn("size-5 shrink-0 self-center transition-all", on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0")} />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div aria-hidden className={cn("absolute -inset-16 -z-10 rounded-full opacity-80 blur-3xl transition-colors duration-700", cur.soft)} />
          {needs.map((n, j) => (
            <div
              key={n.key}
              className={cn(
                "rounded-[1.75rem] p-6 transition-all duration-500",
                n.soft,
                j === (i ?? 0) ? "relative opacity-100" : "pointer-events-none absolute inset-0 translate-y-3 opacity-0",
              )}
            >
              <Screens k={n.key} className="pb-5" />
            </div>
          ))}
        </div>
      </div>
    </div>
      </div>
    </section>
  );
}

/** Small coded scenes for G: what each part looks like in use, drawn crisp at any size. */
function Pop({ i, className, children }: { i: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("showcase-in", className)} style={{ animationDelay: `${i * 120}ms`, animationFillMode: "both" }}>
      {children}
    </div>
  );
}

function SceneWebsite() {
  return (
    <div className="relative">
      <Pop i={0} className="overflow-hidden rounded-2xl bg-white text-ink shadow-lift">
        <div className="flex items-center justify-between bg-[linear-gradient(120deg,#0f766e,#14b8a6)] px-5 py-4 text-white">
          <span className="text-[0.95rem] font-semibold">Sunset Charters</span>
          <span className="rounded-full bg-white px-3 py-1 text-[0.75rem] font-semibold text-sea">Book now</span>
        </div>
        <div className="space-y-2.5 p-5">
          <div className="text-[1.05rem] font-semibold">Pick your day on the water</div>
          <div className="grid grid-cols-3 gap-2 text-[0.78rem]">
            {["Fri 12", "Sat 13", "Sun 14"].map((d, j) => (
              <span key={d} className={cn("rounded-xl px-3 py-2 text-center", j === 1 ? "bg-sea text-white" : "bg-canvas text-ink-2")}>{d}</span>
            ))}
          </div>
        </div>
      </Pop>
      <Pop i={3} className="-mt-4 ml-auto w-[78%] rounded-2xl bg-white/95 p-4 text-ink shadow-lift backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-sea-soft text-sea"><Globe className="size-4" /></span>
          <div>
            <div className="text-[0.85rem] font-semibold">New booking request</div>
            <div className="text-[0.78rem] text-muted">Sat 13 · 4 guests</div>
          </div>
        </div>
      </Pop>
    </div>
  );
}

function SceneTeam() {
  const stats = [["Sales today", "CI$4,820"], ["Orders", "36"], ["Staff on", "7"]];
  const rows = [["Island Logistics", "Paid", "bg-sea-soft text-sea"], ["Coral Construction", "Due Fri", "bg-sun-soft text-sun-ink"], ["Harbour Rentals", "New", "bg-sky-soft text-navy"]];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3">
        {stats.map(([k, v], j) => (
          <Pop key={k} i={j} className="rounded-2xl bg-white p-4 text-ink shadow-lift">
            <div className="text-[0.72rem] text-muted">{k}</div>
            <div className="mt-1 text-[1.15rem] font-semibold tracking-[-0.02em]">{v}</div>
          </Pop>
        ))}
      </div>
      <Pop i={3} className="rounded-2xl bg-white p-2 text-ink shadow-lift">
        {rows.map(([n, st, c]) => (
          <div key={n} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.85rem] even:bg-canvas">
            <span className="font-medium">{n}</span>
            <span className={cn("rounded-full px-2.5 py-0.5 text-[0.72rem] font-semibold", c)}>{st}</span>
          </div>
        ))}
      </Pop>
    </div>
  );
}

function SceneAutomation() {
  const jobs = [
    ["8:00", "Statements sent to 231 accounts", true],
    ["9:00", "Overdue reminders sent", true],
    ["12:00", "Bank feed matched to invoices", true],
    ["17:00", "Daily sales report emailed", false],
  ] as const;
  return (
    <div className="space-y-2.5">
      {jobs.map(([t, j, done], k) => (
        <Pop key={j} i={k} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-ink shadow-lift">
          <span className="w-11 font-mono text-[0.75rem] text-muted">{t}</span>
          <span className="flex-1 text-[0.9rem] font-medium">{j}</span>
          {done ? (
            <span className="grid size-6 place-items-center rounded-full bg-sea text-[0.7rem] font-bold text-white">✓</span>
          ) : (
            <span className="size-5 animate-spin rounded-full border-2 border-sky-soft border-t-navy" />
          )}
        </Pop>
      ))}
    </div>
  );
}

function SceneIntegrations() {
  const tools = [["QuickBooks", "bg-[#e7f6ea] text-[#2c7a3f]"], ["Your bank", "bg-sky-soft text-navy"], ["Payroll", "bg-coral-soft text-coral"], ["WhatsApp", "bg-[#e3f8ec] text-[#128c4a]"]];
  return (
    <div>
      <Pop i={0} className="mx-auto w-fit rounded-2xl bg-white px-5 py-3 text-center text-ink shadow-lift">
        <div className="text-[0.72rem] text-muted">Your system</div>
        <div className="text-[1rem] font-semibold">Everything in one place</div>
      </Pop>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {tools.map(([n, c], j) => (
          <Pop key={n} i={j + 1} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 text-ink shadow-lift">
            <span className={cn("rounded-lg px-2.5 py-1 text-[0.8rem] font-semibold", c)}>{n}</span>
            <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-muted">
              <span className="size-1.5 animate-pulse rounded-full bg-sea" /> In sync
            </span>
          </Pop>
        ))}
      </div>
    </div>
  );
}

const scenes = [SceneWebsite, SceneTeam, SceneAutomation, SceneIntegrations];
const sceneGlow = [
  "bg-[radial-gradient(ellipse_80%_80%_at_80%_0%,rgb(20_184_166/0.35),transparent_70%)]",
  "bg-[radial-gradient(ellipse_80%_80%_at_80%_0%,rgb(235_197_70/0.3),transparent_70%)]",
  "bg-[radial-gradient(ellipse_80%_80%_at_80%_0%,rgb(96_165_250/0.35),transparent_70%)]",
  "bg-[radial-gradient(ellipse_80%_80%_at_80%_0%,rgb(242_97_63/0.3),transparent_70%)]",
];

const order = [needs[0], needs[1], needs[2], needs[3]];

function Panel({ i }: { i: number }) {
  const n = order[i];
  const Scene = scenes[i];
  return (
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-white/[0.06] p-5 sm:p-10">
      <div aria-hidden className={cn("absolute inset-0 -z-10 transition-opacity duration-700", sceneGlow[i])} />
      <p className="max-w-md text-[0.95rem] text-white/80">
        <span className={cn("font-semibold", ["text-[#7fe3d6]", "text-[#ffd27a]", "text-[#9cc5fb]", "text-[#ffab8f]"][i])}>Real example: </span>
        {n.result}
      </p>
      <div key={n.key} className="mt-6">
        <Scene />
      </div>
    </div>
  );
}

/** G: how it fits together. One business, the parts we can build, start with any of them. */
export function IdeaStack() {
  const [i, setI] = useState(0);
  const who = ["For your customers", "For your team", "Behind the scenes", "With your other tools"];
  return (
    <section className="relative isolate mx-2 overflow-hidden rounded-[2rem] bg-[#0b1220] py-14 sm:mx-4 sm:rounded-[2.75rem] sm:py-16 lg:py-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_85%_10%,rgb(30_58_138/0.9),transparent_70%),radial-gradient(ellipse_45%_55%_at_5%_95%,rgb(20_184_166/0.22),transparent_70%),radial-gradient(ellipse_35%_45%_at_60%_100%,rgb(242_97_63/0.14),transparent_70%)]" />
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-h2 font-semibold text-white">
            Everything your business <span className="accent-serif">runs on</span>
          </h2>
          <p className="mt-3 text-lead text-white/65">Built to work together. Start with any one.</p>
        </div>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ol className="space-y-2">
              {order.map((x, j) => {
                const Icon = x.icon;
                const on = j === i;
                return (
                  <li key={x.key}>
                    <button
                      type="button"
                      onClick={() => setI(j)}
                      onMouseEnter={() => setI(j)}
                      className={cn("flex w-full items-center gap-4 rounded-2xl p-3 pr-5 text-left transition-colors duration-300", on ? "bg-white/[0.12]" : "hover:bg-white/[0.06]")}
                    >
                      <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", x.chip)}>
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="block text-[0.8rem] font-medium text-white/50">{who[j]}</span>
                        <span className="block text-[1.05rem] font-semibold tracking-[-0.01em] text-white">{x.build}</span>
                      </span>
                    </button>
                    {on && (
                      <div className="mt-2 lg:hidden">
                        <Panel i={j} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-[0.95rem] font-light text-white/65">
              Need something none of these cover?{" "}
              <Link href="/services#bespoke-software" className="font-semibold text-white">We build that too.</Link>
            </p>
          </div>
          <div className="hidden lg:col-span-7 lg:block">
            <Panel i={i} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** H: kept simple, in the style of the flip cards: four dark glow cards, words only. */
const simple = [
  { key: "websites", icon: Globe, title: "Websites", line: "That bring in bookings and enquiries.", eg: "Charter website", chip: "bg-sea-soft text-sea", glow: "bg-[#041a1d] [background-image:radial-gradient(ellipse_90%_80%_at_90%_0%,rgb(20_184_166/0.4),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(15_60_110/0.6),transparent_70%)]" },
  { key: "business-apps", icon: LayoutDashboard, title: "Business apps", line: "Your team's orders, accounts and stock in one place.", eg: "Fuel Up", chip: "bg-sun-soft text-sun-ink", glow: "bg-[#0a1430] [background-image:radial-gradient(ellipse_90%_80%_at_90%_0%,rgb(235_197_70/0.36),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(47_82_136/0.6),transparent_70%)]" },
  { key: "automation", icon: Workflow, title: "Automations", line: "Statements, reminders and reports that send themselves.", eg: "Swift", chip: "bg-sky-soft text-navy", glow: "bg-[#0b1220] [background-image:radial-gradient(ellipse_90%_80%_at_90%_0%,rgb(96_165_250/0.4),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(30_58_138/0.7),transparent_70%)]" },
  { key: "integrations", icon: Plug, title: "Integrations", line: "Your bank, books and payroll talking to each other.", eg: "Roster", chip: "bg-coral-soft text-coral", glow: "bg-[#170d0a] [background-image:radial-gradient(ellipse_90%_80%_at_90%_0%,rgb(226_88_11/0.42),transparent_70%),radial-gradient(ellipse_70%_70%_at_0%_100%,rgb(223_90_71/0.25),transparent_70%)]" },
] as const;

export function IdeaSimple() {
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-h2 font-semibold text-ink">
              What we <span className="accent-serif">build</span>
            </h2>
            <p className="mt-3 text-lead text-muted">Websites, apps and everything that connects them.</p>
          </div>
          <Link href="/services" className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-ink">
            All services <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {simple.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.key} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <Link
                  href={`/services#${s.key}`}
                  className={cn("group flex h-[18rem] flex-col rounded-[1.5rem] p-7 text-white transition-transform duration-300 hover:-translate-y-1", s.glow)}
                >
                  <span className={cn("grid size-11 place-items-center rounded-xl", s.chip)}>
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="mt-6 text-[1.35rem] font-semibold tracking-[-0.02em]">{s.title}</span>
                  <span className="mt-2 text-[0.98rem] font-light leading-relaxed text-white/70">{s.line}</span>
                  <span className="mt-auto flex items-center justify-between">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[0.78rem] text-white/80">e.g. {s.eg}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[0.95rem] font-light text-ink-2">
          Something else in mind? <Link href="/services#bespoke-software" className="font-semibold text-ink">We build bespoke software too.</Link>
        </p>
      </div>
    </section>
  );
}
