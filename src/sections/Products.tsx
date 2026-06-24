"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

type ProductKey = "health" | "life" | "motor" | "travel" | "business";

type Product = {
  key: ProductKey;
  label: string;
  headline: string;
  blurb: string;
  span: string;
  tone: "light" | "dark" | "tint";
  pill: string;
  stats: { value: string; label: string }[];
  chips?: string[];
};

const PRODUCTS: Product[] = [
  {
    key: "health",
    label: "Health",
    headline: "Care, without compromise.",
    blurb:
      "Family floaters, OPD, critical illness, and maternity — covered with cashless ease.",
    span: "lg:col-span-7",
    tone: "tint",
    pill: "Most popular",
    stats: [
      { value: "8,200+", label: "Cashless hospitals" },
      { value: "1-tap", label: "Claim filing" },
      { value: "24×7", label: "Care concierge" },
    ],
    chips: ["No room-rent cap", "Day-1 OPD", "Maternity", "Restoration"],
  },
  {
    key: "life",
    label: "Life",
    headline: "Protection that outlives you.",
    blurb:
      "Pure term cover with riders that matter — disability, critical illness, premium waiver.",
    span: "lg:col-span-5",
    tone: "dark",
    pill: "Tax-saving",
    stats: [
      { value: "₹1Cr", label: "Cover from ₹612/mo" },
      { value: "98.4%", label: "Claim settlement" },
    ],
    chips: ["Term · ROP", "Spouse cover", "Step-up"],
  },
  {
    key: "motor",
    label: "Motor",
    headline: "Every road, covered.",
    blurb:
      "Comprehensive, zero-dep, and pay-as-you-drive — for the everyday and the long haul.",
    span: "lg:col-span-4",
    tone: "light",
    pill: "Renew in 30s",
    stats: [
      { value: "6,400+", label: "Network garages" },
      { value: "1 hr", label: "Claim TAT" },
    ],
  },
  {
    key: "travel",
    label: "Travel",
    headline: "Wander, calmly.",
    blurb:
      "Schengen-ready cover with $2M medical, baggage, cancellation, and a 24×7 concierge.",
    span: "lg:col-span-4",
    tone: "light",
    pill: "Visa-ready",
    stats: [
      { value: "$2M", label: "Medical cover" },
      { value: "190+", label: "Countries" },
    ],
  },
  {
    key: "business",
    label: "Business",
    headline: "Quietly resilient.",
    blurb:
      "GL, property, cyber, D&O. Built for founders who'd rather build than worry.",
    span: "lg:col-span-4",
    tone: "light",
    pill: "For founders",
    stats: [
      { value: "₹20Cr", label: "Cover ceiling" },
      { value: "Cyber", label: "Add-ons" },
    ],
  },
];

export function Products() {
  return (
    <section id="products" className="relative py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Products"
          title={
            <>
              Five policies.{" "}
              <span className="text-muted/70">One peaceful home.</span>
            </>
          }
          description="Designed to be understood in 30 seconds. Designed to protect you for the next 30 years."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.key} product={p} index={i} />
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4 rounded-2xl sm:rounded-3xl bg-canvas border border-black/[0.05] px-5 sm:px-8 py-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="h-10 w-10 rounded-2xl bg-white border border-black/[0.06] grid place-items-center text-trust"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <p className="text-[14px] font-medium text-trust">
                Not sure where to start?
              </p>
              <p className="text-[13px] text-muted">
                A 90-second profile and we&apos;ll recommend a calm starting set.
              </p>
            </div>
          </div>
          <Button href="#compare" size="md" variant="primary">
            Help me decide
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const tone = {
    light:
      "bg-white border-black/[0.05] text-trust shadow-card hover:shadow-cardHover",
    tint: "bg-gradient-to-br from-[#EEF4FF] via-white to-white border-black/[0.05] text-trust shadow-card hover:shadow-cardHover",
    dark: "bg-trust text-white border-white/10 shadow-card hover:shadow-cardHover",
  }[product.tone];

  const isDark = product.tone === "dark";
  const isWide = product.span.includes("col-span-7");

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.05,
      }}
      className={`group relative col-span-1 ${product.span} rounded-[28px] border overflow-hidden lift ${tone}`}
    >
      <div
        className={`relative h-full min-h-[360px] grid ${
          isWide ? "grid-cols-1 md:grid-cols-12" : "grid-rows-[1fr_auto]"
        }`}
      >
        {/* Copy */}
        <div
          className={`relative p-6 sm:p-8 lg:p-9 flex flex-col ${
            isWide ? "md:col-span-7" : ""
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] tracking-tight ${
                isDark
                  ? "bg-white/10 text-white border border-white/10"
                  : "bg-white text-trust border border-black/[0.06] shadow-soft"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {product.pill}
            </span>

            <span
              className={`inline-flex items-center gap-2 text-[12.5px] uppercase tracking-[0.18em] ${
                isDark ? "text-white/65" : "text-muted"
              }`}
            >
              <ProductMark kind={product.key} tone={isDark ? "dark" : "light"} />
              {product.label}
            </span>
          </div>

          <h3
            className={`mt-5 sm:mt-6 font-display tracking-tightest leading-[1.05] ${
              isWide
                ? "text-[28px] sm:text-[36px] lg:text-[40px]"
                : "text-[24px] sm:text-[28px] lg:text-[30px]"
            }`}
          >
            {product.headline}
          </h3>
          <p
            className={`mt-3 max-w-md text-[15px] leading-relaxed ${
              isDark ? "text-white/70" : "text-muted"
            }`}
          >
            {product.blurb}
          </p>

          {/* Feature chips on the wide & dark cards */}
          {product.chips && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {product.chips.map((c) => (
                <li
                  key={c}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] tracking-tight ${
                    isDark
                      ? "bg-white/[0.06] text-white/85 border border-white/10"
                      : "bg-white text-trust/85 border border-black/[0.06]"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full ${
                      isDark ? "bg-success" : "bg-success"
                    }`}
                  />
                  {c}
                </li>
              ))}
            </ul>
          )}

          {/* Stats row */}
          <dl
            className={`mt-5 sm:mt-6 grid ${
              product.stats.length === 3
                ? "grid-cols-3 gap-2 sm:gap-3"
                : "grid-cols-2 gap-3"
            }`}
          >
            {product.stats.map((s) => (
              <div
                key={s.label}
                className={`rounded-xl sm:rounded-2xl px-2.5 sm:px-3 py-2.5 sm:py-3 border ${
                  isDark
                    ? "bg-white/[0.04] border-white/10"
                    : "bg-canvas border-black/[0.05]"
                }`}
              >
                <dt
                  className={`font-display text-[16px] sm:text-[20px] leading-none tracking-tighter ${
                    isDark ? "text-white" : "text-trust"
                  }`}
                >
                  {s.value}
                </dt>
                <dd
                  className={`mt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] ${
                    isDark ? "text-white/55" : "text-muted"
                  }`}
                >
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto pt-6 sm:pt-7 flex flex-wrap items-center gap-3 justify-between">
            <a
              href="#"
              className={`inline-flex items-center gap-1.5 text-[13px] sm:text-[13.5px] font-medium tracking-tight transition-colors ${
                isDark
                  ? "text-white hover:text-accent"
                  : "text-trust hover:text-accent"
              }`}
            >
              Explore {product.label.toLowerCase()}
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path
                  d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#"
              className={`inline-flex items-center gap-1 rounded-full px-3 h-8 text-[12px] tracking-tight transition-colors ${
                isDark
                  ? "bg-white text-trust hover:bg-white/90"
                  : "bg-trust text-white hover:bg-trust/90"
              }`}
            >
              Get a quote
            </a>
          </div>
        </div>

        {/* Art */}
        <div
          className={`relative ${
            isWide
              ? "md:col-span-5 hidden md:block"
              : "px-7 sm:px-9 pb-7 sm:pb-9"
          }`}
        >
          <div
            className={`relative w-full ${
              isWide ? "h-full min-h-[300px]" : "h-32 sm:h-36"
            } overflow-hidden ${isWide ? "" : "rounded-2xl"}`}
          >
            <ProductArt kind={product.key} tone={product.tone} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* --------------------------- Product mark (chip icon) --------------------------- */

function ProductMark({
  kind,
  tone,
}: {
  kind: ProductKey;
  tone: "light" | "dark";
}) {
  const cls =
    tone === "dark"
      ? "h-6 w-6 rounded-md bg-white/10 border border-white/10 text-white"
      : "h-6 w-6 rounded-md bg-trust/[0.04] border border-trust/[0.08] text-trust";
  return (
    <span
      aria-hidden
      className={`inline-flex items-center justify-center ${cls}`}
    >
      <MarkSVG kind={kind} />
    </span>
  );
}

function MarkSVG({ kind }: { kind: ProductKey }) {
  const c = "currentColor";
  switch (kind) {
    case "health":
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
          <path
            d="M8 13.5C4.5 11.2 1.5 9 1.5 5.8 1.5 4 3 2.5 4.8 2.5c1.2 0 2.2.7 2.7 1.6.5-.9 1.5-1.6 2.7-1.6 1.8 0 3.3 1.5 3.3 3.3 0 3.2-3 5.4-6.5 7.7Z"
            stroke={c}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "life":
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
          <path
            d="M8 1.5l5 1.8v4c0 3.3-2.1 5.5-5 6.2-2.9-.7-5-2.9-5-6.2v-4L8 1.5Z"
            stroke={c}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M5.8 8l1.5 1.5L10.5 6"
            stroke={c}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "motor":
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
          <path
            d="M2 10v-1l1.2-2.8A1.5 1.5 0 0 1 4.6 5.3h6.8c.6 0 1.2.4 1.4 1l1.2 2.7V10"
            stroke={c}
            strokeWidth="1.3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <rect
            x="1.5"
            y="10"
            width="13"
            height="2.2"
            rx="1.1"
            stroke={c}
            strokeWidth="1.3"
          />
          <circle cx="4.2" cy="12.2" r="1.1" fill={c} />
          <circle cx="11.8" cy="12.2" r="1.1" fill={c} />
        </svg>
      );
    case "travel":
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
          <path
            d="M2.5 9.5l2.5-.4 2 2 4-1.1 3.5-1c.6-.2 1 .3.7.8L13 12c-.2.3-.5.5-.9.5l-9 .5-.6-3.5Z"
            stroke={c}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M6 9l1-5 1.6-.4 1.4 4"
            stroke={c}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "business":
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
          <rect
            x="2.5"
            y="4"
            width="11"
            height="9.5"
            rx="1.2"
            stroke={c}
            strokeWidth="1.3"
          />
          <path
            d="M6 4V2.8c0-.4.3-.8.8-.8h2.4c.5 0 .8.4.8.8V4"
            stroke={c}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M2.5 8.5h11"
            stroke={c}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/* ------------------------------- Product art ------------------------------ */

function ProductArt({
  kind,
  tone,
}: {
  kind: ProductKey;
  tone: "light" | "dark" | "tint";
}) {
  const bgWash =
    tone === "dark"
      ? "radial-gradient(60% 60% at 60% 50%, rgba(0,122,255,0.35), rgba(0,122,255,0) 70%)"
      : "radial-gradient(60% 60% at 60% 50%, rgba(0,122,255,0.16), rgba(0,122,255,0) 70%)";

  return (
    <div className="absolute inset-0">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: bgWash }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[78%] aspect-square transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          {kind === "health" && <HealthArt />}
          {kind === "life" && <LifeArt />}
          {kind === "motor" && <MotorArt />}
          {kind === "travel" && <TravelArt />}
          {kind === "business" && <BusinessArt />}
        </div>
      </div>
    </div>
  );
}

function HealthArt() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full">
      <defs>
        <linearGradient id="h-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6F1FF" />
        </linearGradient>
        <linearGradient id="h-mark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A2540" />
          <stop offset="100%" stopColor="#007AFF" />
        </linearGradient>
      </defs>
      <g transform="translate(40,40)">
        <rect
          x="0"
          y="0"
          width="200"
          height="200"
          rx="36"
          fill="url(#h-card)"
          stroke="rgba(10,37,64,0.08)"
        />
        <rect
          x="22"
          y="22"
          width="60"
          height="10"
          rx="5"
          fill="rgba(10,37,64,0.18)"
        />
        <rect
          x="22"
          y="38"
          width="40"
          height="8"
          rx="4"
          fill="rgba(10,37,64,0.10)"
        />
        <path
          d="M100 158c-30-20-58-40-58-72 0-16 12-26 26-26 12 0 22 8 26 18 4-10 14-18 26-18 14 0 26 10 26 26 0 32-28 52-46 72Z"
          fill="url(#h-mark)"
        />
        <path
          d="M100 158c-30-20-58-40-58-72 0-16 12-26 26-26 12 0 22 8 26 18"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="1.3"
        />
      </g>
    </svg>
  );
}

function LifeArt() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full">
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1.1"
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx="140" cy="140" r={28 + i * 16} />
        ))}
      </g>
      <circle cx="140" cy="140" r="28" fill="#FFFFFF" />
      <path
        d="M127 140l9 9 17-18"
        stroke="#0A2540"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function MotorArt() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full">
      <defs>
        <linearGradient id="m-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A2540" />
          <stop offset="100%" stopColor="#1B3D63" />
        </linearGradient>
      </defs>
      <g transform="translate(28,40)">
        <ellipse
          cx="112"
          cy="118"
          rx="118"
          ry="6"
          fill="rgba(10,37,64,0.12)"
        />
        <path
          d="M14 96L34 60c4-8 12-12 20-12h94c8 0 16 4 20 12l24 36v18a4 4 0 0 1-4 4h-12a18 18 0 1 1-36 0H68a18 18 0 1 1-36 0H18a4 4 0 0 1-4-4V96Z"
          fill="url(#m-body)"
        />
        <path
          d="M44 60c4-8 12-12 20-12h36v28H32l12-16Zm68 0c4-8 12-12 20-12h12c8 0 16 4 20 12l10 16h-62V60Z"
          fill="#FFFFFF"
          opacity="0.92"
        />
        <circle cx="50" cy="100" r="20" fill="#0A2540" />
        <circle cx="50" cy="100" r="8" fill="#FFFFFF" />
        <circle cx="160" cy="100" r="20" fill="#0A2540" />
        <circle cx="160" cy="100" r="8" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

function TravelArt() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full">
      <defs>
        <linearGradient id="t-plane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A2540" />
          <stop offset="100%" stopColor="#007AFF" />
        </linearGradient>
      </defs>
      <path
        d="M20 150 Q140 30 260 150"
        fill="none"
        stroke="#0A2540"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <circle cx="20" cy="150" r="4" fill="#0A2540" opacity="0.4" />
      <g transform="translate(150,82) rotate(-22)">
        <path
          d="M-58 0 L40 -4 L52 -18 L62 -14 L60 0 L62 14 L52 18 L40 4 Z"
          fill="url(#t-plane)"
        />
        <path
          d="M-22 0 L-30 12 L-18 12"
          fill="url(#t-plane)"
          opacity="0.6"
        />
        <circle cx="-10" cy="0" r="3" fill="#fff" opacity="0.85" />
      </g>
    </svg>
  );
}

function BusinessArt() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full">
      <defs>
        <linearGradient id="b-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A2540" />
          <stop offset="100%" stopColor="#0A2540" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g transform="translate(50,30)">
        <rect x="0" y="60" width="50" height="110" rx="6" fill="url(#b-1)" />
        <rect
          x="60"
          y="20"
          width="55"
          height="150"
          rx="6"
          fill="url(#b-1)"
          opacity="0.95"
        />
        <rect
          x="125"
          y="50"
          width="50"
          height="120"
          rx="6"
          fill="url(#b-1)"
          opacity="0.7"
        />
        <g fill="#fff" opacity="0.85">
          {[
            [10, 76],
            [24, 76],
            [38, 76],
            [10, 92],
            [24, 92],
            [38, 92],
            [10, 108],
            [24, 108],
            [38, 108],
            [70, 36],
            [84, 36],
            [98, 36],
            [70, 52],
            [84, 52],
            [98, 52],
            [70, 72],
            [84, 72],
            [98, 72],
            [135, 66],
            [149, 66],
            [163, 66],
            [135, 82],
            [149, 82],
            [163, 82],
            [135, 98],
            [149, 98],
            [163, 98],
          ].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="6" height="6" rx="1" />
          ))}
        </g>
      </g>
    </svg>
  );
}
