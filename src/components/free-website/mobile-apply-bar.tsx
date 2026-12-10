"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * A slim "Apply now" bar pinned to the bottom of the screen on phones.
 * It appears once the hero has scrolled away and hides again over the form.
 */
export function MobileApplyBar({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("offer-hero");
    const apply = document.getElementById("apply");
    if (!hero || !apply) return;
    const seen = { hero: true, apply: false };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.target === hero ? "hero" : "apply"] = e.isIntersecting;
      setShow(!seen.hero && !seen.apply);
    });
    io.observe(hero);
    io.observe(apply);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-5 py-3 backdrop-blur-xl transition-transform duration-300 md:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!show}
    >
      <a
        href="#apply"
        tabIndex={show ? 0 : -1}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-navy text-[0.95rem] font-medium text-white"
      >
        {label} <ArrowRight className="size-4" />
      </a>
    </div>
  );
}
