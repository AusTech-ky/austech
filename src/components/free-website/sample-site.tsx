import { Clock, MapPin, Menu, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { PhoneFrame } from "@/components/mockups/frames";
import { StatusBar } from "@/components/mockups/primitives";

const TEAL = "#0f7c86";
const INK = "#24170d";
const SAND = "#fbf6ee";

/**
 * An example of what a free one-page site looks like, for a made-up
 * café. Drawn in a 390×800 phone screen, scaled to fit.
 */
export function SampleSite({ className }: { className?: string }) {
  return (
    <PhoneFrame label="Example of a free one-page website on a phone" className={className}>
      <div className="flex h-full flex-col font-sans" style={{ background: SAND, color: INK }}>
        <StatusBar />

        {/* Site header */}
        <div className="flex h-[48px] shrink-0 items-center justify-between px-5">
          <span className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full text-[13px] font-bold text-white" style={{ background: TEAL }}>
              S
            </span>
            <span className="text-[16px] font-bold tracking-[-0.01em]">Sea Grape Café</span>
          </span>
          <Menu className="size-5" />
        </div>

        {/* Hero "photo": sunset over the sea, drawn with gradients */}
        <div className="mx-4 h-[208px] shrink-0 overflow-hidden rounded-[22px] relative">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffcf8f_0%,#ff9d6b_52%,#ff9d6b_53%,#3fb6c1_54%,#147f8c_100%)]" />
          <div className="absolute left-[62%] top-[54px] size-[56px] rounded-full bg-[#fff3cf] shadow-[0_0_50px_18px_rgb(255_243_207/0.55)]" />
          <div className="absolute inset-x-0 top-[112px] h-[3px] bg-white/40 blur-[1px]" />
          <div className="absolute inset-x-0 bottom-0 h-[110px] bg-[linear-gradient(180deg,transparent,rgb(16_24_32/0.65))]" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="max-w-[230px] text-[24px] font-bold leading-[1.1] tracking-[-0.02em]">Breakfast and coffee by the beach</p>
            <p className="mt-1.5 flex items-center gap-1 text-[12px] text-white/85">
              <MapPin className="size-3.5" /> West Bay, Grand Cayman
            </p>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mx-4 mt-3 grid shrink-0 grid-cols-3 gap-2">
          {[
            { Icon: Phone, label: "Call", solid: true },
            { Icon: MessageCircle, label: "WhatsApp" },
            { Icon: Navigation, label: "Directions" },
          ].map(({ Icon, label, solid }) => (
            <span
              key={label}
              className="flex h-[42px] items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold"
              style={solid ? { background: TEAL, color: "#fff" } : { background: "#fff", color: TEAL, boxShadow: "inset 0 0 0 1px #e8dccb" }}
            >
              <Icon className="size-4" /> {label}
            </span>
          ))}
        </div>

        {/* Hours and rating */}
        <div className="mx-4 mt-3 flex shrink-0 items-center justify-between rounded-2xl bg-white px-4 py-3 text-[13px] shadow-[inset_0_0_0_1px_#efe5d6]">
          <span className="flex items-center gap-2">
            <Clock className="size-4" style={{ color: TEAL }} />
            <b className="font-semibold text-[#13915f]">Open</b> 7am – 3pm
          </span>
          <span className="flex items-center gap-1 font-semibold">
            <Star className="size-3.5 fill-[#f5a623]" strokeWidth={0} /> 4.9
          </span>
        </div>

        {/* Favourites */}
        <div className="mx-4 mt-3 grid shrink-0 grid-cols-2 gap-2">
          {[
            { name: "French toast", price: "$14", tint: "#ffe2c4" },
            { name: "Iced coffee", price: "$6", tint: "#d6efef" },
          ].map((f) => (
            <div key={f.name} className="flex items-center gap-2.5 rounded-2xl bg-white p-2.5 shadow-[inset_0_0_0_1px_#efe5d6]">
              <span className="size-9 shrink-0 rounded-xl" style={{ background: f.tint }} />
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-semibold leading-tight">{f.name}</span>
                <span className="text-[12px] text-[#8a7a6a]">{f.price}</span>
              </span>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div className="mx-4 mt-3 shrink-0 rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_#efe5d6]">
          <p className="text-[15px] font-bold">Send us a message</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-[36px] rounded-[10px] bg-[#f7f1e8] px-3 text-[12px] leading-[36px] text-[#9b8670]">Name</div>
            <div className="h-[36px] rounded-[10px] bg-[#f7f1e8] px-3 text-[12px] leading-[36px] text-[#9b8670]">Phone</div>
          </div>
          <div className="mt-2 h-[52px] rounded-[10px] bg-[#f7f1e8] px-3 pt-2 text-[12px] text-[#9b8670]">Table for 8 on Saturday?</div>
          <div className="mt-2.5 flex h-[38px] items-center justify-center rounded-[10px] text-[13px] font-semibold text-white" style={{ background: INK }}>
            Send message
          </div>
        </div>

        {/* Footer credit */}
        <p className="mt-auto flex shrink-0 items-center justify-center gap-1 pb-7 text-[11px] text-[#8a7a6a]">
          Designed by Austech
          <svg width="12" height="12" viewBox="1 1 22 22" fill="none" stroke="#1E3A8A" strokeWidth="2.2" aria-hidden>
            <path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2" />
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <rect x="8" y="8" width="8" height="8" rx="1" />
          </svg>
        </p>
      </div>
    </PhoneFrame>
  );
}
