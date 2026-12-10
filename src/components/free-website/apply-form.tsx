"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { applicationOptions } from "@/content/free-website";
import {
  submitApplication,
  type ApplicationField,
  type ApplicationState,
} from "@/app/free-website/actions";
import { Turnstile } from "@/components/contact/turnstile";
import { cn } from "@/lib/cn";

const initial: ApplicationState = { status: "idle" };

const inputClass =
  "block w-full rounded-xl bg-canvas px-3.5 text-[0.9rem] text-ink placeholder:text-faint ring-1 ring-line-strong transition-shadow duration-200 hover:ring-ink/25 focus:outline-none focus:ring-2 focus:ring-accent aria-[invalid=true]:ring-negative/60";

const pillClass = cn(
  "cursor-pointer select-none rounded-full bg-canvas px-3 py-1.5 text-[0.8rem] text-ink-2 ring-1 ring-line-strong transition-all duration-200",
  "hover:ring-ink/30 has-[:checked]:bg-navy has-[:checked]:text-white has-[:checked]:ring-navy",
  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent",
);

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 text-[0.8rem] text-negative">
      {children}
    </p>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[0.8rem] font-medium text-ink">
        {label}
        {optional && <span className="text-[0.75rem] font-normal text-faint">Optional</span>}
      </label>
      {children}
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}

/** A single-choice group drawn as pills. */
function Choice({
  name,
  legend,
  options,
  defaultValue,
  error,
  onChange,
}: {
  name: string;
  legend: string;
  options: readonly { value: string; label: string }[];
  defaultValue?: string;
  error?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-[0.8rem] font-medium text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label key={o.value} className={pillClass}>
            <input
              type="radio"
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              onChange={() => onChange?.(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
      <FieldError id={name}>{error}</FieldError>
    </fieldset>
  );
}

export function ApplyForm({ turnstileSiteKey }: { turnstileSiteKey?: string }) {
  const [state, action, pending] = useActionState(submitApplication, initial);
  const successRef = useRef<HTMLDivElement>(null);
  const v = state.values ?? {};
  const [currentSite, setCurrentSite] = useState(v.currentSite ?? "");

  useEffect(() => {
    if (state.status !== "success") return;
    successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    successRef.current?.focus({ preventScroll: true });
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start rounded-[1.5rem] bg-white p-8 outline-none ring-1 ring-line sm:p-10"
      >
        <span className="grid size-12 place-items-center rounded-full bg-[#e7f5ee]">
          <Check className="size-5 text-positive" strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 text-h3 font-semibold text-ink">Thanks, your application is in.</h3>
        <p className="mt-3 max-w-md text-[0.97rem] leading-relaxed text-muted">
          We&apos;ll be in touch soon to talk about your business and your new site. We&apos;ve sent a copy of your
          application to your email.
        </p>
      </div>
    );
  }

  const e = state.errors ?? {};
  const invalid = (k: ApplicationField) => (e[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});

  return (
    <form
      key={JSON.stringify(state.values ?? {})}
      action={action}
      noValidate
      className="space-y-5 rounded-[1.5rem] bg-white p-5 shadow-soft ring-1 ring-line sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name" error={e.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} className={cn(inputClass, "h-10")} {...invalid("name")} />
        </Field>
        <Field id="business" label="Business name" error={e.business}>
          <input id="business" name="business" autoComplete="organization" defaultValue={v.business} className={cn(inputClass, "h-10")} {...invalid("business")} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="email" label="Email" error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={cn(inputClass, "h-10")} {...invalid("email")} />
        </Field>
        <Field id="phone" label="Phone" error={e.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (345) …"
            defaultValue={v.phone}
            className={cn(inputClass, "h-10")}
            {...invalid("phone")}
          />
        </Field>
      </div>

      <Field id="industry" label="What does your business do?" error={e.industry}>
        <input
          id="industry"
          name="industry"
          placeholder="For example: restaurant, salon, landscaping, boat tours"
          defaultValue={v.industry}
          className={cn(inputClass, "h-10")}
          {...invalid("industry")}
        />
      </Field>

      <Choice
        name="island"
        legend="Where are you based?"
        options={applicationOptions.islands.map((i) => ({ value: i, label: i }))}
        defaultValue={v.island}
        error={e.island}
      />

      <Choice
        name="currentSite"
        legend="Do you have a website today?"
        options={applicationOptions.hasWebsite}
        defaultValue={v.currentSite}
        error={e.currentSite}
        onChange={setCurrentSite}
      />
      {(currentSite === "outdated" || currentSite === "social-only") && (
        <Field id="currentUrl" label={currentSite === "outdated" ? "Your current website" : "Your Facebook or Instagram page"} optional>
          <input id="currentUrl" name="currentUrl" defaultValue={v.currentUrl} className={cn(inputClass, "h-10")} />
        </Field>
      )}

      <Choice
        name="siteType"
        legend="What kind of site do you need?"
        options={applicationOptions.siteType}
        defaultValue={v.siteType}
        error={e.siteType}
      />

      <Field id="message" label="Anything else we should know?" optional error={e.message}>
        <textarea
          id="message"
          name="message"
          rows={3}
          defaultValue={v.message}
          placeholder="What should customers be able to do on your site? Anything you've seen on other sites that you like?"
          className={cn(inputClass, "resize-y py-2.5 leading-relaxed")}
          {...invalid("message")}
        />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[0.85rem] leading-relaxed text-ink-2">
          <input
            type="checkbox"
            name="terms"
            value="yes"
            defaultChecked={v.terms === "yes"}
            className="mt-1 size-4 shrink-0 accent-navy"
            {...invalid("terms")}
          />
          <span>
            I&apos;ve read and accept the{" "}
            <Link href="/free-website/terms" target="_blank" className="font-medium text-navy underline underline-offset-2">
              offer terms and conditions
            </Link>
            .
          </span>
        </label>
        <FieldError id="terms">{e.terms}</FieldError>
      </div>

      <Turnstile siteKey={turnstileSiteKey} />

      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8rem] text-muted" aria-live="polite">
          {state.status === "error" && <span className="text-negative">{state.message}</span>}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-[0.9rem] font-medium text-white transition-all duration-300 hover:bg-navy-deep active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Apply for a free website
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
