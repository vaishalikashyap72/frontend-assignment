"use client";

import Hero from "./Hero";
import Pricing from "./Pricing";
import Dashboard from "./Dashboard";
import type { Dispatch, SetStateAction } from "react";

interface HeroContentProps {
  selected: string;
  setSelected: Dispatch<SetStateAction<string>>;
  image?: string;
  homeImage?: string;
}

export default function HeroContent({
  selected,
  setSelected,
  image,
  homeImage,
}: HeroContentProps) {
  if (selected === "pricing") {
    return <Pricing />;
  }

  if (selected === "dashboard") {
    return <Dashboard selected={selected} setSelected={setSelected} />;
  }

  // home + customize/paint/bodywork/accessories placeholders fall back to home hero for now
  if (
    selected === "customize" ||
    selected === "paint" ||
    selected === "bodywork" ||
    selected === "accessories"
  ) {
    return (
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-4 pt-24 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold italic uppercase text-white">
          {selected.replace("-", " ")}
        </h2>
        <p className="text-white/60">Coming soon</p>
        <button
          type="button"
          onClick={() => setSelected("dashboard")}
          className="mt-2 rounded-full border border-white/20 px-5 py-2 text-sm text-white hover:bg-white/10"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <Hero selected={selected} setSelected={setSelected} image={image} />
  );
}
