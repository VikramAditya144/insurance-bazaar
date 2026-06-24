"use client";

import { motion } from "framer-motion";
import { forwardRef } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
  href?: string;
  arrow?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
};

export const Button = forwardRef<HTMLAnchorElement, Props>(function Button(
  {
    variant = "primary",
    size = "md",
    className,
    children,
    href = "#",
    arrow = true,
    onClick,
    ariaLabel,
  },
  ref,
) {
  const base =
    "group relative inline-flex items-center justify-center gap-1.5 rounded-full font-medium tracking-tight transition-[transform,box-shadow,background-color,color] duration-300 will-change-transform focus-ring";
  const sizes = {
    md: "h-11 px-5 text-[14px]",
    lg: "h-[52px] px-7 text-[15px]",
  };

  const variants: Record<Variant, string> = {
    primary:
      "bg-trust text-white shadow-pill hover:shadow-[0_18px_44px_-14px_rgba(0,122,255,0.55)] hover:-translate-y-[1px]",
    secondary:
      "bg-white text-trust border border-black/[0.08] shadow-soft hover:shadow-card hover:-translate-y-[1px]",
    ghost:
      "bg-transparent text-trust hover:bg-black/[0.04]",
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.985 }}
      className={clsx(base, sizes[size], variants[variant], className)}
    >
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/15 to-transparent opacity-80"
        />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative transition-transform duration-300 group-hover:translate-x-0.5"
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
      )}
    </motion.a>
  );
});
