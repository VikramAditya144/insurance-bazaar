"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { CrystalShield } from "@/components/CrystalShield";

const TRUST = [
  "Zero Spam Calls",
  "Best Price Guarantee",
  "Trusted Insurance Partners",
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-24 lg:pb-28"
    >
      {/* Page background wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, #F1F6FF 0%, #FFFFFF 60%, #FFFFFF 100%)",
        }}
      />
      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,37,64,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,37,64,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(70% 50% at 50% 0%, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(70% 50% at 50% 0%, black 30%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-black/[0.06] px-3.5 py-1.5 shadow-soft"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-success/40 animate-ping" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              <span className="text-[12.5px] tracking-tight text-trust/80">
                The trusted insurance marketplace
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.05,
              }}
              className="mt-6 font-display text-[38px] xs:text-[44px] sm:text-[60px] lg:text-[80px] leading-[1] sm:leading-[0.98] tracking-tightest text-trust"
            >
              Insurance{" "}
              <span className="text-gradient-trust">made&nbsp;beautifully</span>{" "}
              simple.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.18,
              }}
              className="mt-5 sm:mt-6 max-w-xl text-[16px] sm:text-[19px] leading-relaxed text-muted"
            >
              Compare policies, find the best price, and get insured in under
              60&nbsp;seconds. Zero spam. Total transparency. One trusted home
              for every policy you own.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.28,
              }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3"
            >
              <Button
                href="#compare"
                size="lg"
                variant="primary"
                className="w-full sm:w-auto justify-center"
              >
                Get insured in 60 seconds
              </Button>
              <Button
                href="#compare"
                size="lg"
                variant="secondary"
                arrow={false}
                className="w-full sm:w-auto justify-center"
              >
                Compare plans
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.4,
              }}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-3"
            >
              {TRUST.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-2 text-[14px] text-trust/80"
                >
                  <CheckPill />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              <CrystalShield />
              <FloatingCards />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckPill() {
  return (
    <span
      aria-hidden
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success/12 text-success"
      style={{ background: "rgba(16,185,129,0.12)" }}
    >
      <svg viewBox="0 0 14 14" width="11" height="11" fill="none">
        <path
          d="M3 7.5l2.5 2.5L11 4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function FloatingCards() {
  return (
    <>
      {/* Top-left: Best price */}
      <motion.div
        initial={{ opacity: 0, y: 24, x: -8 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        className="hidden lg:block absolute left-[-4%] top-[12%] z-20"
      >
        <div className="glass rounded-2xl shadow-glass px-4 py-3 w-[230px] animate-float-y-slow">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-trust text-white grid place-items-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7l4 4 5-7 4 8 3-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-[11.5px] uppercase tracking-[0.14em] text-muted">
                Best price
              </p>
              <p className="text-[14px] font-medium text-trust">
                Saved <span className="text-success">₹4,820</span> vs. base
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top-right: Zero spam */}
      <motion.div
        initial={{ opacity: 0, y: 24, x: 8 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
        className="hidden lg:block absolute right-[-2%] top-[6%] z-20"
      >
        <div className="glass rounded-2xl shadow-glass px-4 py-3 w-[240px] animate-float-y">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white text-trust border border-black/[0.06] grid place-items-center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6h16M4 12h16M4 18h10"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M20 4L4 20"
                  stroke="#EF4444"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-[11.5px] uppercase tracking-[0.14em] text-muted">
                Zero spam
              </p>
              <p className="text-[14px] font-medium text-trust">
                0 sales calls last 30 days
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom-right: 60 seconds */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
        className="hidden lg:block absolute right-[2%] bottom-[10%] z-20"
      >
        <div className="glass rounded-2xl shadow-glass px-4 py-3 w-[220px] animate-float-y-slow">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-accent text-white grid place-items-center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="13" r="8" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 9v4l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M9 3h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-[11.5px] uppercase tracking-[0.14em] text-muted">
                Insured in
              </p>
              <p className="text-[14px] font-medium text-trust">
                57 seconds, on average
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom-left: Certified */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
        className="hidden lg:block absolute left-[2%] bottom-[6%] z-20"
      >
        <div className="glass rounded-2xl shadow-glass px-4 py-3 w-[210px] animate-float-y">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-trust text-white grid place-items-center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-[11.5px] uppercase tracking-[0.14em] text-muted">
                Certified
              </p>
              <p className="text-[14px] font-medium text-trust">
                IRDAI-licensed partners
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
