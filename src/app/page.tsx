"use client";

import Header from "@/components/Header";
import HeroContent from "@/components/HeroContent";
import Timeline from "@/components/Timeline";
import ArcMenus from "@/components/ArcMenus";
import { useState } from "react";

export default function Home() {
  const [selected, setSelected] = useState("overview");

  return (
    <main className="relative h-svh w-full overflow-hidden bg-white dark:bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_#1a1a1a_0%,_#000_65%)]" />

      <div className="relative mx-auto flex h-full max-w-[1600px] flex-col overflow-hidden">
        <Header onBack={() => setSelected("home")} />

        <div className="relative flex min-h-0 flex-1 flex-col overflow-visible">
          <ArcMenus selected={selected} setSelected={setSelected} />

          <HeroContent
            selected={selected}
            setSelected={setSelected}
            image="/car.png"
          />

          {selected !== "customize" &&
            selected !== "paint" &&
            selected !== "bodywork" &&
            selected !== "accessories" && <Timeline />}
        </div>
      </div>
    </main>
  );
}
