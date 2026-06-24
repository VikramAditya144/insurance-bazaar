"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Crystal Shield + Safety Aurora.
 * Custom-built SVG centerpiece. Floats, refracts, and is wrapped by a
 * slow-moving aurora — meant to feel like protection, not decoration.
 */
export function CrystalShield() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[560px]"
    >
      {/* Aurora — flowing color fields behind the shield */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <div
            className="aurora-blob absolute -top-10 left-1/2 -translate-x-1/2 h-[68%] w-[78%] rounded-full animate-aurora-slow"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, rgba(0,122,255,0.50) 0%, rgba(0,122,255,0) 70%)",
            }}
          />
          <div
            className="aurora-blob absolute top-[18%] left-[6%] h-[55%] w-[55%] rounded-full animate-aurora-fast"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, rgba(16,185,129,0.42) 0%, rgba(16,185,129,0) 70%)",
              animationDelay: "-3s",
            }}
          />
          <div
            className="aurora-blob absolute top-[12%] right-[4%] h-[58%] w-[58%] rounded-full animate-aurora-slow"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, rgba(168,200,255,0.55) 0%, rgba(168,200,255,0) 70%)",
              animationDelay: "-7s",
            }}
          />
          <div
            className="aurora-blob absolute bottom-[6%] left-1/2 -translate-x-1/2 h-[45%] w-[80%] rounded-full animate-aurora-fast"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, rgba(10,37,64,0.30) 0%, rgba(10,37,64,0) 70%)",
              animationDelay: "-5s",
            }}
          />
        </motion.div>
      </div>

      {/* Concentric soft halos */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: "92%",
            height: "92%",
            background:
              "radial-gradient(closest-side, rgba(255,255,255,0.0) 60%, rgba(255,255,255,0.6) 72%, rgba(255,255,255,0) 75%)",
          }}
        />
        <div
          className="absolute rounded-full shield-conic animate-spin-slow"
          style={{
            width: "78%",
            height: "78%",
            opacity: 0.5,
            maskImage:
              "radial-gradient(closest-side, transparent 64%, black 66%, black 70%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(closest-side, transparent 64%, black 66%, black 70%, transparent 72%)",
          }}
        />
      </div>

      {/* The Crystal Shield */}
      <motion.div
        initial={{ y: 16, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -10, 0],
                  rotateZ: [0, 0.6, 0],
                }
          }
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="relative"
          style={{ width: "62%", aspectRatio: "1 / 1.12" }}
        >
          <ShieldSVG />
        </motion.div>
      </motion.div>

      {/* Specular highlights */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(40% 25% at 50% 18%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
    </div>
  );
}

function ShieldSVG() {
  return (
    <svg
      viewBox="0 0 400 448"
      className="h-full w-full drop-shadow-[0_30px_60px_rgba(10,37,64,0.18)]"
      role="img"
      aria-label="Crystal shield"
    >
      <defs>
        {/* Glass body */}
        <linearGradient id="cs-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#E6F1FF" stopOpacity="0.82" />
          <stop offset="65%" stopColor="#CFE3FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#A8C8FF" stopOpacity="0.35" />
        </linearGradient>
        {/* Inner refraction */}
        <linearGradient id="cs-refract" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7FB1FF" stopOpacity="0" />
        </linearGradient>
        {/* Accent rim */}
        <linearGradient id="cs-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#7FB1FF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0A2540" stopOpacity="0.7" />
        </linearGradient>
        {/* Check */}
        <linearGradient id="cs-check" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A2540" />
          <stop offset="100%" stopColor="#007AFF" />
        </linearGradient>

        {/* Filters */}
        <filter id="cs-inner" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer rim (slightly larger silhouette) */}
      <path
        d="M200 8 36 64v124c0 110 70 200 164 248 94-48 164-138 164-248V64L200 8Z"
        fill="url(#cs-rim)"
        opacity="0.75"
      />

      {/* Glass body */}
      <path
        d="M200 22 50 73v117c0 102 65 186 150 230 85-44 150-128 150-230V73L200 22Z"
        fill="url(#cs-glass)"
      />

      {/* Inner refraction highlight */}
      <path
        d="M200 22 50 73v117c0 102 65 186 150 230 85-44 150-128 150-230V73L200 22Z"
        fill="url(#cs-refract)"
        opacity="0.55"
      />

      {/* Glossy top sweep */}
      <path
        d="M64 84c40-20 84-32 136-40 52 8 96 20 136 40-14 70-78 92-136 96-58-4-122-26-136-96Z"
        fill="#FFFFFF"
        opacity="0.55"
      />

      {/* Soft inner shadow ring */}
      <path
        d="M200 38 64 86v104c0 92 56 170 136 210 80-40 136-118 136-210V86L200 38Z"
        fill="none"
        stroke="rgba(10,37,64,0.10)"
        strokeWidth="1"
      />

      {/* Etched facet lines */}
      <g stroke="rgba(10,37,64,0.10)" strokeWidth="1" fill="none">
        <path d="M200 22 L200 420" />
        <path d="M50 73 L350 73" />
        <path d="M75 200 C 130 230, 270 230, 325 200" />
      </g>

      {/* The check — emblem of protection confirmed */}
      <g filter="url(#cs-inner)">
        <circle cx="200" cy="208" r="56" fill="#FFFFFF" opacity="0.85" />
        <circle
          cx="200"
          cy="208"
          r="56"
          fill="none"
          stroke="rgba(10,37,64,0.08)"
        />
        <path
          d="M173 210l18 18 38-40"
          stroke="url(#cs-check)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Bottom subtle shadow */}
      <ellipse
        cx="200"
        cy="430"
        rx="120"
        ry="8"
        fill="rgba(10,37,64,0.10)"
      />
    </svg>
  );
}
