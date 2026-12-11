"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Braces, Check, Globe, LayoutDashboard, Plug, Workflow } from "lucide-react";
import type { MockupView, ServiceKey } from "@/content/types";
import { Mockup } from "@/components/mockups";
import { PhoneFrame } from "@/components/mockups/frames";
import { cn } from "@/lib/cn";

type Need = {
  key: ServiceKey;
  want: string;
  title: string;
  line: string;
  eg: string;
  phone: MockupView | "automation";
  pings: [string, string];
  icon: typeof Globe;
  soft: string;
  chip: string;
  ink: string;
  glowInk: string;
  glow: string;
};

/** What we build, in a customer's words, each shown on a real phone screen with what just happened. */
const needs: Need[] = [
  {
    key: "websites", want: "more customers finding me", title: "Websites", line: "Look the part online and take bookings while you sleep.", eg: "a charter company",
    phone: { screenshot: "/work/19-north/home-mobile.jpg", alt: "", frame: "phone" }, pings: ["New booking request", "Sat 13 · 4 guests"],
    icon: Globe, soft: "bg-[linear-gradient(150deg,#f5fcfb,#c9e9e3)]", chip: "bg-sea-soft text-sea", ink: "text-sea", glowInk: "text-[#7fe3d6]",
    glow: "bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgb(20_184_166/0.35),transparent_70%)]",
  },
  {
    key: "business-apps", want: "less admin for my team", title: "Team apps", line: "Orders, accounts and staff in one place, on any phone.", eg: "Fuel Up",
    phone: { product: "fuelup", view: "mobile", frame: "phone" }, pings: ["Statement sent", "Island Logistics"],
    icon: LayoutDashboard, soft: "bg-[linear-gradient(150deg,#fffaf0,#f8e3b5)]", chip: "bg-sun-soft text-sun-ink", ink: "text-sun-ink", glowInk: "text-[#ffd27a]",
    glow: "bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgb(235_197_70/0.3),transparent_70%)]",
  },
  {
    key: "automation", want: "the boring jobs done for me", title: "Automations", line: "The repetitive jobs, done for you every day.", eg: "Swift",
    phone: "automation", pings: ["Bank statement sorted", "48 transactions"],
    icon: Workflow, soft: "bg-[linear-gradient(150deg,#f6f9ff,#d3e0fa)]", chip: "bg-sky-soft text-navy", ink: "text-navy", glowInk: "text-[#9cc5fb]",
    glow: "bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgb(96_165_250/0.35),transparent_70%)]",
  },
  {
    key: "integrations", want: "my systems talking to each other", title: "Integrations", line: "Pay, books and banking in sync. No copying and pasting.", eg: "Roster",
    phone: { screenshot: "/work/roster/portal-mobile.jpg", alt: "", frame: "phone" }, pings: ["Payslips sent to staff", "October pay run"],
    icon: Plug, soft: "bg-[linear-gradient(150deg,#fff8f5,#f7d5c8)]", chip: "bg-coral-soft text-coral", ink: "text-coral", glowInk: "text-[#ffab8f]",
    glow: "bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgb(242_97_63/0.3),transparent_70%)]",
  },
  {
    key: "bespoke-software", want: "something that fits how we work", title: "Custom software", line: "When off-the-shelf stops fitting, we build what does.", eg: "a furniture store",
    phone: { screenshot: "/work/furniture-inventory/phone-product.jpg", alt: "", frame: "phone" }, pings: ["Stock moved", "Warehouse → showroom"],
    icon: Braces, soft: "bg-[linear-gradient(150deg,#fbf8f3,#e8dcc6)]", chip: "bg-[#f1ece4] text-[#7a6440]", ink: "text-[#7a6440]", glowInk: "text-[#e6d2ad]",
    glow: "bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgb(185_162_124/0.35),transparent_70%)]",
  },
];

/** A coded phone screen for automations: today's jobs, done by themselves. */
function AutomationPhone() {
  const jobs = [
    ["8:00", "Statements sent", "231 accounts"],
    ["9:00", "Reminders sent", "12 overdue"],
    ["12:00", "Bank feed sorted", "48 transactions"],
    ["17:00", "Sales report", "Emailed to you"],
  ];
  return (
    <PhoneFrame label="Today's automated jobs, each done by itself">
      <div className="h-full bg-[#f5f7fb] px-5 pt-[68px] text-ink">
        <div className="text-[13px] text-muted">Thursday</div>
        <div className="text-[26px] font-semibold tracking-[-0.02em]">Done for you today</div>
        <div className="mt-5 space-y-3">
          {jobs.map(([t, a, b], j) => (
            <div key={a} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <span className={cn("grid size-9 place-items-center rounded-full", j < 3 ? "bg-sea text-white" : "bg-sky-soft text-navy")}>
                {j < 3 ? <Check className="size-4" strokeWidth={3} /> : <span className="text-[11px] font-semibold">5pm</span>}
              </span>
              <span className="flex-1">
                <span className="block text-[15px] font-semibold">{a}</span>
                <span className="block text-[12px] text-muted">{b}</span>
              </span>
              <span className="font-mono text-[11px] text-muted">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

/** One phone, upright and big enough to read, with what just happened popping in beside it. */
function Showpiece({ n, className }: { n: Need; className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[22rem] py-4", className)}>
      <div className="showcase-in mx-auto w-[52%] sm:w-[62%]">
        {n.phone === "automation" ? <AutomationPhone /> : <Mockup view={n.phone} />}
      </div>
      <div
        className="showcase-in absolute left-0 top-[18%] flex items-center gap-2.5 rounded-2xl bg-white py-2.5 pl-2.5 pr-4 text-ink shadow-lift"
        style={{ animationDelay: "250ms", animationFillMode: "both" }}
      >
        <span className={cn("grid size-8 place-items-center rounded-xl", n.chip)}>
          <n.icon className="size-4" strokeWidth={1.8} />
        </span>
        <span>
          <span className="block text-[0.8rem] font-semibold leading-tight">{n.pings[0]}</span>
          <span className="block text-[0.72rem] text-muted">{n.pings[1]}</span>
        </span>
      </div>
      <div
        className="showcase-in absolute bottom-[14%] right-0 rounded-full bg-white px-3.5 py-1.5 text-[0.75rem] font-semibold text-ink shadow-lift"
        style={{ animationDelay: "450ms", animationFillMode: "both" }}
      >
        Built for {n.eg}
      </div>
    </div>
  );
}

function Head({ dark, title, intro }: { dark?: boolean; title?: React.ReactNode; intro: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className={cn("text-h2 font-semibold", dark ? "text-white" : "text-ink")}>
        {title ?? (
          <>
            What we <span className="accent-serif">build</span>
          </>
        )}
      </h2>
      <p className={cn("mt-3 text-lead", dark ? "text-white/65" : "text-muted")}>{intro}</p>
    </div>
  );
}

/** What we build: the services in big type; hover or tap one to see it running for a real business. */
export function WhatWeBuild() {
  const [i, setI] = useState(0);
  const cur = needs[i];
  return (
    <section id="services" className="relative isolate mx-2 overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#eef3fc,#f8f7f3)] py-14 sm:mx-4 sm:rounded-[2.75rem] sm:py-16 lg:py-20">
      {/* A wash of the chosen service's colour drifts in from the right, so the background moves with the section. */}
      {needs.map((x, j) => (
        <div
          key={x.key}
          aria-hidden
          className={cn("absolute inset-0 -z-10 transition-opacity duration-700 [mask-image:radial-gradient(ellipse_70%_90%_at_85%_50%,black,transparent_75%)]", x.soft, j === i ? "opacity-100" : "opacity-0")}
        />
      ))}
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Head intro="Pick one to see it running for a real business." />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {needs.map((n, j) => {
              const on = i === j;
              return (
                <li key={n.key}>
                  <div
                    onMouseEnter={() => setI(j)}
                    className={cn("group flex items-baseline gap-5 rounded-2xl px-4 py-3.5 transition-colors sm:px-5", on && "bg-white/70")}
                  >
                    <span className="w-6 shrink-0 font-mono text-[0.8rem] text-muted">0{j + 1}</span>
                    <span className="flex-1">
                      <button
                        type="button"
                        aria-expanded={on}
                        onClick={() => setI(j)}
                        className={cn("block text-left text-[1.8rem] font-semibold leading-tight tracking-[-0.03em] transition-colors sm:text-[2.2rem]", on ? n.ink : "text-ink")}
                      >
                        {n.title}
                      </button>
                      <span className={cn("grid transition-[grid-template-rows] duration-500", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                        <span className="overflow-hidden">
                          <span className="block pt-1.5 text-[0.98rem] font-light text-ink-2">{n.line}</span>
                          <Link href={`/services#${n.key}`} tabIndex={on ? 0 : -1} className="mt-2 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-ink">
                            How we do it <ArrowRight className="size-4" />
                          </Link>
                        </span>
                      </span>
                    </span>
                  </div>
                  {on && <Showpiece n={n} className="mt-2 lg:hidden" />}
                </li>
              );
            })}
          </ul>
          <div className="relative isolate hidden lg:col-span-5 lg:block">
            <Showpiece key={cur.key} n={cur} />
          </div>
        </div>
      </div>
    </section>
  );
}

