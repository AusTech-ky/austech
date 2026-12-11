/**
 * A flat, striped island sunset for the home hero. It replaces the glowing
 * network diagram, which read as a stock "tech" backdrop: this one says where
 * we are. The sun rises once on load, its bands slide slowly and a couple of
 * birds drift across. All motion stops under prefers-reduced-motion.
 */
export function HeroSunset({ className }: { className?: string }) {
  // Gaps cut across the lower half of the sun. They slide down one period (30)
  // and loop; the new band fades in at the top so the loop doesn't jump.
  const bands = [270, 300, 330, 360, 390, 420];
  return (
    <svg viewBox="0 0 600 520" aria-hidden className={className} fill="none">
      <defs>
        <linearGradient id="hs-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="0.55" stopColor="#ffb547" />
          <stop offset="1" stopColor="#f2613f" />
        </linearGradient>
        <linearGradient id="hs-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.25" stopColor="white" stopOpacity="1" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="hs-cut">
          <rect width="600" height="520" fill="white" />
          <g className="hs-bands">
            {bands.map((y) => (
              <rect key={y} x="0" y={y} width="600" height="9" fill="black" />
            ))}
          </g>
          <rect x="0" y="250" width="600" height="80" fill="url(#hs-fade)" />
        </mask>
        <clipPath id="hs-above">
          <rect width="600" height="420" />
        </clipPath>
      </defs>

      {/* Sun */}
      <g clipPath="url(#hs-above)">
        <g className="hs-rise">
          <circle cx="330" cy="290" r="165" fill="url(#hs-sun)" mask="url(#hs-cut)" />
        </g>
      </g>

      {/* Sea: a horizon and a few swells that drift */}
      <rect x="0" y="418" width="600" height="3" rx="1.5" fill="#ffb547" opacity="0.5" />
      <g className="hs-swell" stroke="#2dd4bf" strokeWidth="5" strokeLinecap="round" opacity="0.75">
        <path d="M150 452c20-10 40-10 60 0s40 10 60 0" />
        <path d="M330 446c16-8 32-8 48 0s32 8 48 0" />
      </g>
      <g className="hs-swell hs-swell-2" stroke="#0f766e" strokeWidth="5" strokeLinecap="round">
        <path d="M230 486c20-10 40-10 60 0s40 10 60 0s40 10 60 0" />
        <path d="M80 492c14-7 28-7 42 0" />
      </g>

      {/* Birds */}
      <g className="hs-birds" stroke="#fde7c0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M96 150q11-11 22 0q11-11 22 0" />
        <path d="M150 112q8-8 16 0q8-8 16 0" opacity="0.7" />
      </g>
    </svg>
  );
}
