"use client";

import { useState } from "react";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import clsx from "clsx";
import { SectionHeading } from "@/components/SectionHeading";

type ProductKey = "health" | "life" | "motor" | "travel" | "business";

type Plan = {
  brand: string;
  badge?: string;
  monthly: number;
  cover: string;
  highlight: string;
  features: string[];
  recommended?: boolean;
  rating: number;
};

const PRODUCTS: {
  key: ProductKey;
  label: string;
  tag: string;
  unit: string;
  plans: Plan[];
}[] = [
  {
    key: "health",
    label: "Health",
    tag: "Family Floater · ₹10L cover",
    unit: "/ month",
    plans: [
      {
        brand: "Aurora Care",
        monthly: 1099,
        cover: "₹10L",
        highlight: "No room-rent limit",
        features: ["Cashless at 8,200+ hospitals", "Day 1 OPD", "No co-pay"],
        rating: 4.8,
      },
      {
        brand: "Meridian Health",
        badge: "Recommended",
        monthly: 1249,
        cover: "₹15L",
        highlight: "Unlimited restoration",
        features: ["1.5x sum insured", "Annual checkup", "Maternity covered"],
        recommended: true,
        rating: 4.9,
      },
      {
        brand: "Northstar Shield",
        monthly: 1399,
        cover: "₹25L",
        highlight: "Global cover",
        features: ["Worldwide treatment", "Critical illness", "AI claims"],
        rating: 4.7,
      },
    ],
  },
  {
    key: "life",
    label: "Life",
    tag: "Term Life · ₹1Cr cover",
    unit: "/ month",
    plans: [
      {
        brand: "Aurora Term",
        monthly: 612,
        cover: "₹1Cr",
        highlight: "Pay till 60",
        features: ["Riders included", "Tax-saving", "Online medicals"],
        rating: 4.8,
      },
      {
        brand: "Meridian Pro",
        badge: "Recommended",
        monthly: 728,
        cover: "₹1.5Cr",
        highlight: "Increasing cover",
        features: ["5% step-up", "Spouse cover", "Premium waiver"],
        recommended: true,
        rating: 4.9,
      },
      {
        brand: "Northstar Term",
        monthly: 802,
        cover: "₹2Cr",
        highlight: "Return of premium",
        features: ["100% premium back", "Disability rider", "Joint life"],
        rating: 4.6,
      },
    ],
  },
  {
    key: "motor",
    label: "Motor",
    tag: "Comprehensive · Sedan",
    unit: "/ year",
    plans: [
      {
        brand: "Aurora Drive",
        monthly: 6890,
        cover: "Zero dep",
        highlight: "Engine protect",
        features: ["6,400+ garages", "RSA 24×7", "NCB protect"],
        rating: 4.7,
      },
      {
        brand: "Meridian Auto",
        badge: "Recommended",
        monthly: 7240,
        cover: "Zero dep+",
        highlight: "Tyre + consumables",
        features: ["Key replacement", "Return to invoice", "1 hr claim"],
        recommended: true,
        rating: 4.9,
      },
      {
        brand: "Northstar Move",
        monthly: 7950,
        cover: "Premium",
        highlight: "Pay-as-you-drive",
        features: ["Telematics discount", "Loss of use", "EV add-on"],
        rating: 4.6,
      },
    ],
  },
  {
    key: "travel",
    label: "Travel",
    tag: "Schengen · 10 days",
    unit: "/ trip",
    plans: [
      {
        brand: "Aurora Trip",
        monthly: 1450,
        cover: "$1M",
        highlight: "Adventure sports",
        features: ["Trip delay", "Baggage cover", "Telemedicine"],
        rating: 4.7,
      },
      {
        brand: "Meridian Go",
        badge: "Recommended",
        monthly: 1620,
        cover: "$2M",
        highlight: "Pre-existing covered",
        features: ["Visa-ready", "24×7 hotline", "Cancellation"],
        recommended: true,
        rating: 4.9,
      },
      {
        brand: "Northstar World",
        monthly: 1890,
        cover: "Unlimited",
        highlight: "Concierge",
        features: ["Medical evacuation", "Lounge access", "Hijack cover"],
        rating: 4.6,
      },
    ],
  },
  {
    key: "business",
    label: "Business",
    tag: "Liability · Small business",
    unit: "/ year",
    plans: [
      {
        brand: "Aurora Biz",
        monthly: 18900,
        cover: "₹5Cr",
        highlight: "GL + Property",
        features: ["Cyber add-on", "BI cover", "Cashless claims"],
        rating: 4.7,
      },
      {
        brand: "Meridian Enterprise",
        badge: "Recommended",
        monthly: 22500,
        cover: "₹10Cr",
        highlight: "Cyber + D&O",
        features: ["Ransomware cover", "Legal panel", "Risk audits"],
        recommended: true,
        rating: 4.9,
      },
      {
        brand: "Northstar Commerce",
        monthly: 25800,
        cover: "₹20Cr",
        highlight: "Global ops",
        features: ["Marine + Cargo", "Cross-border", "24×7 ops desk"],
        rating: 4.6,
      },
    ],
  },
];

export function Comparison() {
  const [active, setActive] = useState<ProductKey>("health");
  const product = PRODUCTS.find((p) => p.key === active)!;

  return (
    <section id="compare" className="relative py-16 sm:py-24 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px hairline"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Instant Comparison"
          title={
            <>
              See every option.{" "}
              <span className="text-muted/70">Side by side.</span>
            </>
          }
          description="Real plans from licensed insurers, ranked transparently. No paid placements, no hidden fees."
        />

        {/* Product switcher */}
        <LayoutGroup>
          <div className="mt-10 sm:mt-12 flex justify-center px-2">
            <div className="inline-flex flex-wrap justify-center items-center gap-1 rounded-3xl sm:rounded-full bg-canvas border border-black/[0.06] p-1 shadow-soft max-w-full">
              {PRODUCTS.map((p) => {
                const isActive = active === p.key;
                return (
                  <button
                    key={p.key}
                    onClick={() => setActive(p.key)}
                    className={clsx(
                      "relative rounded-full px-3 sm:px-5 h-9 sm:h-10 text-[12.5px] sm:text-[13.5px] font-medium tracking-tight transition-colors focus-ring",
                      isActive ? "text-white" : "text-trust/70 hover:text-trust",
                    )}
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="tab-active"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-trust shadow-pill"
                      />
                    )}
                    <span className="relative">{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </LayoutGroup>

        {/* Comparison panel */}
        <div className="mt-10 relative">
          <div className="relative rounded-[28px] border border-black/[0.06] bg-white shadow-card overflow-hidden">
            <div className="px-5 sm:px-8 py-4 sm:py-5 border-b border-black/[0.06] flex flex-wrap items-start sm:items-center justify-between gap-2 sm:gap-3">
              <div>
                <p className="text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.16em] text-accent">
                  {product.label} insurance
                </p>
                <h3 className="mt-1 font-display text-[18px] sm:text-[22px] tracking-tight text-trust">
                  {product.tag}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-[12px] sm:text-[12.5px] text-muted">
                <span className="inline-flex h-2 w-2 rounded-full bg-success" />
                Live quotes · refreshed
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-3"
              >
                {product.plans.map((plan, i) => (
                  <PlanCard
                    key={plan.brand}
                    plan={plan}
                    unit={product.unit}
                    isLast={i === product.plans.length - 1}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="px-5 sm:px-8 py-4 border-t border-black/[0.06] flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 text-[12.5px] sm:text-[13px] text-muted">
              <span>
                Showing 3 of 24 plans. Recommendation is based on your profile,
                not paid placement.
              </span>
              <a
                href="#"
                className="inline-flex items-center gap-1 text-trust hover:text-accent transition-colors"
              >
                View all plans
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  plan,
  unit,
  isLast,
}: {
  plan: Plan;
  unit: string;
  isLast: boolean;
}) {
  return (
    <div
      className={clsx(
        "relative p-5 sm:p-7 group lift",
        !isLast && "border-b md:border-b-0 md:border-r border-black/[0.06]",
        plan.recommended && "bg-gradient-to-b from-[#F4F8FF] to-white",
      )}
    >
      {plan.badge && (
        <span className="absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-trust text-white text-[11px] tracking-tight px-2.5 py-1">
          <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
            <path
              d="M7 1l1.6 4 4.4.4-3.3 3 1 4.3L7 10.6l-3.7 2.1 1-4.3L1 5.4l4.4-.4L7 1Z"
              fill="currentColor"
            />
          </svg>
          {plan.badge}
        </span>
      )}

      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-white border border-black/[0.06] grid place-items-center shadow-soft">
          <BrandMark brand={plan.brand} />
        </div>
        <div>
          <p className="font-display text-[16px] tracking-tight text-trust">
            {plan.brand}
          </p>
          <p className="text-[12.5px] text-muted">★ {plan.rating} · 12K reviews</p>
        </div>
      </div>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display text-[36px] leading-none tracking-tighter text-trust">
          ₹{plan.monthly.toLocaleString("en-IN")}
        </span>
        <span className="text-[13px] text-muted">{unit}</span>
      </div>
      <p className="mt-1 text-[13px] text-trust/70">
        Cover <span className="font-medium text-trust">{plan.cover}</span> ·{" "}
        {plan.highlight}
      </p>

      <ul className="mt-5 space-y-2">
        {plan.features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-2 text-[13.5px] text-trust/85"
          >
            <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-success/15 text-success">
              <svg viewBox="0 0 14 14" width="9" height="9" fill="none">
                <path
                  d="M3 7.5l2.5 2.5L11 4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between">
        <a
          href="#"
          className="text-[13px] text-trust/70 hover:text-trust transition-colors"
        >
          See details
        </a>
        <a
          href="#"
          className={clsx(
            "inline-flex items-center gap-1 rounded-full h-9 px-4 text-[13px] font-medium transition-[transform,box-shadow,background-color] duration-300 focus-ring",
            plan.recommended
              ? "bg-trust text-white shadow-pill hover:-translate-y-[1px]"
              : "bg-white text-trust border border-black/[0.08] hover:border-trust/30",
          )}
        >
          Buy now
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
            <path
              d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

function BrandMark({ brand }: { brand: string }) {
  const initial = brand[0];
  const color =
    initial === "A"
      ? "#007AFF"
      : initial === "M"
        ? "#10B981"
        : "#0A2540";
  return (
    <span
      className="text-[13px] font-semibold tracking-tight"
      style={{ color }}
    >
      {initial}
      <span className="opacity-60">{brand[1]?.toLowerCase() ?? ""}</span>
    </span>
  );
}
