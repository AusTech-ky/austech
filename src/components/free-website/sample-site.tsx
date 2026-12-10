import { Check, Menu, Phone, PhoneOff, Search, ShoppingBag } from "lucide-react";
import { PhoneFrame } from "@/components/mockups/frames";
import { StatusBar } from "@/components/mockups/primitives";
import { cn } from "@/lib/cn";

const INK = "#1d2a2e";
const TEAL = "#1f4e5a";
const CLAY = "#c4704f";
const SAND = "#f4ede3";
const SERIF = "Georgia, 'Times New Roman', serif";

function Credit() {
  return (
    <p className="mt-auto flex shrink-0 items-center justify-center gap-1 pb-7 text-[11px] text-[#8a8278]">
      Designed by Austech
      <svg width="12" height="12" viewBox="1 1 22 22" fill="none" stroke="#1E3A8A" strokeWidth="2.2" aria-hidden>
        <path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
      </svg>
    </p>
  );
}

/** A drawn living-room "photo": wall, window light, sofa, lamp and plant. */
function RoomScene() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(180deg,#e8d5bf_0%,#dcc1a2_68%,#b98f6b_68%,#a77d5b_100%)]">
      <div className="absolute left-[18px] top-[34px] h-[120px] w-[96px] rounded-t-full bg-[linear-gradient(180deg,#fff6e6,#f3dcbd)] opacity-90" />
      <div className="absolute right-[34px] top-[62px] h-[96px] w-[2px] bg-[#6b4f3a]" />
      <div className="absolute right-[18px] top-[46px] h-[22px] w-[34px] rounded-t-[16px] bg-[#f6e7c8] shadow-[0_10px_30px_10px_rgb(255_236_190/0.6)]" />
      <div className="absolute bottom-[54px] left-[44px] h-[64px] w-[210px] rounded-[18px] bg-[#1f4e5a]" />
      <div className="absolute bottom-[84px] left-[56px] h-[46px] w-[88px] rounded-[14px] bg-[#2b6372]" />
      <div className="absolute bottom-[84px] left-[150px] h-[46px] w-[88px] rounded-[14px] bg-[#2b6372]" />
      <div className="absolute bottom-[96px] left-[70px] h-[30px] w-[30px] rotate-12 rounded-[8px] bg-[#c4704f]" />
      <div className="absolute bottom-[44px] left-[52px] h-[12px] w-[6px] bg-[#3b2a20]" />
      <div className="absolute bottom-[44px] left-[238px] h-[12px] w-[6px] bg-[#3b2a20]" />
      <div className="absolute bottom-[40px] right-[30px] h-[46px] w-[34px] rounded-b-[10px] bg-[#c4704f]" />
      <div className="absolute bottom-[84px] right-[20px] h-[70px] w-[56px] rounded-full bg-[radial-gradient(circle_at_40%_40%,#6f9a6a,#3f6b45)]" />
    </div>
  );
}

/**
 * The finished example site: a home-store layout (announcement bar, centred
 * logo, full-width photo slider, showroom band, collection tiles) for a
 * made-up shop.
 */
export function SiteScreen() {
  return (
    <div className="flex h-full flex-col font-sans" style={{ background: "#fff", color: INK }}>
      <StatusBar />
      <div className="shrink-0 py-[7px] text-center text-[10.5px] font-medium uppercase tracking-[0.14em] text-white" style={{ background: TEAL }}>
        Free island-wide delivery over CI$200
      </div>
      <div className="flex h-[54px] shrink-0 items-center justify-between border-b px-4" style={{ borderColor: "#eee7dc" }}>
        <Menu className="size-5" />
        <span className="text-center leading-none">
          <span className="block text-[19px] font-semibold tracking-[0.32em]">SEAGROVE</span>
          <span className="mt-0.5 block text-[8.5px] font-medium tracking-[0.5em]" style={{ color: CLAY }}>
            HOME &amp; LIVING
          </span>
        </span>
        <span className="flex items-center gap-3">
          <Search className="size-[18px]" />
          <span className="relative">
            <ShoppingBag className="size-[18px]" />
            <span className="absolute -right-1.5 -top-1.5 grid size-[13px] place-items-center rounded-full text-[8px] font-bold text-white" style={{ background: CLAY }}>
              2
            </span>
          </span>
        </span>
      </div>
      <div className="relative h-[290px] shrink-0 overflow-hidden">
        <RoomScene />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(20_30_34/0.55))]" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-8 text-center text-white">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.3em] text-white/85">New season</p>
          <p className="mt-1.5 text-[27px] italic leading-[1.1]" style={{ fontFamily: SERIF }}>
            The Island Living Collection
          </p>
          <span className="mt-4 inline-block border border-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]">Shop now</span>
        </div>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          <span className="h-[3px] w-5 rounded-full bg-white" />
          <span className="h-[3px] w-2 rounded-full bg-white/50" />
          <span className="h-[3px] w-2 rounded-full bg-white/50" />
        </div>
      </div>
      <div className="shrink-0 py-4 text-center" style={{ background: SAND }}>
        <p className="text-[12px] font-semibold uppercase tracking-[0.28em]">Visit our showroom</p>
        <p className="mt-1 text-[11.5px]" style={{ color: "#6b6258" }}>
          Camana Bay · Open daily 10am – 6pm
        </p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-2.5 px-3.5 pt-3.5">
        <div className="relative h-[118px] overflow-hidden rounded-[6px] bg-[linear-gradient(160deg,#efe3d3,#e2cdb4)]">
          <span className="absolute bottom-[16px] left-1/2 h-[54px] w-[34px] -translate-x-1/2 rounded-b-[8px] rounded-t-[18px]" style={{ background: CLAY }} />
          <span className="absolute inset-x-0 top-3 text-center text-[10.5px] font-semibold uppercase tracking-[0.2em]">New arrivals</span>
        </div>
        <div className="relative h-[118px] overflow-hidden rounded-[6px] bg-[linear-gradient(160deg,#dbe8e4,#bfd5cf)]">
          <span className="absolute bottom-[16px] left-1/2 h-[30px] w-[70px] -translate-x-1/2 rounded-[10px]" style={{ background: TEAL }} />
          <span className="absolute inset-x-0 top-3 text-center text-[10.5px] font-semibold uppercase tracking-[0.2em]">Outdoor</span>
        </div>
      </div>
      <Credit />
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
        {field("Business name", "Seagrove Home & Living")}
        {field("What does your business do?", "Furniture and home décor")}
        <div>
          <p className="text-[11px] font-medium text-[#0b1220]">What kind of site do you need?</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#1e3a8a] px-3 py-1.5 text-[11px] text-white">Online shop</span>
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
      <div className="h-[26px] shrink-0" style={{ background: TEAL }} />
      <div className="flex h-[54px] shrink-0 items-center justify-center border-b border-[#eee7dc]">
        <span className="text-[19px] font-semibold tracking-[0.32em] text-[#1d2a2e]">SEAGROVE</span>
      </div>
      <div className="relative h-[290px] shrink-0 overflow-hidden bg-[repeating-linear-gradient(135deg,#f3eee7_0_12px,#ece5db_12px_24px)]">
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
