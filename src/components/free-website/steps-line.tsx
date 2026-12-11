"use client";

import { useEffect, useRef } from "react";

/**
 * The line that joins the steps, filling from navy to sky as the steps
 * scroll through the screen. Vertical on phones, horizontal from lg up.
 */
const freeWebsite = ["#0f766e", "#f2613f", "#e0961f", "#1e3a8a"];

export function StepsLine({ colors = freeWebsite }: { colors?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const list = el?.parentElement;
    if (!el || !list) return;
    const update = () => {
      const r = list.getBoundingClientRect();
      const h = window.innerHeight;
      // 0 when the list's top reaches 85% down the screen, 1 when its bottom reaches 55%.
      const p = (h * 0.85 - r.top) / (r.height + h * 0.3);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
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
    <div ref={ref} aria-hidden className="contents" style={{ "--p": 0 } as React.CSSProperties}>
      <span className="absolute bottom-6 left-5 top-6 w-px bg-line sm:hidden" />
      <span className="absolute left-5 top-6 w-[3px] -translate-x-px rounded-full sm:hidden" style={{ height: "calc((100% - 3rem) * var(--p))", background: `linear-gradient(180deg,${colors.join(",")})` }} />
      <span className="absolute left-6 right-6 top-6 hidden h-px bg-line lg:block" />
      <span className="absolute left-6 top-6 hidden h-[3px] -translate-y-px rounded-full lg:block" style={{ width: "calc((100% - 3rem) * var(--p))", background: `linear-gradient(90deg,${colors.join(",")})` }} />
    </div>
  );
}
