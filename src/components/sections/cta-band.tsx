import { Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { reasons } from "@/components/sections/why-us";
import { cn } from "@/lib/cn";

/** Icon colours that read on the dark panel. */
const glowInk = ["text-[#9cc5fb]", "text-[#7fe3d6]", "text-[#ffd27a]", "text-[#ffab8f]"];

export function CtaBand({
  title = (
    <>
      Is there a part of your business that should be <span className="accent-serif">simpler?</span>
    </>
  ),
  body = "Tell us what's slowing you down. We'll give you an honest view of what software could do about it, even if the answer is “not much”.",
  withReasons = false,
}: {
  title?: React.ReactNode;
  body?: string;
  /** Show why businesses hire us beside the ask (home page). */
  withReasons?: boolean;
}) {
  return (
    <section className="pb-14 sm:pb-20">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#0b1220] px-6 py-12 sm:rounded-[2rem] sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_90%_at_85%_0%,rgb(30_58_138/0.95),transparent_70%),radial-gradient(ellipse_50%_60%_at_0%_100%,rgb(96_165_250/0.28),transparent_70%),radial-gradient(ellipse_40%_50%_at_100%_100%,rgb(20_184_166/0.18),transparent_70%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 opacity-[0.06] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />
            <div className={cn(withReasons ? "grid items-center gap-10 lg:grid-cols-12 lg:gap-14" : "mx-auto max-w-2xl text-center")}>
              <div className={cn(withReasons && "lg:col-span-6")}>
                <h2 className="text-h2 font-semibold text-white">{title}</h2>
                <p className={cn("mt-4 max-w-xl text-lead text-white/65", !withReasons && "mx-auto")}>{body}</p>
                <div className={cn("mt-8 flex flex-col gap-5 sm:flex-row sm:items-center", !withReasons && "justify-center")}>
                  <Button href="/contact" size="lg" arrow className="bg-white! text-ink! hover:bg-white/90!">
                    Discuss your project
                  </Button>
                  <div className="flex flex-col gap-1.5 text-[0.92rem] text-white/75">
                    <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
                      <Mail className="size-4" /> {site.email}
                    </a>
                    <a href={site.phone.href} className="inline-flex items-center gap-2 hover:text-white">
                      <Phone className="size-4" /> {site.phone.display}
                    </a>
                  </div>
                </div>
              </div>
              {withReasons && (
                <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                  {reasons.map(({ icon: Icon, title, line }, i) => (
                    <li key={title} className="rounded-2xl bg-white/[0.07] p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.11]">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10">
                          <Icon className={cn("size-[18px]", glowInk[i])} strokeWidth={1.8} />
                        </span>
                        <h3 className="text-[1.05rem] font-semibold tracking-[-0.01em] text-white">{title}</h3>
                      </div>
                      <p className="mt-2.5 text-[0.92rem] font-light text-white/65">{line}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
