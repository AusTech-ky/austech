"use client";

import { useEffect, useRef } from "react";

/**
 * Mouse effects for the hero: a soft sea-and-coral glow that follows the
 * pointer, and a gentle 3D tilt on the example devices. It sets CSS variables
 * on the hero (`--mx`, `--my` in px, `--tx`, `--ty` from -1 to 1), so the
 * markup stays on the server. Only runs for a mouse, and not with reduced
 * motion.
 */
export function HeroPointer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const hero = glow?.parentElement;
    if (!glow || !hero) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        hero.style.setProperty("--mx", `${x}px`);
        hero.style.setProperty("--my", `${y}px`);
        hero.style.setProperty("--tx", ((x / r.width) * 2 - 1).toFixed(3));
        hero.style.setProperty("--ty", ((y / r.height) * 2 - 1).toFixed(3));
        glow.style.opacity = "1";
      });
    };
    const leave = () => {
      glow.style.opacity = "0";
      hero.style.setProperty("--tx", "0");
      hero.style.setProperty("--ty", "0");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(45 212 191 / 0.22), rgb(255 122 89 / 0.12) 45%, transparent 70%)",
      }}
    />
  );
}
