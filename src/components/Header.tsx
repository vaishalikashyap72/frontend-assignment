"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiArrowLeft, FiDownload, FiShare2, FiCheck } from "react-icons/fi";

interface HeaderProps {
  onBack?: () => void;
}

export default function Header({ onBack }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // avoid hydration mismatch — theme is unknown on first server render
  useEffect(() => setMounted(true), []);
  const isDark = mounted ? theme === "dark" : true;

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between px-8 pt-6 lg:px-12 lg:pt-7">
      <div className="pointer-events-auto flex flex-col items-start gap-4">
        <div className="relative h-[48px] w-[110px] lg:h-[56px] lg:w-[124px]">
          <Image
            src="/logo.png"
            alt="NextCar"
            fill
            className="object-contain object-left"
            priority
          />
        </div>

        <button
          type="button"
          aria-label="Go back"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(35,33,36,0.7)] text-white shadow-[0_10px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition hover:bg-[#3a3a3a] dark:bg-[rgba(35,33,36,0.7)] dark:text-white"
        >
          <FiArrowLeft size={16} />
        </button>
      </div>

      <div className="pointer-events-auto flex flex-col items-end gap-4">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#171717] p-1.5">
          <button
            type="button"
            aria-label="Light mode"
            onClick={() => setTheme("light")}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              !isDark
                ? "bg-white/10 text-white"
                : "text-white/50 hover:bg-white/10 hover:text-white"
            }`}
          >
            <FiSun size={15} />
          </button>
          <button
            type="button"
            aria-label="Dark mode"
            onClick={() => setTheme("dark")}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              isDark
                ? "bg-white/10 text-white"
                : "text-white/50 hover:bg-white/10 hover:text-white"
            }`}
          >
            <FiMoon size={15} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Download"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(35,33,36,0.7)] text-white shadow-[0_10px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition hover:bg-[#3a3a3a]"
          >
            <FiDownload size={16} />
          </button>
          <button
            type="button"
            aria-label="Share"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(35,33,36,0.7)] text-white shadow-[0_10px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition hover:bg-[#3a3a3a]"
          >
            <FiShare2 size={16} />
          </button>
          <button
            type="button"
            aria-label="Confirm"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#bf0405] text-white shadow-[0_10px_28px_rgba(191,4,5,0.45)] transition hover:bg-[#a10304]"
          >
            <FiCheck size={18} strokeWidth={3} />
          </button>
        </div>
      </div>
    </header>
  );
}