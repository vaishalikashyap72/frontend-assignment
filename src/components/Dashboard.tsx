"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Dispatch, SetStateAction } from "react";

interface DashboardProps {
  selected: string;
  setSelected: Dispatch<SetStateAction<string>>;
}

const leftActions = [
  { id: "customize", label: "CUSTOMIZE" },
  { id: "paint", label: "PAINT JOB" },
];

const rightActions = [
  { id: "bodywork", label: "BODYWORK" },
  { id: "accessories", label: "ACCESSORIES" },
];

export default function Dashboard({ setSelected }: DashboardProps) {
  return (
    <section className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-start px-4 pt-[4.5rem] sm:pt-20">
      <div className="spotlight" />

      {/* Concentric radar rings behind the stage */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute top-[42%] aspect-square w-[min(90vh,900px)] -translate-y-1/2 rounded-full border border-white/[0.04]" />
        <div className="absolute top-[42%] aspect-square w-[min(70vh,700px)] -translate-y-1/2 rounded-full border border-white/[0.05]" />
        <div className="absolute top-[42%] aspect-square w-[min(50vh,500px)] -translate-y-1/2 rounded-full border border-white/[0.06]" />
      </div>

      <div className="relative z-20 w-full shrink-0 overflow-visible px-2 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-[family-name:var(--font-display)] text-[clamp(28px,4.2vw,60px)] font-semibold italic uppercase tracking-[0.01em] text-[#f4f4f4]"
          style={{
            lineHeight: 1.25,
            paddingTop: "0.2em",
            paddingBottom: "0.1em",
            overflow: "visible",
          }}
        >
          Engineered for <span className="text-[#bf0405]">passion</span>
        </motion.h1>
        <p className="mt-1 text-[clamp(14px,1.3vw,18px)] font-medium tracking-[0.02em] text-white/65">
          Precision. Power. Performance.
        </p>
        <div className="mx-auto mt-2 h-[3px] w-[26px] rounded-full bg-[#bf0405]" />
      </div>

      {/* Stage: action pills + circular car */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
        className="relative z-10 mt-4 flex w-full max-w-[720px] items-center justify-center gap-3 sm:mt-6 sm:gap-5"
      >
        {/* Left actions */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {leftActions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => setSelected(action.id)}
              className="rounded-full border border-white/15 bg-[rgba(30,30,30,0.75)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.08em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-sm transition hover:border-white/30 hover:bg-[rgba(50,50,50,0.85)] sm:px-5 sm:text-[12px]"
            >
              {action.label}
            </button>
          ))}
        </div>

        {/* Car circle */}
{/* Car circle */}
<div className="relative aspect-square w-[min(42vh,380px)] shrink-0 sm:w-[min(46vh,420px)]">
  <div className="pointer-events-none absolute -inset-3 rounded-full bg-white/15 blur-[40px]" />
  <div
    className="relative h-full w-full overflow-hidden rounded-full border border-[#d7d7d7]/35"
    style={{ boxShadow: "0 30px 40px rgba(0,0,0,0.45)" }}
  >
    <div
      className="absolute inset-0"
      style={{ transform: "translateY(22%) scale(1.6)" }}
    >
      <Image
        src="/car-2.png"
        alt="Dashboard vehicle"
        fill
        className="object-cover object-center"
        priority
        sizes="(max-width: 640px) 380px, 420px"
      />
    </div>
  </div>
</div>

        {/* Right actions */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {rightActions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => setSelected(action.id)}
              className="rounded-full border border-white/15 bg-[rgba(30,30,30,0.75)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.08em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-sm transition hover:border-white/30 hover:bg-[rgba(50,50,50,0.85)] sm:px-5 sm:text-[12px]"
            >
              {action.label}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
