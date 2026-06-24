"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";

const HERO_QUOTE = {
  body: "I bought health cover for my parents at 2 AM, half-asleep, and didn't get a single sales call after. That alone made me trust them. The dashboard is the calmest piece of insurance software I've ever seen.",
  author: "Ananya Iyer",
  role: "Product Designer · Bengaluru",
  metric: "Family Floater · ₹15L",
};

const QUOTES = [
  {
    body: "Switched our SaaS company's GL and cyber cover here. Quote arrived in minutes; the renewal flow felt like Stripe, not insurance.",
    author: "Rahul Khanna",
    role: "Founder, Hexa Labs",
    initials: "RK",
  },
  {
    body: "Found a plan ₹6,400 cheaper than my old broker — same insurer, same coverage. The 'why' was right there in plain English.",
    author: "Meera Saxena",
    role: "Cardiologist · Mumbai",
    initials: "MS",
  },
  {
    body: "Claim got assigned in 12 minutes. The app showed me a timeline. No one asked me to email twelve documents.",
    author: "Vikram Joshi",
    role: "Filmmaker · Goa",
    initials: "VJ",
  },
  {
    body: "Travel cover for a Schengen trip in two minutes, visa-ready PDF straight to email. The wife is converted.",
    author: "Aditi Rao",
    role: "Lawyer · Delhi",
    initials: "AR",
  },
];

export function Testimonials() {
  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 lg:py-32 bg-canvas overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px hairline"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Experience"
          title={
            <>
              Quiet relief,{" "}
              <span className="text-muted/70">written by customers.</span>
            </>
          }
          description="A small selection from 2.1M policyholders. We don't pay for testimonials — we earn them."
        />

        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
          {/* Hero quote */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="sm:col-span-12 lg:col-span-7 relative rounded-[24px] sm:rounded-[28px] bg-white border border-black/[0.05] shadow-card p-6 sm:p-10 lift"
          >
            <Quote className="absolute top-5 sm:top-6 left-5 sm:left-7 h-8 w-8 sm:h-10 sm:w-10 text-accent/15" />
            <blockquote className="relative font-display text-[20px] sm:text-[28px] lg:text-[30px] leading-[1.3] sm:leading-[1.25] tracking-tight text-trust">
              &ldquo;{HERO_QUOTE.body}&rdquo;
            </blockquote>

            <figcaption className="mt-6 sm:mt-8 flex items-center justify-between gap-3 sm:gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <Avatar initials="AI" tone="accent" size={44} />
                <div>
                  <p className="text-[14.5px] font-medium text-trust">
                    {HERO_QUOTE.author}
                  </p>
                  <p className="text-[12.5px] text-muted">
                    {HERO_QUOTE.role}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-trust/[0.04] text-trust px-3 py-1.5 text-[12px] tracking-tight">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                {HERO_QUOTE.metric}
              </span>
            </figcaption>
          </motion.figure>

          {/* Stat block */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.06,
            }}
            className="sm:col-span-12 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 sm:gap-5 lg:gap-6"
          >
            <div className="rounded-[24px] sm:rounded-[28px] bg-trust text-white p-6 sm:p-8 shadow-card lift relative overflow-hidden">
              <div
                aria-hidden
                className="absolute -top-10 -right-10 h-48 w-48 rounded-full"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(0,122,255,0.5), rgba(0,122,255,0) 70%)",
                }}
              />
              <p className="text-[12.5px] uppercase tracking-[0.18em] text-white/55">
                Net Promoter Score
              </p>
              <p className="mt-4 font-display text-[56px] sm:text-[68px] leading-none tracking-tighter">
                72
              </p>
              <p className="mt-3 text-[14px] text-white/65 max-w-xs">
                Industry average sits around 22. We obsess about the gap.
              </p>
            </div>

            <div className="rounded-[24px] sm:rounded-[28px] bg-white border border-black/[0.05] shadow-card p-6 sm:p-8 lift">
              <p className="text-[12.5px] uppercase tracking-[0.18em] text-accent">
                Verified reviews
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <p className="font-display text-[44px] sm:text-[52px] leading-none tracking-tighter text-trust">
                  4.9
                </p>
                <Stars />
              </div>
              <p className="mt-3 text-[14px] text-muted">
                From 38,000 customers across Google, App Store, and Play Store.
              </p>
            </div>
          </motion.div>

          {/* Quote grid */}
          {QUOTES.map((q, i) => (
            <motion.figure
              key={q.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.05 + i * 0.05,
              }}
              className="sm:col-span-6 lg:col-span-3 rounded-[20px] sm:rounded-[24px] bg-white border border-black/[0.05] shadow-card p-5 sm:p-6 lift"
            >
              <Stars small />
              <blockquote className="mt-3 text-[14.5px] leading-relaxed text-trust/85">
                &ldquo;{q.body}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Avatar initials={q.initials} tone="muted" size={36} />
                <div className="leading-tight">
                  <p className="text-[13.5px] font-medium text-trust">
                    {q.author}
                  </p>
                  <p className="text-[12px] text-muted">{q.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d="M14 8c-5 2-8 7-8 13v11h11V20h-6c0-3 2-6 5-8l-2-4Zm17 0c-5 2-8 7-8 13v11h11V20h-6c0-3 2-6 5-8l-2-4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Avatar({
  initials,
  tone,
  size,
}: {
  initials: string;
  tone: "accent" | "muted";
  size: number;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white font-medium`}
      style={{
        width: size,
        height: size,
        background:
          tone === "accent"
            ? "linear-gradient(135deg,#0A2540,#007AFF)"
            : "linear-gradient(135deg,#4B5563,#0A2540)",
        fontSize: size * 0.36,
      }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

function Stars({ small }: { small?: boolean }) {
  return (
    <span className="inline-flex gap-0.5 text-accent" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={small ? 12 : 16}
          height={small ? 12 : 16}
          viewBox="0 0 14 14"
          fill="currentColor"
        >
          <path d="M7 1l1.6 4 4.4.4-3.3 3 1 4.3L7 10.6l-3.7 2.1 1-4.3L1 5.4l4.4-.4L7 1Z" />
        </svg>
      ))}
    </span>
  );
}
