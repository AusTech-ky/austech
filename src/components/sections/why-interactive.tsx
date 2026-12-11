"use client";

import { useState } from "react";
import { Container, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { reasons } from "./why-us";

/** F: one big sentence. Each reason is a coloured phrase in it; hover or tap one to read its line below. No cards. */
export function WhyInteractive() {
  const [on, setOn] = useState(0);
  const joins = ["We're ", ", with ", ". You’re ", ", and we're "];
  const cur = reasons[on];
  return (
    <Section>
      <Container>
        <Reveal>
          <h2 className="text-h2 font-semibold text-ink">
            Why businesses <span className="accent-serif">hire us</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-8 max-w-4xl font-[family-name:var(--font-display)] text-[1.6rem] font-medium leading-[1.5] tracking-[-0.02em] text-ink-2 sm:text-[2.1rem]">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              const open = on === i;
              return (
                <span key={r.title}>
                  {joins[i]}
                  <button
                    type="button"
                    aria-pressed={open}
                    onMouseEnter={() => setOn(i)}
                    onClick={() => setOn(i)}
                    style={{ background: open ? `linear-gradient(140deg, ${r.color}cc, ${r.color})` : `linear-gradient(150deg, ${r.soft})`, color: open ? "white" : r.color }}
                    className="inline-flex items-center gap-2 rounded-full px-3 align-baseline font-semibold leading-[1.35] transition-[background,color] duration-300"
                  >
                    <Icon className="size-[0.8em]" strokeWidth={2} />
                    {r.title.toLowerCase()}
                  </button>
                </span>
              );
            })}
            .
          </p>
        </Reveal>
        <p key={cur.title} className={cn("showcase-in mt-6 flex items-center gap-3 text-lead text-ink-2")}>
          <span className="size-2.5 shrink-0 rounded-full" style={{ background: cur.color }} />
          {cur.line}
        </p>
      </Container>
    </Section>
  );
}
