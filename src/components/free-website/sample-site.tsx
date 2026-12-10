import { Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { PhoneFrame } from "@/components/mockups/frames";
import { StatusBar } from "@/components/mockups/primitives";

/**
 * An example of what a free one-page site looks like, for a made-up
 * café. Drawn in a 390×800 phone screen, scaled to fit.
 */
export function SampleSite({ className }: { className?: string }) {
  return (
    <PhoneFrame label="Example of a free one-page website on a phone" className={className}>
      <div className="flex h-full flex-col bg-[#fffaf3] font-sans text-[#2b1d12]">
        {/* Hero: a sunny "photo" drawn with gradients. */}
        <div className="relative h-[330px] shrink-0 overflow-hidden bg-[linear-gradient(180deg,#ffb36b_0%,#ff8a5c_45%,#2bb3c0_46%,#14808f_100%)]">
          <StatusBar dark />
          <div className="absolute left-[70%] top-[78px] size-[70px] rounded-full bg-[#fff1c2] shadow-[0_0_60px_20px_rgb(255_241_194/0.6)]" />
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 390 120" aria-hidden>
            <path d="M0 70 Q60 50 120 68 T250 62 T390 70 V120 H0Z" fill="#f4dcb0" />
            <path d="M40 72 C42 40 46 20 30 2 M40 72 C46 42 60 28 74 20" stroke="#5a3b1f" strokeWidth="4" fill="none" />
            <path d="M30 2 q-20 4 -28 18 M30 2 q18 -6 34 4 M30 2 q-6 -10 -24 -8 M74 20 q14 -10 30 -4 M74 20 q4 -14 -8 -22" stroke="#2f7a3a" strokeWidth="6" strokeLinecap="round" fill="none" />
          </svg>
          <div className="absolute inset-x-0 top-[62px] px-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/90">West Bay · Grand Cayman</p>
            <p className="mt-2 text-[38px] font-bold leading-[1.02] tracking-[-0.02em] text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.15)]">
              Sea Grape
              <br />
              Café
            </p>
            <p className="mt-2 flex items-center gap-1 text-[13px] text-white">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-3.5 fill-white" strokeWidth={0} />
              ))}
              <span className="ml-1 font-medium">4.9 on Google</span>
            </p>
          </div>
        </div>

        <div className="-mt-6 flex-1 space-y-3 rounded-t-[22px] bg-[#fffaf3] px-5 pt-5">
          <div className="grid grid-cols-2 gap-2">
            <span className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#14808f] text-[14px] font-semibold text-white">
              <Phone className="size-4" /> Call us
            </span>
            <span className="flex h-11 items-center justify-center gap-2 rounded-full bg-white text-[14px] font-semibold text-[#14808f] ring-1 ring-[#14808f]/30">
              <MessageCircle className="size-4" /> WhatsApp
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[13px] ring-1 ring-[#f0e4d3]">
            <Clock className="size-4 text-[#ff8a5c]" />
            <span>
              <b>Open today</b> 7am – 3pm
            </span>
            <MapPin className="ml-auto size-4 text-[#ff8a5c]" />
          </div>

          <div className="rounded-2xl bg-white p-4 ring-1 ring-[#f0e4d3]">
            <p className="text-[15px] font-bold">Send us a message</p>
            <div className="mt-3 space-y-2">
              <div className="h-9 rounded-lg bg-[#fbf4ea] px-3 text-[12px] leading-9 text-[#a08870]">Your name</div>
              <div className="h-9 rounded-lg bg-[#fbf4ea] px-3 text-[12px] leading-9 text-[#a08870]">Email or phone</div>
              <div className="h-14 rounded-lg bg-[#fbf4ea] px-3 pt-2 text-[12px] text-[#a08870]">Party of 8 on Saturday?</div>
              <div className="flex h-9 items-center justify-center rounded-lg bg-[#2b1d12] text-[13px] font-semibold text-white">
                Send message
              </div>
            </div>
          </div>

          <p className="flex items-center justify-center gap-1 pt-1 text-[11px] text-[#8a7a6a]">
            Designed by Austech
            <svg width="12" height="12" viewBox="1 1 22 22" fill="none" stroke="#1E3A8A" strokeWidth="2.2" aria-hidden>
              <path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2" />
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="8" y="8" width="8" height="8" rx="1" />
            </svg>
          </p>
        </div>
      </div>
    </PhoneFrame>
  );
}
