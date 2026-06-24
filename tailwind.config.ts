import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        ink: "#111827",
        muted: "#4B5563",
        accent: "#007AFF",
        trust: "#0A2540",
        canvas: "#F8FAFC",
        success: "#10B981",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
      },
      boxShadow: {
        card: "0 1px 0 rgba(17,24,39,0.04), 0 8px 28px -12px rgba(10,37,64,0.10)",
        cardHover:
          "0 1px 0 rgba(17,24,39,0.04), 0 24px 60px -20px rgba(10,37,64,0.22)",
        glass:
          "inset 0 1px 0 rgba(255,255,255,0.6), 0 12px 40px -16px rgba(10,37,64,0.18)",
        soft: "0 4px 16px -6px rgba(10,37,64,0.10)",
        pill: "0 10px 30px -10px rgba(0,122,255,0.45)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "aurora-slow": "aurora 18s ease-in-out infinite",
        "aurora-fast": "aurora 12s ease-in-out infinite",
        "float-y": "floatY 7s ease-in-out infinite",
        "float-y-slow": "floatY 11s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "spin-slow": "spin 40s linear infinite",
      },
      keyframes: {
        aurora: {
          "0%, 100%": { transform: "translate3d(0,0,0) rotate(0deg) scale(1)" },
          "50%": { transform: "translate3d(0,-2%,0) rotate(8deg) scale(1.05)" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
