"use client";

import { motion } from "framer-motion";

interface LogoProps {
  scrolled: boolean;
  mobile?: boolean;
}

export function Logo({ scrolled, mobile }: LogoProps) {
  return (
    <motion.a
      href="/"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex items-center gap-3 ${
        mobile ? "" : "group"
      }`}
      aria-label="FEI — Far Eastern Impex — Home"
    >
      <div
        className={`flex items-center justify-center rounded-lg border transition-colors duration-300 ${
          scrolled || mobile
            ? "border-accent-red/30 bg-accent-red/5"
            : "border-white/30 bg-white/10"
        }`}
        style={{ width: 36, height: 36 }}
      >
        <span
          className={`text-sm font-bold tracking-tight transition-colors duration-300 ${
            scrolled || mobile ? "text-accent-red" : "text-white"
          }`}
        >
          F
        </span>
      </div>
      <div className="flex flex-col">
        <span
          className={`text-base font-bold leading-tight tracking-tight transition-colors duration-300 ${
            scrolled || mobile ? "text-brand-night" : "text-white"
          }`}
        >
          FEI
        </span>
        <span
          className={`text-[10px] leading-tight tracking-wider transition-colors duration-300 ${
            scrolled || mobile ? "text-text-muted" : "text-white/60"
          }`}
        >
          Far Eastern Impex
        </span>
      </div>
    </motion.a>
  );
}
