"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";

const PARTNERS = [
  "Aurora",
  "Meridian",
  "Northstar",
  "Caelum",
  "Solace",
  "Verity",
  "Orbis",
  "Polaris",
];

const PILLARS = [
  {
    title: "IRDAI-licensed partners",
    blurb:
      "Every insurer on the marketplace is licensed by the Insurance Regulatory and Development Authority of India.",
    chip: "Regulated",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6">
        <path
          d="M16 4l10 4v8c0 7-5 11-10 12C11 27 6 23 6 16V8l10-4Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M11 16l3 3 7-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Bank-grade security",
    blurb:
      "TLS 1.3, AES-256 at rest, SOC 2 Type II in progress, and a privacy promise that's written like prose, not legalese.",
    chip: "ISO 27001 · SOC 2",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6">
        <rect
          x="6"
          y="13"
          width="20"
          height="14"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M10 13V9a6 6 0 1 1 12 0v4"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="16" cy="20" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Claims, side by side",
    blurb:
      "We show real settlement ratios, average claim turnaround, and customer disputes — pulled directly from public filings.",
    chip: "Live ratios",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6">
        <path
          d="M6 24V10M12 24V14M18 24V8M24 24V16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M5 28h22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Transparent recommendations",
    blurb:
      "No paid placements. Ever. Our recommendation engine is auditable — and we publish what we earn from each policy sold.",
    chip: "Open ranking",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M16 8v9l5 3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function Trust() {
  return (
    <section
      id="trust"
      className="relative py-16 sm:py-24 lg:py-32 bg-trust text-white overflow-hidden"
    >
      {/* Subtle aurora */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-70 pointer-events-none"
      >
        <div
          className="absolute -top-32 left-1/4 h-[60vh] w-[60vw] rounded-full aurora-blob"
          style={{
            background:
              "radial-gradient(closest-side, rgba(0,122,255,0.35), rgba(0,122,255,0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 right-1/4 h-[55vh] w-[55vw] rounded-full aurora-blob"
          style={{
            background:
              "radial-gradient(closest-side, rgba(16,185,129,0.25), rgba(16,185,129,0) 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-[12.5px] font-medium tracking-[0.18em] uppercase text-accent"
          >
            Trust Architecture
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-[34px] sm:text-[52px] lg:text-[64px] leading-[1.04] sm:leading-[1.02] tracking-tightest"
          >
            Trust isn't a badge.
            <br />
            <span className="text-white/60">It's how we build.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-5 text-[17px] sm:text-[19px] leading-relaxed text-white/70"
          >
            Four pillars hold the marketplace up. They're audited, regulated,
            and visible from every screen of the product.
          </motion.p>
        </div>

        {/* Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.06,
              }}
              className="relative rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-6 lift hover:bg-white/[0.07]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] tracking-tight">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                {p.chip}
              </span>
              <div className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.08] text-white">
                {p.icon}
              </div>
              <h3 className="mt-5 font-display text-[18px] tracking-tight">
                {p.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                {p.blurb}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {[
            ["28+", "Licensed partners"],
            ["98.2%", "Claim settlement"],
            ["3.4 hr", "Avg. claim TAT"],
            ["2.1M+", "Policies managed"],
          ].map(([metric, label]) => (
            <div
              key={label}
              className="bg-trust/95 px-4 sm:px-6 py-6 sm:py-7 text-center"
            >
              <p className="font-display text-[28px] sm:text-[40px] leading-none tracking-tighter">
                {metric}
              </p>
              <p className="mt-2 text-[11px] sm:text-[12.5px] uppercase tracking-[0.16em] text-white/60">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Partner marquee */}
        <div className="mt-12">
          <p className="text-center text-[12px] uppercase tracking-[0.22em] text-white/50">
            Insurance partners
          </p>
          <div
            className="mt-6 relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div className="marquee-track flex gap-12 whitespace-nowrap will-change-transform">
              {[...PARTNERS, ...PARTNERS].map((p, i) => (
                <span
                  key={`${p}-${i}`}
                  className="font-display text-[26px] sm:text-[32px] tracking-tight text-white/40 hover:text-white/80 transition-colors"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
