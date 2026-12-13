"use client";

import { useEffect, useRef } from "react";

/*
 * Outline of the Cayman Islands that draws itself as the section scrolls into view.
 * Coastlines from Natural Earth 1:10m (public domain), projected and smoothed.
 * Grand Cayman fills the section, framing the content; Little Cayman and Cayman Brac sit
 * top right as a smaller inset, as on most maps of the islands, so all three fit.
 */
const GRAND = "M849.9 128.2C870.3 129.4 887.7 131.0 906.2 135.0C924.7 139.1 946.6 143.2 960.8 152.5C975.0 161.8 984.6 170.8 991.1 190.9C997.7 210.9 1008.7 251.3 1000.0 272.8C991.3 294.2 963.6 309.4 939.1 319.7C914.6 330.0 884.7 336.7 853.0 334.4C821.2 332.2 778.0 309.0 748.7 306.1C719.4 303.2 699.6 313.5 676.9 317.2C654.2 320.9 632.6 324.5 612.3 328.2C592.0 331.9 572.2 332.0 554.9 339.3C537.5 346.6 525.0 359.5 508.3 371.9C491.6 384.3 468.7 406.2 454.8 413.8C440.9 421.4 462.6 421.5 424.9 417.7C387.1 414.0 269.3 396.2 228.1 391.3C186.9 386.3 195.2 387.5 177.8 388.0C160.4 388.4 138.7 388.3 123.7 393.8C108.8 399.3 99.3 421.9 88.1 420.8C76.8 419.8 60.6 401.5 56.4 387.8C52.1 374.0 59.7 350.1 62.5 338.2C65.3 326.4 69.6 326.2 73.2 316.6C76.7 307.0 80.3 295.5 83.8 280.5C87.3 265.5 92.6 243.3 94.3 226.5C96.0 209.7 96.5 194.7 94.1 179.7C91.6 164.8 89.7 149.8 79.5 136.6C69.2 123.5 45.7 110.4 32.5 100.9C19.3 91.4 4.3 89.7 0.0 79.5C-4.3 69.3 2.8 50.7 7.0 39.9C11.1 29.1 14.7 21.3 24.8 14.6C35.0 8.0 51.5 -0.7 67.9 0.0C84.4 0.7 115.9 8.4 123.7 18.6C131.6 28.7 111.6 44.9 115.0 60.9C118.4 76.9 135.0 95.6 144.1 114.7C153.2 133.8 167.1 154.8 169.6 175.7C172.1 196.7 153.6 220.2 159.1 240.5C164.6 260.9 181.5 288.4 202.5 297.9C223.5 307.4 261.9 301.2 285.2 297.4C308.5 293.7 331.9 285.4 342.6 275.6C353.3 265.7 344.5 251.9 349.4 238.4C354.3 224.8 365.3 199.9 372.0 194.1C378.6 188.4 379.0 200.2 389.3 203.8C399.7 207.5 426.7 216.4 434.1 216.0C441.5 215.6 436.9 209.1 433.7 201.5C430.6 193.9 415.2 171.6 415.2 170.3C415.3 169.1 431.9 192.4 434.1 194.1C436.3 195.9 430.7 185.9 428.3 180.7C426.0 175.5 419.0 168.1 419.9 163.0C420.9 157.9 434.1 154.4 434.1 150.2C434.2 146.0 423.9 142.3 420.2 137.9C416.4 133.5 415.8 132.7 411.5 123.8C407.3 114.9 388.4 89.9 394.8 84.5C401.1 79.1 422.1 82.5 449.8 91.6C477.4 100.6 532.2 129.2 560.6 138.9C589.1 148.7 583.2 152.1 620.4 150.2C657.7 148.3 746.0 131.3 784.2 127.7C822.5 124.0 829.6 127.0 849.9 128.2Z";
const LITTLE = "M660.5 32.0C670.2 31.4 681.9 34.1 692.2 32.1C702.6 30.2 714.4 20.3 722.5 20.2C730.5 20.0 740.2 27.8 740.7 31.0C741.3 34.3 733.0 36.8 725.8 39.7C718.6 42.5 715.7 39.6 697.5 48.0C679.3 56.3 636.5 83.8 616.7 89.9C596.8 96.0 582.0 89.0 578.3 84.6C574.6 80.1 588.5 68.8 594.2 63.5C600.0 58.2 606.2 57.6 612.8 53.0C619.4 48.4 626.1 39.4 634.0 35.9C642.0 32.4 650.8 32.7 660.5 32.0Z";
const BRAC = "M841.5 31.3C858.1 21.1 898.1 7.9 916.9 -1.3C935.6 -10.4 943.5 -18.7 953.9 -23.5C964.2 -28.3 972.2 -30.0 979.0 -30.0C985.8 -30.0 991.2 -27.6 994.7 -23.6C998.2 -19.6 1007.7 -13.7 1000.0 -6.2C992.3 1.3 971.8 12.3 948.4 21.2C925.1 30.1 881.8 40.7 860.0 47.2C838.2 53.7 820.7 62.9 817.7 60.2C814.6 57.6 825.0 41.6 841.5 31.3Z";
/** George Town, where we're based. */
const HOME = [101.7, 320.7] as const;

/** When each island starts and finishes drawing, as a share of the scroll progress. */
const ISLANDS = [
  { d: GRAND, from: 0, to: 0.6 },
  { d: LITTLE, from: 0.45, to: 0.8 },
  { d: BRAC, from: 0.6, to: 0.95 },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function CaymanOutline() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const paths = Array.from(el.querySelectorAll<SVGPathElement>("[data-island]"));
    const home = el.querySelector<SVGGElement>("[data-home]");

    const paint = (p: number) => {
      paths.forEach((path, i) => {
        const { from, to } = ISLANDS[i];
        path.style.strokeDashoffset = String(1 - clamp((p - from) / (to - from)));
      });
      // Zooms in a touch as it draws, settling at full size.
      el.style.transform = `scale(${0.9 + 0.1 * p})`;
      el.style.setProperty("--land", String(clamp((p - 0.85) / 0.15)));
      home?.setAttribute("data-on", String(p > 0.97));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = section.getBoundingClientRect().top;
      // Starts as the section's top enters the bottom of the screen, done by the time it's near the top.
      paint(clamp((vh * 0.95 - top) / (vh * 0.75)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox="-10 -40 1020 470"
      preserveAspectRatio="xMidYMid meet"
      className="cayman-outline pointer-events-none absolute left-1/2 top-3 -z-10 w-[112%] max-w-none -translate-x-1/2 sm:top-1/2 sm:w-[min(1120px,104%)] sm:-translate-y-1/2"
    >
      <defs>
        <linearGradient id="cayman-stroke" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0f766e" />
          <stop offset="1" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      <g fill="url(#cayman-stroke)" stroke="url(#cayman-stroke)" strokeWidth="1.6" strokeLinejoin="round">
        {ISLANDS.map(({ d }, i) => (
          <path
            key={i}
            data-island
            d={d}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <g data-home data-on="false" className="cayman-home">
        <circle cx={HOME[0]} cy={HOME[1]} r="12" fill="#60a5fa" className="cayman-home-ring" />
        <circle cx={HOME[0]} cy={HOME[1]} r="5" fill="#0f766e" />
      </g>
    </svg>
  );
}
