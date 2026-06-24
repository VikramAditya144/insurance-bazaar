"use client";

import { motion } from "framer-motion";
import { Logo } from "@/components/Logo";

const GROUPS = [
  {
    title: "Products",
    links: [
      ["Health Insurance", "#"],
      ["Life Insurance", "#"],
      ["Motor Insurance", "#"],
      ["Travel Insurance", "#"],
      ["Business Insurance", "#"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "#"],
      ["Press", "#"],
      ["Careers", "#"],
      ["Partners", "#"],
      ["Contact", "#"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Help center", "#"],
      ["Claims guide", "#"],
      ["Glossary", "#"],
      ["Blog", "#"],
      ["Status", "#"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "#"],
      ["Terms", "#"],
      ["Disclosures", "#"],
      ["IRDAI registration", "#"],
      ["Grievance redressal", "#"],
    ],
  },
];

const CERTS = [
  "IRDAI Licensed",
  "ISO 27001",
  "SOC 2 Type II",
  "PCI-DSS",
];

export function Footer() {
  return (
    <footer className="relative bg-white border-t border-black/[0.06]">
      {/* Pre-footer brand statement */}
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 80% at 50% 0%, #F3F7FF 0%, #FFFFFF 70%)",
          }}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 sm:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-7">
              <Logo />
              <p className="mt-6 font-display text-[24px] sm:text-[32px] lg:text-[36px] leading-[1.15] sm:leading-[1.1] tracking-tightest text-trust max-w-2xl">
                Insurance should feel{" "}
                <span className="text-muted/70">calm, clear, and quiet.</span>
              </p>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
                We&apos;re building the trusted home for every policy you own —
                health, life, motor, travel, and business. No spam. No
                upselling. Just the right cover, designed beautifully.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {CERTS.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.06] shadow-soft px-3 py-1.5 text-[12px] tracking-tight text-trust/85"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              {/* Newsletter card */}
              <div className="rounded-2xl sm:rounded-3xl bg-white border border-black/[0.06] shadow-card p-5 sm:p-7">
                <p className="text-[12px] uppercase tracking-[0.18em] text-accent">
                  Quiet newsletter
                </p>
                <h3 className="mt-2 font-display text-[20px] tracking-tight text-trust">
                  One short letter, every month.
                </h3>
                <p className="mt-1.5 text-[13px] text-muted">
                  Renewal nudges, transparent policy news, the occasional
                  beautifully-typed essay. Unsubscribe in one click.
                </p>

                <form
                  className="mt-5"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <label htmlFor="newsletter" className="sr-only">
                    Email address
                  </label>
                  <div className="relative">
                    <input
                      id="newsletter"
                      type="email"
                      required
                      placeholder="you@elsewhere.com"
                      className="w-full h-12 rounded-full bg-canvas border border-black/[0.06] pl-4 pr-[110px] sm:pr-32 text-[13.5px] sm:text-[14px] text-trust placeholder:text-muted/70 focus:outline-none focus:border-accent/40 focus:ring-4 focus:ring-accent/10 transition-all"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 top-1.5 h-9 px-3.5 sm:px-4 rounded-full bg-trust text-white text-[12.5px] sm:text-[13px] font-medium hover:shadow-pill transition-shadow"
                    >
                      Subscribe
                    </button>
                  </div>
                </form>

                {/* App store rail */}
                <div className="mt-6 pt-6 border-t border-black/[0.06]">
                  <p className="text-[12px] uppercase tracking-[0.18em] text-muted">
                    Get the app
                  </p>
                  <div className="mt-3 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2.5">
                    <AppBadge store="apple" />
                    <AppBadge store="google" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hairline" />

      {/* Link columns */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-6 sm:gap-8 lg:gap-10">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h4 className="text-[12px] uppercase tracking-[0.18em] text-trust/55">
                {g.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {g.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-1.5 text-[14px] text-trust/85 hover:text-accent transition-colors"
                    >
                      <span className="relative">
                        {label}
                        <span
                          aria-hidden
                          className="absolute -bottom-0.5 left-0 h-px w-full bg-accent scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="hairline" />

      {/* Bottom bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7">
        <div className="flex flex-wrap items-center justify-between gap-y-5 gap-x-6">
          <p className="text-[13px] text-muted">
            © {new Date().getFullYear()} Insurance Bazaar. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-success/40 animate-ping" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              All systems operational
            </span>
            <LanguagePicker />
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-3 w-3 text-accent" />
              Made with care in India
            </span>
          </div>

          <div className="flex items-center gap-2">
            {["x", "in", "ig", "yt"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={`Insurance Bazaar on ${s}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-black/[0.06] shadow-soft text-trust/70 hover:text-trust hover:border-trust/30 hover:-translate-y-px transition-all"
              >
                <SocialIcon kind={s as SocialKind} />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-[11.5px] leading-relaxed text-muted/80 max-w-4xl">
          Insurance Bazaar is a registered insurance web aggregator. Products
          are offered through IRDAI-licensed insurers. Insurance is the subject
          matter of solicitation. The information on this site is for general
          guidance and is not a substitute for the policy terms and conditions
          of the issuing insurer.
        </p>
      </div>
    </footer>
  );
}

function AppBadge({ store }: { store: "apple" | "google" }) {
  const Icon = store === "apple" ? AppleIcon : PlayIcon;
  const top = store === "apple" ? "Download on the" : "Get it on";
  const bottom = store === "apple" ? "App Store" : "Google Play";
  return (
    <a
      href="#"
      className="group flex items-center gap-3 rounded-2xl bg-trust text-white px-3.5 py-2.5 hover:shadow-pill hover:-translate-y-px transition-all"
      aria-label={`${top} ${bottom}`}
    >
      <Icon className="h-6 w-6 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] tracking-wide text-white/65">{top}</span>
        <span className="text-[13px] font-medium tracking-tight">
          {bottom}
        </span>
      </span>
    </a>
  );
}

function LanguagePicker() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas border border-black/[0.06] px-2.5 py-1">
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
      English (IN)
      <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
        <path
          d="M3 5l4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 13.5C4.5 11.2 1.5 9 1.5 5.8 1.5 4 3 2.5 4.8 2.5c1.2 0 2.2.7 2.7 1.6.5-.9 1.5-1.6 2.7-1.6 1.8 0 3.3 1.5 3.3 3.3 0 3.2-3 5.4-6.5 7.7Z" />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.05 12.04c-.03-3.1 2.53-4.6 2.65-4.67-1.45-2.12-3.7-2.41-4.5-2.44-1.92-.2-3.74 1.13-4.71 1.13-.97 0-2.46-1.1-4.04-1.07-2.08.03-4 1.21-5.07 3.06-2.17 3.77-.55 9.34 1.55 12.4 1.03 1.5 2.25 3.18 3.86 3.12 1.55-.06 2.13-1 4-1s2.4 1 4.05.97c1.68-.03 2.73-1.53 3.75-3.03 1.18-1.74 1.67-3.42 1.7-3.51-.04-.02-3.26-1.25-3.24-4.96Z M14.45 4.13c.85-1.03 1.43-2.46 1.27-3.88-1.23.05-2.72.82-3.6 1.85-.79.91-1.48 2.37-1.3 3.77 1.38.1 2.78-.7 3.63-1.74Z" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M3.6 2.3c-.4.3-.6.8-.6 1.5v16.4c0 .7.2 1.2.6 1.5l9.4-9.7-9.4-9.7Z" />
      <path d="M14 12.5l-9.6 9.9c.3.2.7.3 1.2.1l11.2-6.5-2.8-3.5Z" opacity="0.85" />
      <path d="M14 11.5l2.8-3.5L5.6 1.5C5.1 1.3 4.7 1.4 4.4 1.6L14 11.5Z" opacity="0.7" />
      <path d="M19.7 10.3l-2.9-1.7-3.1 3.4 3.1 3.4 2.9-1.7c1.1-.6 1.1-2.4 0-3.4Z" opacity="0.95" />
    </svg>
  );
}

type SocialKind = "x" | "in" | "ig" | "yt";

function SocialIcon({ kind }: { kind: SocialKind }) {
  const common = { width: 14, height: 14, fill: "none" };
  switch (kind) {
    case "x":
      return (
        <svg {...common} viewBox="0 0 24 24" aria-hidden>
          <path
            d="M4 4l16 16M20 4L4 20"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "in":
      return (
        <svg {...common} viewBox="0 0 24 24" aria-hidden>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "ig":
      return (
        <svg {...common} viewBox="0 0 24 24" aria-hidden>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "yt":
      return (
        <svg {...common} viewBox="0 0 24 24" aria-hidden>
          <rect
            x="3"
            y="6"
            width="18"
            height="12"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M10 9.5l5 2.5-5 2.5v-5Z" fill="currentColor" />
        </svg>
      );
  }
}
