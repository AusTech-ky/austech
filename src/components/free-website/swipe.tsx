"use client";

import { Children, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Cards that swipe sideways on phones (with dots that follow along) and sit
 * in a grid from the sm breakpoint up. `gridClassName` sets the larger layout.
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      setActive(Math.round(el.scrollLeft / (card.offsetWidth + 12)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = ref.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        className={cn(
          "-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden",
          "[&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto",
          gridClassName,
        )}
      >
        {children}
      </div>
      <div className="mt-4 flex justify-center gap-1.5 sm:hidden">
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
    </div>
  );
}
