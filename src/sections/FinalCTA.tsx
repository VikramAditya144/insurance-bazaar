"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/Button";

export function FinalCTA() {
  return (
    <section id="get-insured" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-trust text-white">
          {/* Aurora background */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-90 pointer-events-none"
          >
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 h-[90%] w-[80%] rounded-full aurora-blob animate-aurora-slow"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(0,122,255,0.55), rgba(0,122,255,0) 70%)",
              }}
            />
            <div
              className="absolute bottom-[-30%] right-[-10%] h-[80%] w-[60%] rounded-full aurora-blob animate-aurora-fast"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(16,185,129,0.32), rgba(16,185,129,0) 70%)",
              }}
            />
            <div
              className="absolute bottom-[-30%] left-[-10%] h-[80%] w-[60%] rounded-full aurora-blob animate-aurora-slow"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(168,200,255,0.5), rgba(168,200,255,0) 70%)",
                animationDelay: "-5s",
              }}
            />
          </div>

          {/* Grid */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(60% 80% at 50% 50%, black 30%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(60% 80% at 50% 50%, black 30%, transparent 80%)",
            }}
          />

          <div className="relative px-5 sm:px-12 lg:px-20 py-16 sm:py-24 lg:py-28 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/15 px-3.5 py-1.5 text-[12.5px] tracking-tight"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Most customers are insured in under 60 seconds
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="mt-6 mx-auto max-w-3xl font-display text-[36px] xs:text-[44px] sm:text-[60px] lg:text-[80px] leading-[1] sm:leading-[0.98] tracking-tightest"
            >
              Protection starts with
              <br />
              <span className="text-white/55">one decision.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.16 }}
              className="mt-5 sm:mt-6 mx-auto max-w-xl text-[15.5px] sm:text-[19px] text-white/65 leading-relaxed"
            >
              Find the right insurance policy in minutes, not days. We&apos;ll do
              the comparing. You decide. We&apos;ll handle the rest.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-9 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-center gap-3"
            >
              <Button
                href="#compare"
                size="lg"
                variant="primary"
                className="!bg-white !text-trust hover:!shadow-[0_18px_50px_-16px_rgba(255,255,255,0.4)] w-full sm:w-auto justify-center"
              >
                Get insured in 60 seconds
              </Button>
              <Button
                href="#products"
                size="lg"
                variant="ghost"
                arrow={false}
                className="!text-white border border-white/15 hover:!bg-white/10 w-full sm:w-auto justify-center"
              >
                Explore products
              </Button>
            </motion.div>

            {/* Tiny trust line */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-white/55">
              <span className="inline-flex items-center gap-2">
                <Dot /> IRDAI-licensed
              </span>
              <span className="inline-flex items-center gap-2">
                <Dot /> 256-bit encryption
              </span>
              <span className="inline-flex items-center gap-2">
                <Dot /> No spam, ever
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return (
    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-success" />
  );
}
