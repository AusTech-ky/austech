"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Braces, Globe, LayoutDashboard, Plug, Workflow } from "lucide-react";
import type { Service, ServiceKey } from "@/content/types";
import { cn } from "@/lib/cn";

const icons = { globe: Globe, layout: LayoutDashboard, code: Braces, workflow: Workflow, plug: Plug } as const;

/**
 * A real screen from our own work for each service. The wide screen is shown
 * zoomed in on one part (so it can be read), with the phone version beside it.
 */
const shots: Record<
  ServiceKey,
  { from: string; tint: string; dot: string; screen: string; focus: string; phone?: string }
> = {
  "business-apps": {
    from: "Fuel Up",
    tint: "bg-[#fbf1dc]",
    dot: "bg-fuel",
    screen: "/work/fuel-up/operator-desktop.jpg",
    focus: "18% 0%",
    phone: "/work/fuel-up/customer-mobile.jpg",
  },
  "bespoke-software": {
    from: "Furniture store",
    tint: "bg-[#f1ece4]",
    dot: "bg-[#b9a27c]",
    screen: "/work/furniture-inventory/ipad-product.jpg",
    focus: "0% 0%",
    phone: "/work/furniture-inventory/phone-product.jpg",
  },
  websites: {
    from: "Charter website",
    tint: "bg-[#e1f0ed]",
    dot: "bg-sea",
    screen: "/work/19-north/desktop.jpg",
    focus: "30% 20%",
    phone: "/work/19-north/home-mobile.jpg",
  },
  automation: {
    from: "Roster",
    tint: "bg-[#fbe9e3]",
    dot: "bg-people",
    screen: "/work/roster/pay-run-desktop.jpg",
    focus: "20% 0%",
    phone: "/work/roster/portal-mobile.jpg",
  },
  integrations: {
    from: "Fuel Up",
    tint: "bg-[#e6edfb]",
    dot: "bg-swift",
    screen: "/work/fuel-up/invoices-desktop.jpg",
    focus: "22% 0%",
  },
};

export function ServiceShowcase({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* The list of services. Hover or tap one to see its example. */}
      <ul className="space-y-2 lg:col-span-5">
        {services.map((s, i) => {
          const Icon = icons[s.icon as keyof typeof icons] ?? LayoutDashboard;
          const on = i === active;
          const shot = shots[s.key];
          return (
            <li key={s.key}>
              <div
                className={cn(
                  "rounded-[1.25rem] transition-colors duration-300",
                  on ? shot.tint : "hover:bg-canvas",
                )}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left"
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300",
                      on ? "bg-white text-ink" : "bg-canvas text-ink-2",
                    )}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className={cn("font-[family-name:var(--font-display)] text-[1.2rem] font-semibold tracking-[-0.02em]", on ? "text-ink" : "text-ink-2")}>
                    {s.title}
                  </span>
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pl-[4.75rem]">
                      <p className="text-[0.95rem] font-light leading-relaxed text-ink-2">{s.short}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {s.deliverables.slice(0, 3).map((d) => (
                          <li key={d} className="rounded-full bg-white/80 px-2.5 py-1 text-[0.75rem] text-ink-2">
                            {d}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/services#${s.key}`}
                        tabIndex={on ? 0 : -1}
                        className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-ink hover:gap-2.5 transition-all"
                      >
                        How we do it <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              {/* On phones the picture sits under the open service. */}
              {on && (
                <div className="mt-3 lg:hidden">
                  <Picture serviceKey={s.key} />
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* The picture, beside the list on desktop */}
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-28">
          <Picture key={current.key} serviceKey={current.key} />
        </div>
      </div>
    </div>
  );
}

function Picture({ serviceKey }: { serviceKey: ServiceKey }) {
  const shot = shots[serviceKey];
  return (
    <div className={cn("showcase-in relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8", shot.tint)}>
      <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[0.78rem] font-medium text-ink-2">
        <span className={cn("size-1.5 rounded-full", shot.dot)} />
        {shot.from}
      </span>
      <div className="relative mt-5 h-[300px] sm:h-[400px]">
        {/* Wide screen, zoomed in so it can be read */}
        <div className={cn("absolute inset-y-0 left-0 overflow-hidden rounded-2xl bg-white shadow-lift", shot.phone ? "right-[22%]" : "right-0")}>
          <Image
            src={shot.screen}
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 90vw"
            className="object-cover"
            style={{ objectPosition: shot.focus, transform: "scale(1.35)", transformOrigin: shot.focus }}
          />
        </div>
        {/* Phone */}
        {shot.phone && (
          <div className="absolute bottom-[-12%] right-0 w-[36%] max-w-[190px] overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-ink shadow-lift">
            <Image src={shot.phone} alt="" width={400} height={820} sizes="190px" className="h-auto w-full rounded-[1.2rem]" />
          </div>
        )}
      </div>
    </div>
  );
}
