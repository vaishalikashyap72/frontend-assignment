"use client";

import { FiCheck } from "react-icons/fi";

interface PricingPlan {
  name: string;
  price: string;
  buttonLabel: string;
  features: string[];
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: "Basic Custom Package",
    price: "4,999",
    buttonLabel: "Book Essential Package",
    features: [
      "Exterior Detailing",
      "Premium Car Wash & Polish",
      "Alloy Wheel Cleaning",
      "Interior Vacuum & Sanitization",
      "Dashboard & Trim Dressing",
    ],
  },
  {
    name: "Performance Custom (Popular)",
    price: "19,999",
    buttonLabel: "Choose Performance",
    popular: true,
    features: [
      "Everything in Essential",
      "Ceramic Coating",
      "Window Tint Installation",
      "Custom LED Lighting",
      "Premium Seat Covers",
    ],
  },
  {
    name: "Premium Package",
    price: "49,999",
    buttonLabel: "Build My Dream Car",
    features: [
      "Everything in Performance",
      "Full Body Wrap or Protection Film",
      "Performance Exhaust Upgrade",
      "Custom Body Kit Installation",
      "Premium Audio System Upgrade",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-start overflow-y-auto px-20 pb-8 pt-20 text-center sm:px-24 md:px-28 lg:px-32 lg:pt-24">
      <div className="spotlight" />

      <div className="relative z-10 w-full max-w-[860px]">
        <h1
          className="font-[family-name:var(--font-display)] text-[clamp(24px,3.4vw,48px)] font-semibold italic uppercase tracking-[0.01em] text-[#f4f4f4]"
          style={{
            lineHeight: 1.25,
            paddingTop: "0.2em",
            paddingBottom: "0.1em",
            overflow: "visible",
          }}
        >
          Engineered for <span className="text-[#bf0405]">passion</span>
        </h1>

        <p className="mt-2 text-[clamp(13px,1.1vw,16px)] font-medium text-white/65">
          Precision. Power. Performance.
        </p>
        <div className="mx-auto mt-2 h-[3px] w-[22px] rounded-full bg-[#bf0405]" />

        <div className="mx-auto mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-3 md:gap-4 lg:gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col overflow-hidden rounded-[22px] p-4 text-left backdrop-blur-[60px] sm:p-5 ${
                plan.popular
                  ? "border border-[#c40504] bg-white/10"
                  : "border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent"
              }`}
            >
              {plan.popular && (
                <div className="pointer-events-none absolute -bottom-12 left-1/2 h-[100px] w-[240px] -translate-x-1/2 rounded-full bg-[#bf0405]/25 blur-[50px]" />
              )}

              <h3 className="relative text-[14px] font-semibold leading-snug text-white sm:text-[15px]">
                {plan.name}
              </h3>

              <div className="relative mt-3 flex flex-wrap items-baseline gap-1.5">
                <span className="text-[24px] font-bold text-white sm:text-[26px]">
                  ₹{plan.price}
                </span>
                <span className="text-[11px] text-white/80">/ Starting From</span>
              </div>

              <button
                type="button"
                className={`relative mt-3 w-full rounded-full py-2 text-[11px] font-medium text-white transition-colors sm:text-xs ${
                  plan.popular
                    ? "bg-[#bf0405] shadow-[0px_10px_4px_rgba(0,0,0,0.3)] hover:bg-[#a10304]"
                    : "border border-[#383838] bg-[rgba(248,246,242,0.1)] hover:bg-white/10"
                }`}
              >
                {plan.buttonLabel}
              </button>

              <ul className="relative mt-4 flex flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[11px] capitalize leading-snug text-white/75 sm:text-xs"
                  >
                    <span className="mt-0.5 flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border border-[#c40504] bg-[#c40504]">
                      <FiCheck className="text-[9px] text-white" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
