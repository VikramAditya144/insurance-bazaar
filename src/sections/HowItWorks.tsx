"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";

const STEPS = [
  {
    n: "01",
    title: "Tell us what you need.",
    blurb:
      "A few calm questions — age, dependents, vehicle, trip dates. No phone number required. No upsell tricks.",
    mock: <MockProfile />,
  },
  {
    n: "02",
    title: "Compare plans instantly.",
    blurb:
      "We rank every policy by what matters to you — coverage, network, claim speed — never by who paid us most.",
    mock: <MockCompare />,
  },
  {
    n: "03",
    title: "Get insured in 60 seconds.",
    blurb:
      "Sign with Aadhaar, pay securely, receive your policy in your inbox and on your dashboard.",
    mock: <MockInsured />,
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Three steps.{" "}
              <span className="text-muted/70">One quiet minute.</span>
            </>
          }
          description="A process that feels less like buying insurance and more like setting up a beautifully designed app."
        />

        <div
          ref={ref}
          className="relative mt-20 mx-auto max-w-5xl"
        >
          {/* Vertical rail */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-black/[0.08]" />
          <motion.div
            className="absolute left-5 sm:left-1/2 top-0 -translate-x-1/2 w-px bg-gradient-to-b from-accent to-trust origin-top"
            style={{ height: lineHeight }}
          />

          <ol className="space-y-20 sm:space-y-28">
            {STEPS.map((step, i) => (
              <Step
                key={step.n}
                index={i}
                step={step}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({
  index,
  step,
}: {
  index: number;
  step: (typeof STEPS)[number];
}) {
  const reverse = index % 2 === 1;

  return (
    <li className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-center">
      {/* Node */}
      <span
        aria-hidden
        className="absolute left-5 sm:left-1/2 top-0 -translate-x-1/2 -translate-y-1 z-10"
      >
        <span className="block h-3 w-3 rounded-full bg-trust ring-4 ring-white shadow-[0_0_0_6px_rgba(0,122,255,0.10)]" />
      </span>

      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`pl-12 sm:pl-0 ${reverse ? "sm:order-2 sm:pl-12" : "sm:pr-12 sm:text-right"}`}
      >
        <p className="text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.18em] text-accent">
          Step {step.n}
        </p>
        <h3 className="mt-2.5 sm:mt-3 font-display text-[24px] sm:text-[34px] leading-tight tracking-tightest text-trust">
          {step.title}
        </h3>
        <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-[16px] leading-relaxed text-muted max-w-md sm:inline-block">
          {step.blurb}
        </p>
      </motion.div>

      {/* Mock */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className={`pl-12 sm:pl-0 ${reverse ? "sm:order-1" : ""}`}
      >
        <div className="relative rounded-[20px] sm:rounded-[24px] bg-white border border-black/[0.06] shadow-card p-4 sm:p-5">
          <div className="absolute -inset-px rounded-[24px] pointer-events-none bg-gradient-to-b from-white/40 to-transparent" />
          <div className="relative">{step.mock}</div>
        </div>
      </motion.div>
    </li>
  );
}

function MockProfile() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[12px] text-muted">
        <span>About you</span>
        <span className="text-success">●  Live</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          ["Age", "32"],
          ["City", "Bengaluru"],
          ["Family", "2 adults · 1 kid"],
          ["Cover", "₹10L"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-xl bg-canvas px-3 py-2.5 border border-black/[0.04]"
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
              {k}
            </p>
            <p className="text-[14px] font-medium text-trust">{v}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-trust text-white px-3.5 py-3 flex items-center justify-between">
        <span className="text-[13px]">Find plans</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function MockCompare() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[12px] text-muted">
        <span>24 matching plans</span>
        <span>Sorted by fit</span>
      </div>
      {[
        ["Meridian Health", "₹1,249", true],
        ["Aurora Care", "₹1,099", false],
        ["Northstar Shield", "₹1,399", false],
      ].map(([name, price, rec]) => (
        <div
          key={name as string}
          className={`flex items-center justify-between rounded-xl px-3.5 py-3 border ${
            rec
              ? "bg-[#F4F8FF] border-accent/20"
              : "bg-canvas border-black/[0.04]"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-7 w-7 rounded-lg bg-white border border-black/[0.06] grid place-items-center text-[12px] font-semibold text-trust">
              {(name as string)[0]}
            </span>
            <div>
              <p className="text-[13.5px] font-medium text-trust">
                {name as string}
              </p>
              <p className="text-[11.5px] text-muted">
                {rec ? "Best fit · ₹10L cover" : "Solid pick · ₹10L cover"}
              </p>
            </div>
          </div>
          <p className="text-[14px] font-semibold text-trust">
            {price as string}
          </p>
        </div>
      ))}
    </div>
  );
}

function MockInsured() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-trust text-white p-5 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-12 -right-12 h-40 w-40 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(0,122,255,0.55), rgba(0,122,255,0) 70%)",
          }}
        />
        <p className="text-[11px] uppercase tracking-[0.18em] opacity-70">
          Policy
        </p>
        <p className="mt-1 font-display text-[18px] tracking-tight">
          Meridian Health · ₹10L
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 text-[12.5px]">
          <div>
            <p className="opacity-60">Member</p>
            <p className="font-medium">Aarav Mehta</p>
          </div>
          <div>
            <p className="opacity-60">Active until</p>
            <p className="font-medium">24 Jun 2027</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[13px] text-success">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success/15">
          <svg viewBox="0 0 14 14" width="10" height="10" fill="none">
            <path
              d="M3 7.5l2.5 2.5L11 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        Issued in 57 seconds. We sent it to your inbox.
      </div>
    </div>
  );
}
