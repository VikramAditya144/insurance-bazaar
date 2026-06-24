"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Logo } from "./Logo";
import { Button } from "./Button";

const NAV = [
  { label: "Products", href: "#products" },
  { label: "Compare", href: "#compare" },
  { label: "Why us", href: "#why" },
  { label: "How it works", href: "#how" },
  { label: "Trust", href: "#trust" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <div
          className={clsx(
            "relative flex items-center justify-between h-14 rounded-full px-3 sm:px-4 transition-all duration-500",
            scrolled
              ? "bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-card"
              : "bg-white/30 backdrop-blur-md border border-white/30",
          )}
        >
          <a
            href="#"
            className="pl-1.5 sm:pl-2 focus-ring rounded-full"
            aria-label="Insurance Bazaar home"
          >
            <Logo />
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[13.5px] text-trust/80 hover:text-trust hover:bg-black/[0.04] transition-colors focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#"
              className="hidden sm:inline-flex h-9 items-center rounded-full px-3.5 text-[13.5px] text-trust/80 hover:text-trust hover:bg-black/[0.04] transition-colors focus-ring"
            >
              Sign in
            </a>
            <Button href="#hero" size="md" arrow={false} className="hidden sm:inline-flex">
              Get insured
            </Button>
            <button
              type="button"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 border border-black/[0.06] text-trust focus-ring"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"}
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <motion.div
          initial={false}
          animate={{
            height: open ? "auto" : 0,
            opacity: open ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden overflow-hidden"
        >
          <div className="mt-2 rounded-3xl bg-white/85 backdrop-blur-xl border border-black/[0.06] shadow-card p-3">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-[15px] text-trust hover:bg-black/[0.04] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="px-3 pt-2">
                <Button href="#hero" size="md" className="w-full" arrow={false}>
                  Get insured
                </Button>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
