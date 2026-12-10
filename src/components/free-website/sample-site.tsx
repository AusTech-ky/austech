import { CalendarDays, Check, Menu, Phone, PhoneOff, Star } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/frames";
import { StatusBar } from "@/components/mockups/primitives";
import { cn } from "@/lib/cn";

const INK = "#1f2b28";
const PINE = "#1f3d36";
const CORAL = "#d9784a";
const SAND = "#f6f0e7";
const SERIF = "Georgia, 'Times New Roman', serif";

/** Stock photos for the made-up villa stay, each over a soft fallback colour. */
const PHOTO = {
  hero: "/free-website/example/hero.jpg",
  room: "/free-website/example/room.jpg",
  pool: "/free-website/example/pool.jpg",
  beach: "/free-website/example/beach.jpg",
  dining: "/free-website/example/dining.jpg",
};
const FALLBACK = "linear-gradient(160deg,#7cc7c4,#2f8f8a 55%,#e9dcc6)";

function Photo({ src, className, children }: { src: string; className?: string; children?: React.ReactNode }) {
  return (
    <div
      className={cn("relative overflow-hidden bg-cover bg-center", className)}
      style={{ backgroundImage: `url(${src}), ${FALLBACK}` }}
    >
      {children}
    </div>
  );
}

function Logo({ size = 1 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 leading-none" style={{ color: PINE }}>
      <svg width={22 * size} height={22 * size} viewBox="0 0 24 24" fill="none" stroke={CORAL} strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <path d="M12 21V11" />
        <path d="M12 11c-1.5-3-4.5-4-7.5-3 2 .5 3.5 1.6 4.3 3.4" />
        <path d="M12 11c1.5-3 4.5-4 7.5-3-2 .5-3.5 1.6-4.3 3.4" />
        <path d="M12 11c-.5-3.2.8-5.8 3.5-7-1.2 1.6-1.8 3.4-1.7 5.6" />
        <path d="M4 21h16" />
      </svg>
      <span>
        <span className="block font-semibold tracking-[0.22em]" style={{ fontSize: 15 * size, fontFamily: SERIF }}>
          PALM COVE
        </span>
        <span className="mt-0.5 block font-medium tracking-[0.42em]" style={{ fontSize: 7.5 * size, color: CORAL }}>
          VILLAS · EAST END
        </span>
      </span>
    </span>
  );
}

function Credit({ className }: { className?: string }) {
  return (
    <p className={cn("flex shrink-0 items-center justify-center gap-1 text-[11px] text-[#8a8278]", className)}>
      Designed by Austech
      <svg width="12" height="12" viewBox="1 1 22 22" fill="none" stroke="#1E3A8A" strokeWidth="2.2" aria-hidden>
        <path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
      </svg>
    </p>
  );
}

function Field({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em]" style={{ color: "#8a8278" }}>
        {label}
      </p>
      <p className="mt-1 truncate text-[13px] font-medium" style={{ color: INK }}>
        {value}
      </p>
    </div>
  );
}

/**
 * The finished example site on a phone: a booking site for a made-up villa
 * stay, with a photo hero, a date and guest picker and a featured villa.
 */
export function SiteScreen() {
  return (
    <div className="flex h-full flex-col font-sans" style={{ background: SAND, color: INK }}>
      <StatusBar />
      <div className="flex h-[56px] shrink-0 items-center justify-between bg-white px-4">
        <Logo />
        <Menu className="size-5" style={{ color: PINE }} />
      </div>
      <Photo src={PHOTO.hero} className="h-[300px] shrink-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.05)_30%,rgb(16_32_28/0.65))]" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-12 text-white">
          <p className="text-[30px] leading-[1.08]" style={{ fontFamily: SERIF }}>
            Your quiet corner of the Caribbean
          </p>
          <p className="mt-2 text-[12.5px] text-white/85">Six beachfront villas on Cayman&apos;s East End</p>
        </div>
      </Photo>
      <div className="relative z-10 mx-4 -mt-8 shrink-0 rounded-[14px] bg-white p-3.5 shadow-[0_12px_30px_rgb(16_32_28/0.18)]">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Check in" value="Fri 15 Jan" />
          <Field label="Check out" value="Mon 18 Jan" />
          <Field label="Guests" value="2 adults" />
          <Field label="Villa" value="Any" />
        </div>
        <div className="mt-3 flex h-[42px] items-center justify-center gap-2 rounded-[10px] text-[13px] font-semibold text-white" style={{ background: CORAL }}>
          <CalendarDays className="size-4" /> Check availability
        </div>
      </div>
      <div className="mx-4 mt-4 flex shrink-0 gap-3 rounded-[14px] bg-white p-2.5">
        <Photo src={PHOTO.room} className="h-[78px] w-[92px] shrink-0 rounded-[10px]" />
        <div className="min-w-0 py-0.5">
          <p className="text-[14px] font-semibold" style={{ fontFamily: SERIF }}>
            Seafront Villa
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px]" style={{ color: "#6b6258" }}>
            <Star className="size-3 fill-current" style={{ color: "#e0961f" }} /> 4.9 · Sleeps 4 · Private pool
          </p>
          <p className="mt-1.5 text-[12px]">
            <span className="font-semibold">CI$295</span> <span style={{ color: "#8a8278" }}>/ night</span>
          </p>
        </div>
      </div>
      <Credit className="mt-auto pb-7" />
    </div>
  );
}

/** The same booking site on a desktop browser (renders at 1200×740). */
export function DesktopSiteScreen() {
  const nav = ["Villas", "Dining", "Experiences", "Gallery", "Contact"];
  const villas = [
    { name: "Seafront Villa", note: "Sleeps 4 · Private pool", price: "CI$295", src: PHOTO.room },
    { name: "Garden Suite", note: "Sleeps 2 · Outdoor shower", price: "CI$210", src: PHOTO.pool },
    { name: "Beach House", note: "Sleeps 6 · Steps to the sand", price: "CI$420", src: PHOTO.beach },
  ];
  return (
    <div className="flex h-full flex-col font-sans" style={{ background: SAND, color: INK }}>
      <div className="flex h-[70px] shrink-0 items-center justify-between bg-white px-10">
        <Logo size={1.15} />
        <nav className="flex gap-8 text-[14px]" style={{ color: "#4a4540" }}>
          {nav.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </nav>
        <span className="rounded-full px-5 py-2.5 text-[13px] font-semibold text-white" style={{ background: CORAL }}>
          Book your stay
        </span>
      </div>
      <Photo src={PHOTO.hero} className="h-[390px] shrink-0">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(16_32_28/0.6),rgb(16_32_28/0.1)_65%)]" />
        <div className="absolute left-10 top-[70px] max-w-[520px] text-white">
          <p className="text-[52px] leading-[1.04]" style={{ fontFamily: SERIF }}>
            Your quiet corner of the Caribbean
          </p>
          <p className="mt-4 text-[16px] text-white/85">Six beachfront villas on Grand Cayman&apos;s East End, a short walk from the reef.</p>
        </div>
        <div className="absolute inset-x-10 bottom-7 flex items-center gap-6 rounded-[16px] bg-white px-6 py-4 shadow-[0_18px_40px_rgb(16_32_28/0.25)]">
          <Field label="Check in" value="Fri 15 Jan" className="flex-1" />
          <span className="h-9 w-px bg-[#ece5da]" />
          <Field label="Check out" value="Mon 18 Jan" className="flex-1" />
          <span className="h-9 w-px bg-[#ece5da]" />
          <Field label="Guests" value="2 adults" className="flex-1" />
          <span className="h-9 w-px bg-[#ece5da]" />
          <Field label="Villa" value="Any villa" className="flex-1" />
          <span className="flex h-[46px] items-center gap-2 rounded-[12px] px-6 text-[14px] font-semibold text-white" style={{ background: CORAL }}>
            <CalendarDays className="size-4" /> Check availability
          </span>
        </div>
      </Photo>
      <div className="flex items-end justify-between px-10 pt-7">
        <p className="text-[26px]" style={{ fontFamily: SERIF }}>
          Our villas
        </p>
        <p className="text-[13px] font-medium" style={{ color: CORAL }}>
          See all villas →
        </p>
      </div>
      <div className="grid grid-cols-3 gap-5 px-10 pt-4">
        {villas.map((v) => (
          <div key={v.name} className="overflow-hidden rounded-[14px] bg-white">
            <Photo src={v.src} className="h-[150px]" />
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-[15px] font-semibold" style={{ fontFamily: SERIF }}>
                  {v.name}
                </p>
                <p className="mt-0.5 text-[12px]" style={{ color: "#6b6258" }}>
                  {v.note}
                </p>
              </div>
              <p className="text-right text-[13px]">
                <span className="font-semibold">{v.price}</span>
                <span className="block text-[11px]" style={{ color: "#8a8278" }}>
                  per night
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
      <Credit className="mt-auto pb-3" />
    </div>
  );
}

/** Step 1: the application, filled in on a phone. */
export function ApplyScreen() {
  const field = (label: string, value: string) => (
    <div>
      <p className="text-[11px] font-medium text-[#0b1220]">{label}</p>
      <div className="mt-1 rounded-[10px] bg-[#f3f4f6] px-3 py-2.5 text-[13px] text-[#0b1220]">{value}</div>
    </div>
  );
  return (
    <div className="flex h-full flex-col bg-[#0b1220] font-sans">
      <StatusBar dark />
      <div className="px-5 pt-3 text-white">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">austech.ky</p>
        <p className="mt-1 text-[24px] font-semibold leading-tight">Claim your free website</p>
      </div>
      <div className="mx-4 mt-4 flex-1 space-y-3 rounded-t-[22px] bg-white p-4">
        {field("Business name", "Palm Cove Villas")}
        {field("What does your business do?", "Beachfront villa rentals")}
        <div>
          <p className="text-[11px] font-medium text-[#0b1220]">What kind of site do you need?</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#1e3a8a] px-3 py-1.5 text-[11px] text-white">Bookings</span>
            <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-[11px] text-[#374151]">Business website</span>
          </div>
        </div>
        <p className="flex items-center gap-2 text-[11px] text-[#374151]">
          <span className="grid size-4 place-items-center rounded bg-[#1e3a8a]">
            <Check className="size-3 text-white" strokeWidth={3} />
          </span>
          I accept the offer terms
        </p>
        <div className="flex h-11 items-center justify-center rounded-full bg-[#ffb547] text-[13px] font-semibold text-[#0b1220]">Apply for a free website</div>
        <div className="flex items-center gap-2 rounded-xl bg-[#e7f7ef] px-3 py-2.5 text-[12px] font-medium text-[#13915f]">
          <Check className="size-4" strokeWidth={3} /> Application sent. We&apos;ll call you soon.
        </div>
      </div>
    </div>
  );
}

/** Step 2: Austech calling. */
export function CallScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-[linear-gradient(180deg,#0f766e,#1e3a8a_60%,#0b1220)] font-sans text-white">
      <StatusBar dark />
      <p className="mt-16 text-[13px] text-white/70">Incoming call</p>
      <span className="relative mt-6 grid size-[96px] place-items-center rounded-full bg-white">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/30" />
        <svg width="48" height="48" viewBox="1 1 22 22" fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2" />
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="8" y="8" width="8" height="8" rx="1" />
        </svg>
      </span>
      <p className="mt-6 text-[30px] font-semibold">Austech</p>
      <p className="mt-1 text-[14px] text-white/70">Grand Cayman</p>
      <div className="mx-6 mt-10 rounded-2xl bg-white/10 px-4 py-3 text-[13px] leading-snug text-white/90 ring-1 ring-white/15">
        &ldquo;Hi! Let&apos;s talk about your new website. What do your customers need to see?&rdquo;
      </div>
      <div className="mt-auto mb-20 flex w-full justify-around px-12">
        <span className="grid size-[64px] place-items-center rounded-full bg-[#ef4444]">
          <PhoneOff className="size-6" />
        </span>
        <span className="grid size-[64px] animate-bounce place-items-center rounded-full bg-[#22c55e]">
          <Phone className="size-6" />
        </span>
      </div>
    </div>
  );
}

/** Step 3: the store taking shape, as shimmering blocks with a progress chip. */
export function BuildScreen() {
  const block = (cls: string) => <div className={cn("animate-pulse rounded-[8px] bg-[#e7e2da]", cls)} />;
  return (
    <div className="flex h-full flex-col bg-white font-sans">
      <StatusBar />
      <div className="flex h-[56px] shrink-0 items-center px-4">
        <Logo />
      </div>
      <div className="relative h-[300px] shrink-0 overflow-hidden bg-[repeating-linear-gradient(135deg,#f3eee7_0_12px,#ece5db_12px_24px)]">
        <div className="absolute inset-x-8 bottom-8 space-y-2.5">
          {block("mx-auto h-3 w-24")}
          {block("mx-auto h-6 w-56")}
          {block("mx-auto h-8 w-28")}
        </div>
      </div>
      <div className="space-y-2 px-4 py-4">
        {block("mx-auto h-3 w-40")}
        {block("mx-auto h-3 w-52")}
      </div>
      <div className="grid grid-cols-2 gap-2.5 px-3.5">
        {block("h-[110px]")}
        {block("h-[110px]")}
      </div>
      <div className="mx-auto mt-auto mb-10 flex items-center gap-2 rounded-full bg-[#0b1220] px-4 py-2 text-[12px] font-medium text-white shadow-lg">
        <span className="size-2 animate-pulse rounded-full bg-[#ffb547]" /> Building your site… 72%
      </div>
    </div>
  );
}

/** The finished example site on a phone. */
export function SampleSite({ className }: { className?: string }) {
  return (
    <PhoneFrame label="Example of a free website on a phone" className={className}>
      <SiteScreen />
    </PhoneFrame>
  );
}

/** The example booking site on a desktop browser. */
export function SampleDesktop({ className }: { className?: string }) {
  return (
    <BrowserFrame address="palmcovevillas.ky" label="Example of a free website on a desktop" className={className}>
      <DesktopSiteScreen />
    </BrowserFrame>
  );
}
