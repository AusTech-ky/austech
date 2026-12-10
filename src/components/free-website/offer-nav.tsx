"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CircleHelp, LayoutGrid, ListOrdered, Tag } from "lucide-react";
import { cn } from "@/lib/cn";

const links = [
  { id: "what", label: "Features", Icon: LayoutGrid },
  { id: "pricing", label: "Pricing", Icon: Tag },
  { id: "how", label: "Steps", Icon: ListOrdered },
  { id: "faq", label: "FAQ", Icon: CircleHelp },
];

/**
 * Bottom navigation on phones: jump between sections, with a big Apply
 * button that leads to the form. Appears once the hero has scrolled away,
 * steps aside while the form is on screen, and hides over the footer.
 */
export function OfferNav() {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const hero = document.getElementById("offer-hero");
    const apply = document.getElementById("apply");
    const footer = document.querySelector("footer");
    const update = () => {
      const h = window.innerHeight;
      const a = apply?.getBoundingClientRect();
      const inForm = !!a && a.top < h * 0.6 && a.bottom > h * 0.4;
      const atFooter = !!footer && footer.getBoundingClientRect().top < h;
      setShow(!!hero && hero.getBoundingClientRect().bottom < 0 && !inForm && !atFooter);
      // The section whose top has most recently passed the middle of the screen.
      let now: string | null = null;
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < h * 0.5) now = id;
      }
      setCurrent(now);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const idx = links.findIndex((l) => l.id === current);

  return (
    <nav
      aria-label="Free website sections"
      aria-hidden={!show}
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 flex items-center gap-1 rounded-[1.4rem] bg-[#0b1220]/95 p-1.5 shadow-[0_12px_40px_-8px_rgb(11_18_32/0.5)] ring-1 ring-white/10 backdrop-blur-xl transition-all duration-500 ease-[var(--ease-out-soft)] md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[130%] opacity-0",
      )}
    >
      <div className="relative flex flex-1">
        {/* A pill that glides to the current section. */}
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-0 w-1/4 rounded-2xl bg-white/10 transition-[left,opacity] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]",
            idx < 0 && "opacity-0",
          )}
          style={{ left: `${Math.max(idx, 0) * 25}%` }}
        />
        {links.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            tabIndex={show ? 0 : -1}
            className={cn(
              "relative flex flex-1 flex-col items-center gap-0.5 py-1.5 text-[0.62rem] font-medium transition-colors duration-300",
              current === id ? "text-[#2dd4bf]" : "text-white/60",
            )}
          >
            <Icon
              className={cn("size-[18px] transition-transform duration-500 ease-[cubic-bezier(0.34,1.6,0.64,1)]", current === id && "-translate-y-0.5 scale-115")}
              strokeWidth={1.9}
            />
            {label}
          </a>
        ))}
      </div>
      <a
        href="#apply"
        tabIndex={show ? 0 : -1}
        className="ml-0.5 flex h-[46px] items-center gap-1.5 rounded-2xl bg-[#ffb547] px-4 transition-transform active:scale-95 text-[0.9rem] font-semibold text-[#0b1220]"
      >
        Apply <ArrowRight className="size-4" />
      </a>
    </nav>
  );
}
