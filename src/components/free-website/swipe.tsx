"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Cards that swipe sideways below the lg breakpoint (by touch, trackpad or by
 * dragging with the mouse), with arrows and dots that follow along, and sit
 * in a grid from lg up. `gridClassName` sets the larger layout.
 */
export function Swipe({
  children,
  gridClassName,
  label,
  dark,
}: {
  children: React.ReactNode;
  gridClassName: string;
  label: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);
  const last = items.length - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      // The card whose left edge is closest to the scroller's left edge.
      const kids = Array.from(el.children) as HTMLElement[];
      const x = el.scrollLeft;
      let best = 0;
      kids.forEach((k, i) => {
        if (Math.abs(k.offsetLeft - kids[0].offsetLeft - x) < Math.abs(kids[best].offsetLeft - kids[0].offsetLeft - x)) best = i;
      });
      // At the far end, the last card counts as current even if it can't reach the left edge.
      if (x + el.clientWidth >= el.scrollWidth - 4) best = kids.length - 1;
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Drag to scroll with a mouse (touch and trackpads already scroll natively).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let moved = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || el.scrollWidth <= el.clientWidth) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.style.scrollSnapType = "none";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.style.scrollSnapType = "";
    };
    // A drag shouldn't also count as a click on the card underneath.
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
    };
  }, []);

  const go = (i: number) => {
    const el = ref.current;
    const kids = el ? (Array.from(el.children) as HTMLElement[]) : [];
    const card = kids[Math.max(0, Math.min(last, i))];
    if (el && card) el.scrollTo({ left: card.offsetLeft - kids[0].offsetLeft, behavior: "smooth" });
  };

  const arrow = (dir: -1 | 1) => {
    const disabled = dir < 0 ? active === 0 : active === last;
    const Icon = dir < 0 ? ArrowLeft : ArrowRight;
    return (
      <button
        type="button"
        aria-label={dir < 0 ? "Previous card" : "Next card"}
        disabled={disabled}
        onClick={() => go(active + dir)}
        className={cn(
          "grid size-10 place-items-center rounded-full transition-[background-color,opacity,scale] duration-200 active:scale-90 disabled:opacity-35",
          dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-white text-ink shadow-soft hover:bg-[#fdf0ea]",
        )}
      >
        <Icon className="size-4" />
      </button>
    );
  };

  return (
    <div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        className={cn(
          "-mx-5 flex cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 py-2 [scrollbar-width:none] active:cursor-grabbing sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:cursor-auto lg:overflow-visible lg:px-0 lg:py-0 [&::-webkit-scrollbar]:hidden",
          "[&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[46%] lg:[&>*]:w-auto",
          gridClassName,
        )}
      >
        {children}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4 lg:hidden">
        {arrow(-1)}
        <div className="flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show card ${i + 1} of ${items.length}`}
              onClick={() => go(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-[#f2613f]" : cn("w-1.5", dark ? "bg-white/30" : "bg-ink/20"),
              )}
            />
          ))}
        </div>
        {arrow(1)}
      </div>
    </div>
  );
}
