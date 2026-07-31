"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface Lap {
  id: string;
  title: string;
  subtitle: string;
}

const laps: Lap[] = [
  { id: "01", title: "LAP 01", subtitle: "Speed Zone" },
  { id: "02", title: "LAP 02", subtitle: "Acceleration Zone" },
  { id: "03", title: "LAP 03", subtitle: "Technical Section" },
  { id: "04", title: "LAP 04", subtitle: "High Speed Zone" },
  { id: "05", title: "LAP 05", subtitle: "Final Corner" },
];

/**
 * Path peaks at center like the Figma track elevation.
 * viewBox: 0 0 1200 120 — nodes sit on the curve.
 */
const nodes = [
  { x: 80, y: 88 },
  { x: 340, y: 48 },
  { x: 600, y: 28 },
  { x: 860, y: 48 },
  { x: 1120, y: 88 },
];

export default function Timeline() {
  const [active, setActive] = useState(2);

  return (
    <div className="relative z-20 mx-auto w-full max-w-[1000px] shrink-0 px-6 pb-6 pt-0 lg:pb-8">
      {/* Track + nodes */}
      <div className="relative h-[72px] w-full lg:h-[88px]">
        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M 80 88
               C 180 88, 240 48, 340 48
               S 500 28, 600 28
               S 760 48, 860 48
               S 1020 88, 1120 88"
            fill="none"
            stroke="#bf0405"
            strokeWidth="1.75"
            strokeDasharray="5 6"
            opacity="0.85"
            vectorEffect="non-scaling-stroke"
          />

          {/* Vertical drop lines from each node toward labels */}
          {nodes.map((n, i) => (
            <line
              key={`drop-${i}`}
              x1={n.x}
              y1={n.y + 10}
              x2={n.x}
              y2={118}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {laps.map((lap, i) => {
          const n = nodes[i];
          const isActive = active === i;
          return (
            <button
              key={lap.id}
              type="button"
              onClick={() => setActive(i)}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(n.x / 1200) * 100}%`,
                top: `${(n.y / 120) * 100}%`,
              }}
              aria-label={`${lap.title}: ${lap.subtitle}`}
              aria-pressed={isActive}
            >
              <motion.span
                animate={{
                  scale: isActive ? 1.45 : 1,
                  boxShadow: isActive
                    ? "0 0 20px 6px rgba(191,4,5,0.55)"
                    : "0 0 0 0 rgba(0,0,0,0)",
                }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
                className={`block h-3 w-3 rounded-full lg:h-3.5 lg:w-3.5 ${
                  isActive ? "bg-[#bf0405]" : "bg-[#6b6b6b]"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Labels aligned under nodes */}
      <div className="relative -mt-1 grid grid-cols-5">
        {laps.map((lap, i) => {
          const isActive = active === i;
          return (
            <button
              key={lap.id}
              type="button"
              onClick={() => setActive(i)}
              className="flex flex-col items-center gap-0.5 text-center"
            >
              <span
                className={`text-[12px] font-semibold lg:text-[15px] ${
                  isActive ? "text-white" : "text-white/50"
                }`}
              >
                {lap.title}
              </span>
              <span
                className={`text-[11px] font-medium leading-snug lg:text-[14px] ${
                  isActive ? "text-[#cecece]" : "text-[#cecece]/35"
                }`}
              >
                {lap.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
