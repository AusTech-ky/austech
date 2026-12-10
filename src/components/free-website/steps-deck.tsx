"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/mockups/frames";
import { cn } from "@/lib/cn";
import { ApplyScreen, BuildScreen, CallScreen, SiteScreen } from "./sample-site";

const SCREENS = [ApplyScreen, CallScreen, BuildScreen, SiteScreen];

/**
 * The four steps as a slide deck that holds still while you scroll: each
 * stretch of scrolling is the next step, and the phone shows that step
 * (the application, our call, the build, the finished site).
 */
export function StepsDeck({
  steps,
  tones,
  heading,
}: {
  steps: { title: string; body: string }[];
  tones: string[];
  heading: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = track.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      const x = Math.min(Math.max(-el.getBoundingClientRect().top / span, 0), 0.9999) * steps.length;
      setCurrent(Math.floor(x));
      setFill(x - Math.floor(x));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps.length]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + ((i + 0.05) / steps.length) * span, behavior: "smooth" });
  };

  return (
    <div ref={track} style={{ height: `${steps.length * 75 + 25}svh` }}>
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            {heading}

            {/* The current step, large, changing in place. */}
            <div className="relative mt-5 h-[104px] sm:mt-8 sm:h-[110px]">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  aria-hidden={i !== current}
                  className={cn(
                    "absolute inset-0 transition-all duration-500 ease-[var(--ease-out-soft)]",
                    i === current ? "translate-y-0 opacity-100" : i < current ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0",
                  )}
                >
                  <p className="flex items-center gap-3">
                    <span className="font-mono text-[0.85rem] font-semibold" style={{ color: tones[i % tones.length] }}>
                      0{i + 1}
                    </span>
                    <span className="text-[1.6rem] font-semibold tracking-[-0.02em] text-ink sm:text-[2rem]">{s.title}</span>
                  </p>
                  <p className="mt-2 text-[1rem] text-muted sm:text-lead">{s.body}</p>
                </div>
              ))}
            </div>

            {/* Step tabs with progress bars, as on Manage. */}
            <div className="mt-2 grid grid-cols-4 gap-2 sm:mt-6" role="group" aria-label="Steps">
              {steps.map((s, i) => (
                <button key={s.title} type="button" onClick={() => goTo(i)} aria-pressed={i === current} className="group text-left">
                  <span className="block h-1 overflow-hidden rounded-full bg-line">
                    <span
                      className="block h-full rounded-full transition-[width] duration-150"
                      style={{ width: `${i < current ? 100 : i === current ? Math.max(fill * 100, 6) : 0}%`, background: tones[i % tones.length] }}
                    />
                  </span>
                  <span className={cn("mt-2 block text-[0.78rem] font-medium transition-colors sm:text-[0.85rem]", i === current ? "text-ink" : "text-faint group-hover:text-muted")}>
                    {s.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* The phone, its screen changing with the step. */}
          <div className="relative mx-auto w-[min(50vw,205px)] sm:w-[260px] lg:col-span-6 lg:w-[300px]">
            <div aria-hidden className="absolute inset-x-[-30%] top-[15%] -z-10 h-[70%] rounded-full blur-3xl transition-colors duration-700" style={{ background: `${tones[current % tones.length]}33` }} />
            <PhoneFrame label="What happens at each step">
              {SCREENS.map((S, i) => (
                <div
                  key={i}
                  aria-hidden={i !== current}
                  className={cn(
                    "absolute inset-0 transition-all duration-500 ease-[var(--ease-out-soft)]",
                    i === current ? "scale-100 opacity-100" : "scale-[0.97] opacity-0",
                  )}
                >
                  <S />
                </div>
              ))}
            </PhoneFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
