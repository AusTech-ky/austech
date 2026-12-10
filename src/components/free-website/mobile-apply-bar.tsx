"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * A slim "Apply now" bar pinned to the bottom of the screen on phones.
 * It appears once the hero has scrolled away and hides from the form down.
 */
export function MobileApplyBar({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("offer-hero");
    const apply = document.getElementById("apply");
    if (!hero || !apply) return;
    // Shown between the hero and the form only: not over the form, the FAQ or the footer.
    const update = () => {
      const h = window.innerHeight;
      setShow(hero.getBoundingClientRect().bottom < 0 && apply.getBoundingClientRect().top > h);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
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
