"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
  onClick?: () => void;
}

export function CTAButton({ onClick }: CTAButtonProps) {
  return (
    <motion.a
      href="/contact"
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent-red px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:shadow-md hover:shadow-accent-red/20"
    >
      Request Consultation
      <ArrowRight size={14} />
    </motion.a>
  );
}
