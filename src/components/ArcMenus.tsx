"use client";

import SidebarItem from "./SidebarItem";
import { FiHome, FiMessageSquare, FiFileText, FiLock } from "react-icons/fi";
import { MdSpeed } from "react-icons/md";
import { FaIndianRupeeSign } from "react-icons/fa6";
import type { Dispatch, SetStateAction } from "react";

interface ArcMenusProps {
  selected: string;
  setSelected: Dispatch<SetStateAction<string>>;
}

export default function ArcMenus({ selected, setSelected }: ArcMenusProps) {
  const isDashboard = selected === "dashboard";
  const isPricing = selected === "pricing";

  return (
    <>
      <div className="pointer-events-none absolute left-3 top-1/2 z-30 hidden h-[300px] w-[110px] -translate-y-[48%] md:block lg:left-6 xl:left-10">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 120 320"
          fill="none"
          aria-hidden
        >
          <path
            d="M 95 20 C 20 80, 20 240, 95 300"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.25"
            strokeDasharray="4 5"
          />
        </svg>

        <div className="pointer-events-auto absolute left-[28px] top-[4px]">
          <SidebarItem
            icon={<MdSpeed size={24} />}
            label="Dashboard"
            active={isDashboard}
            accent={isDashboard}
            onClick={() => setSelected("dashboard")}
          />
        </div>
        <div className="pointer-events-auto absolute left-0 top-[110px]">
          <SidebarItem
            icon={<FiHome size={22} />}
            label="Click for Home"
            active={selected === "home"}
            onClick={() => setSelected("home")}
          />
        </div>
        <div className="pointer-events-auto absolute left-[28px] top-[218px]">
          <SidebarItem
            icon={<FaIndianRupeeSign size={20} />}
            label="Pricing"
            active={isPricing}
            accent={isPricing}
            onClick={() => setSelected("pricing")}
            showActiveLabel={false}
          />
        </div>
      </div>

      <div className="pointer-events-none absolute right-3 top-1/2 z-30 hidden h-[300px] w-[110px] -translate-y-[48%] md:block lg:right-6 xl:right-10">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 120 320"
          fill="none"
          aria-hidden
        >
          <path
            d="M 25 20 C 100 80, 100 240, 25 300"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.25"
            strokeDasharray="4 5"
          />
        </svg>

        <div className="pointer-events-auto absolute right-[28px] top-[4px]">
          <SidebarItem
            icon={<FiMessageSquare size={22} />}
            label="Chat"
            active={false}
            onClick={() => {}}
            labelSide="left"
          />
        </div>
        <div className="pointer-events-auto absolute right-0 top-[110px]">
          <SidebarItem
            icon={<FiFileText size={22} />}
            label="Documents"
            active={false}
            onClick={() => {}}
            labelSide="left"
          />
        </div>
        <div className="pointer-events-auto absolute right-[28px] top-[218px]">
          <SidebarItem
            icon={<FiLock size={22} />}
            label="Secure Docs"
            active={false}
            onClick={() => {}}
            labelSide="left"
          />
        </div>
      </div>
    </>
  );
}
