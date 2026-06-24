"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";

const ITEMS = [
  {
    title: "Zero Spam Calls",
    blurb:
      "We get it — you've been called fifty times by people who don't care which policy you actually need. With Insurance Bazaar, your phone stays quiet. Quotes arrive in the app, not from a stranger at dinner.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path
          d="M7 5l2.4 1 1.6 4-2 1.4c.8 3 3.2 5.4 6.2 6.2l1.4-2 4 1.6 1 2.4-1.8 3.4c-9.6 0-16-6.4-16-16L7 5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 6l6 6M28 6l-6 6"
          stroke="#EF4444"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    metric: "0",
    metricLabel: "Sales calls",
  },
  {
    title: "Best Price Guarantee",
    blurb:
      "If you find the same policy listed cheaper elsewhere, we refund the difference and credit you ₹500. We negotiate directly with insurers so you never pay the retail markup.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path
          d="M6 14l4 4 7-8 6 10 3-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="22" r="1.2" fill="currentColor" />
      </svg>
    ),
    metric: "₹4,820",
    metricLabel: "Avg. annual savings",
  },
  {
    title: "One Trusted Dashboard",
    blurb:
      "Health, life, motor, travel, and business in one elegant home. Renewals, claims, and nominees — managed with a tap. Never lose a policy in a paper drawer again.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <rect
          x="5"
          y="6"
          width="22"
          height="14"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M9 24h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M10 12h5M10 16h8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
    metric: "5",
    metricLabel: "Products, one app",
  },
];

export function Why() {
  return (
    <section id="why" className="relative py-16 sm:py-24 lg:py-32 bg-canvas">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px hairline"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Insurance Bazaar"
          title={
            <>
              Built around{" "}
              <span className="text-muted/70">three quiet promises.</span>
            </>
          }
          description="The insurance industry has spent decades earning skepticism. We're spending the next one earning back trust — one elegant interaction at a time."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {ITEMS.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.08,
              }}
              className="group relative rounded-[24px] sm:rounded-[28px] bg-white border border-black/[0.05] p-6 sm:p-8 lift hover:shadow-cardHover shadow-card overflow-hidden"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(0,122,255,0.18), rgba(0,122,255,0) 70%)",
                }}
              />

              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-trust/[0.04] text-trust border border-trust/[0.06]">
                {item.icon}
              </div>

              <h3 className="mt-5 sm:mt-6 font-display text-[20px] sm:text-[22px] tracking-tight text-trust">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-muted">
                {item.blurb}
              </p>

              <div className="mt-7 sm:mt-8 flex items-end justify-between">
                <div>
                  <p className="font-display text-[32px] sm:text-[38px] leading-none tracking-tighter text-trust">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-[12.5px] uppercase tracking-[0.16em] text-muted">
                    {item.metricLabel}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-black/[0.06] text-trust/70 group-hover:text-accent group-hover:border-accent/40 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
