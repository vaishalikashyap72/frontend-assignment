"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Dispatch, SetStateAction } from "react";

interface HeroProps {
  selected: string;
  setSelected: Dispatch<SetStateAction<string>>;
  image?: string;
}

export default function Hero({ image }: HeroProps) {
  return (
    <section className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-start px-4 pt-[4.5rem] sm:pt-20">
      <div className="spotlight" />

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
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
          className="mt-1 text-[clamp(14px,1.3vw,18px)] font-medium tracking-[0.02em] text-white/65"
        >
          Precision. Power. Performance.
        </motion.p>
        <div className="mx-auto mt-2 h-[3px] w-[26px] rounded-full bg-[#bf0405]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
        className="relative z-10 mt-2 aspect-square w-[min(42vh,420px)] shrink-0 sm:mt-3 sm:w-[min(46vh,460px)]"
      >
        <div
          className="pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-[#bbb5b5]/35"
          style={{ boxShadow: "inset 0 26px 47px rgba(255,255,255,0.04)" }}
        />
        <div
          className="pointer-events-none absolute inset-[9%] rounded-full border border-dashed border-[#bbb5b5]/45"
          style={{ boxShadow: "inset 0 26px 47px rgba(255,255,255,0.05)" }}
        />

        <div className="pointer-events-none absolute inset-[12%] rounded-full bg-white/20 blur-[55px]" />

        <div
          className="absolute inset-[14%] overflow-hidden rounded-full border border-[#d7d7d7]/40 "
          style={{ boxShadow: "0 43px 43px rgba(230,230,230,0.1)" }}
        >
          {image && (
            <Image
              src={image}
              alt="NextCar sports car"
              fill
              className="object-cover object-[center_18%]"
              style={{ transform: "scale(1.45)", marginTop: "50px" }}
              priority
              sizes="420px"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}