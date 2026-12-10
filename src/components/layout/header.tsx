"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

/** Caribbean accents for the numbered mobile menu: sea, coral, sun, navy. */
const MENU_TONES = ["#0f766e", "#f2613f", "#e0961f", "#1e3a8a"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // A pill that glides under the hovered desktop link.
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Home, contact and the free website offer open on a dark band; until the page scrolls, the header sits on it.
  const onDark = (pathname === "/" || pathname === "/contact" || pathname === "/free-website") && !scrolled && !open;

  // On the free website offer, the main button leads to its application form instead of the contact page.
  const offer = pathname === "/free-website" || pathname.startsWith("/free-website/");
  const cta = offer ? { href: "/free-website#apply", label: "Apply now" } : { href: "/contact", label: "Discuss your project" };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        // Solid when the menu is open (a translucent bar turns grey over the dark home hero).
        open
          ? "bg-paper shadow-[0_1px_0_var(--color-line)]"
          : scrolled
            ? "bg-paper/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <Logo
          reversed={onDark}
          onClick={(e) => {
            // Already home: a link to the same page does nothing, so close the menu and go back to the top.
            setOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        />

        <nav ref={navRef} aria-label="Main" className="relative hidden items-center gap-1 md:flex" onMouseLeave={() => setPill(null)}>
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-1/2 h-9 -translate-y-1/2 rounded-full transition-[left,width,opacity] duration-300 ease-[var(--ease-out-soft)]",
              onDark ? "bg-white/12" : "bg-[#0f766e]/10",
              pill ? "opacity-100" : "opacity-0",
            )}
            style={pill ?? undefined}
          />
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onMouseEnter={(e) => setPill({ left: e.currentTarget.offsetLeft, width: e.currentTarget.offsetWidth })}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-[0.9rem] transition-colors",
                onDark
                  ? isActive(item.href)
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                  : isActive(item.href)
                    ? "text-ink"
                    : "text-muted hover:text-ink",
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className={cn("absolute inset-x-3.5 -bottom-px h-px", onDark ? "bg-white" : "bg-ink")} aria-hidden />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={cta.href} size="md" arrow className={cn(onDark && "bg-white! text-navy! hover:bg-white/90!")}>
            {cta.label}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 grid size-10 place-items-center rounded-full md:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-[1.5px] w-5 transition-transform duration-300",
                onDark ? "bg-white" : "bg-ink",
                open && "translate-y-[5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-[1.5px] w-5 transition-transform duration-300",
                onDark ? "bg-white" : "bg-ink",
                open && "-translate-y-[5.5px] -rotate-45",
              )}
            />
          </span>
        </button>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="menu-reveal h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper md:hidden"
      >
        <Container className="flex h-full flex-col pb-10 pt-6">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ label: "Home", href: "/" }, ...site.nav, { label: "Contact", href: "/contact" }].map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className="menu-item group flex items-center gap-4 border-b border-line py-4 text-[1.6rem] font-medium tracking-[-0.03em] text-ink"
                style={{ animationDelay: `${120 + i * 55}ms` }}
              >
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-xl text-[0.8rem] font-semibold text-white"
                  style={{ background: MENU_TONES[i % MENU_TONES.length] }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{item.label}</span>
                {(item.href === "/" ? pathname === "/" : isActive(item.href)) ? (
                  <span className="size-2 rounded-full bg-[#f2613f]" aria-hidden />
                ) : (
                  <ArrowUpRight className="size-5 text-faint transition-transform group-active:translate-x-1" aria-hidden />
                )}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-10">
            <Button href={cta.href} size="lg" arrow className="w-full" onClick={() => setOpen(false)}>
              {cta.label}
            </Button>
            <p className="mt-4 text-center text-sm text-muted">
              {site.email} · {site.phone.display}
            </p>
          </div>
        </Container>
      </div>
    </header>
  );
}
