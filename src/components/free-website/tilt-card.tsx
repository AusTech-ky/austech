"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * A link card that tilts toward the mouse and carries a soft light under the
 * cursor. Sets `--x` and `--y` (px) for the light; tilt is skipped for touch
 * and reduced motion.
 */
export function TiltCard({
  href,
  className,
  style,
  light = "rgb(255 255 255 / 0.6)",
  children,
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  light?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rx = ((y / r.height) * 2 - 1) * -4;
    const ry = ((x / r.width) * 2 - 1) * 5;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <a
      ref={ref}
      href={href}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden transition-transform duration-300 ease-out will-change-transform",
        className,
      )}
      style={style}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), ${light}, transparent 70%)` }}
      />
      {children}
    </a>
  );
}
