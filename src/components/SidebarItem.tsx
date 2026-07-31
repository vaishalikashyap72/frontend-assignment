"use client";

import type { ReactNode } from "react";

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  labelSide?: "left" | "right";
  showLabelOnHover?: boolean;
  /** When false, active state won't force the label open (hover only) */
  showActiveLabel?: boolean;
  /** Red glow active state (Dashboard) */
  accent?: boolean;
}

export default function SidebarItem({
  icon,
  label,
  active = false,
  onClick,
  labelSide = "right",
  showLabelOnHover = true,
  showActiveLabel = true,
  accent = false,
}: SidebarItemProps) {
  const activeClasses = accent
    ? "bg-[#bf0405] shadow-[0_0_22px_6px_rgba(191,4,5,0.45)] ring-1 ring-[#bf0405]"
    : "bg-[rgba(35,33,36,0.75)] shadow-[inset_0_4px_8px_rgba(246,247,255,0.22)] ring-1 ring-white/50";

  const labelVisible = active && showActiveLabel;

  return (
    <div
      className={`group relative z-10 flex items-center ${
        labelSide === "left" ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={`relative flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full transition-all duration-300 lg:h-[62px] lg:w-[63px] ${
          active
            ? activeClasses
            : "bg-[rgba(35,33,36,0.56)] shadow-[0_8px_20px_rgba(0,0,0,0.45)] ring-1 ring-white/15 hover:bg-[#3a3a3a]"
        }`}
      >
        <span className="relative z-10 text-[22px] text-white">{icon}</span>
      </button>

      <span
        className={`pointer-events-none absolute top-1/2 z-0 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#bf0405] bg-[#0a0a0a]/95 px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-opacity duration-200 ${
          labelSide === "right" ? "left-[44px] pl-6" : "right-[44px] pr-6"
        } ${
          labelVisible
            ? "opacity-100"
            : showLabelOnHover
              ? "opacity-0 group-hover:opacity-100"
              : "opacity-0"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
