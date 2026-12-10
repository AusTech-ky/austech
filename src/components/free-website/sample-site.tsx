import { Menu, Search, ShoppingBag } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/frames";
import { StatusBar } from "@/components/mockups/primitives";
import { cn } from "@/lib/cn";

const INK = "#1d2a2e";
const TEAL = "#1f4e5a";
const CLAY = "#c4704f";
const SAND = "#f4ede3";
const SERIF = "Georgia, 'Times New Roman', serif";

/** Stock photos for the made-up home store, each over a soft fallback colour. */
const PHOTO = {
  hero: "/free-website/example/hero.jpg",
  arrivals: "/free-website/example/arrivals.jpg",
  outdoor: "/free-website/example/outdoor.jpg",
  bedroom: "/free-website/example/bedroom.jpg",
  dining: "/free-website/example/dining.jpg",
};
const FALLBACK = "linear-gradient(160deg,#efe3d3,#dcc1a2)";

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
    <span className="text-center leading-none" style={{ color: INK }}>
      <span className="block font-semibold tracking-[0.32em]" style={{ fontSize: 19 * size }}>
        SEAGROVE
      </span>
      <span className="mt-0.5 block font-medium tracking-[0.5em]" style={{ fontSize: 8.5 * size, color: CLAY }}>
        HOME &amp; LIVING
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

function Bag() {
  return (
    <span className="relative">
      <ShoppingBag className="size-[18px]" />
      <span className="absolute -right-1.5 -top-1.5 grid size-[13px] place-items-center rounded-full text-[8px] font-bold text-white" style={{ background: CLAY }}>
        2
      </span>
    </span>
  );
}

function Tile({ src, label, className }: { src: string; label: string; className?: string }) {
  return (
    <Photo src={src} className={cn("rounded-[6px]", className)}>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(20_30_34/0.55))]" />
      <span className="absolute inset-x-0 bottom-3 text-center text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white">{label}</span>
    </Photo>
  );
}

/**
 * The finished example site on a phone: a home-store layout (announcement
 * bar, centred logo, photo banner, showroom band, collection tiles) for a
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
        <Logo />
        <span className="flex items-center gap-3">
          <Search className="size-[18px]" />
          <Bag />
        </span>
      </div>
      <Photo src={PHOTO.hero} className="h-[290px] shrink-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(20_30_34/0.6))]" />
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
      </Photo>
      <div className="shrink-0 py-4 text-center" style={{ background: SAND }}>
        <p className="text-[12px] font-semibold uppercase tracking-[0.28em]">Visit our showroom</p>
        <p className="mt-1 text-[11.5px]" style={{ color: "#6b6258" }}>
          Camana Bay · Open daily 10am – 6pm
        </p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-2.5 px-3.5 pt-3.5">
        <Tile src={PHOTO.arrivals} label="New arrivals" className="h-[118px]" />
        <Tile src={PHOTO.outdoor} label="Outdoor" className="h-[118px]" />
      </div>
      <Credit className="mt-auto pb-7" />
    </div>
  );
}

/** The same store on a desktop browser (renders at 1200×740). */
export function DesktopSiteScreen() {
  const nav = ["Living", "Bedroom", "Dining", "Outdoor", "Décor", "Sale"];
  const tiles = [
    { label: "New arrivals", src: PHOTO.arrivals },
    { label: "Bedroom", src: PHOTO.bedroom },
    { label: "Dining", src: PHOTO.dining },
    { label: "Outdoor", src: PHOTO.outdoor },
  ];
  return (
    <div className="flex h-full flex-col font-sans" style={{ background: "#fff", color: INK }}>
      <div className="shrink-0 py-2 text-center text-[11.5px] font-medium uppercase tracking-[0.16em] text-white" style={{ background: TEAL }}>
        Free island-wide delivery over CI$200
      </div>
      <div className="grid h-[74px] shrink-0 grid-cols-3 items-center px-10">
        <span className="flex items-center gap-2 text-[13px]" style={{ color: "#6b6258" }}>
          <Search className="size-[17px]" /> Search
        </span>
        <span className="justify-self-center">
          <Logo size={1.2} />
        </span>
        <span className="flex items-center gap-5 justify-self-end text-[13px]">
          <span>Account</span>
          <Bag />
        </span>
      </div>
      <nav className="flex h-[42px] shrink-0 items-center justify-center gap-9 border-y text-[12.5px] font-medium uppercase tracking-[0.16em]" style={{ borderColor: "#eee7dc" }}>
        {nav.map((x) => (
          <span key={x} style={x === "Sale" ? { color: CLAY } : undefined}>
            {x}
          </span>
        ))}
      </nav>
      <Photo src={PHOTO.hero} className="h-[360px] shrink-0">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(20_30_34/0.55),transparent_60%)]" />
        <div className="absolute left-14 top-1/2 max-w-[440px] -translate-y-1/2 text-white">
          <p className="text-[12px] font-medium uppercase tracking-[0.3em] text-white/85">New season</p>
          <p className="mt-3 text-[48px] italic leading-[1.05]" style={{ fontFamily: SERIF }}>
            The Island Living Collection
          </p>
          <p className="mt-3 text-[15px] text-white/85">Light woods, soft linens and pieces made for island homes.</p>
          <span className="mt-6 inline-block bg-white px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.22em]" style={{ color: INK }}>
            Shop the collection
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
          <span className="h-[3px] w-6 rounded-full bg-white" />
          <span className="h-[3px] w-2.5 rounded-full bg-white/50" />
          <span className="h-[3px] w-2.5 rounded-full bg-white/50" />
        </div>
      </Photo>
      <div className="grid grid-cols-4 gap-4 px-10 pt-5">
        {tiles.map((t) => (
          <Tile key={t.label} src={t.src} label={t.label} className="h-[150px]" />
        ))}
      </div>
      <Credit className="mt-auto pb-3" />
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
    <BrowserFrame address="seagrovehome.ky" label="Example of a free website on a desktop" className={className}>
      <DesktopSiteScreen />
    </BrowserFrame>
  );
}
