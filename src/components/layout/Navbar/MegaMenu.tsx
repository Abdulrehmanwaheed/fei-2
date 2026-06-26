"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  UtensilsCrossed,
  Package,
  FlaskConical,
  Cpu,
  Factory,
  ShieldCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

const MEGA_ITEMS: {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Food Processing",
    description: "Complete processing lines for grains, dairy, beverages, and confectionery.",
    href: "/business-units/food-ingredients",
    icon: UtensilsCrossed,
  },
  {
    title: "Packaging",
    description: "High-speed packaging, weighing, and inspection solutions.",
    href: "/business-units/engineering",
    icon: Package,
  },
  {
    title: "Laboratory Solutions",
    description: "Analytical instruments and quality control equipment for food labs.",
    href: "/business-units/food-ingredients",
    icon: FlaskConical,
  },
  {
    title: "Automation",
    description: "Industrial automation, control systems, and robotics integration.",
    href: "/business-units/engineering",
    icon: Cpu,
  },
  {
    title: "Industrial Equipment",
    description: "Heavy machinery for material handling, mixing, and processing.",
    href: "/business-units/engineering",
    icon: Factory,
  },
  {
    title: "Quality Assurance",
    description: "ISO, FSSC 22000, and HALAL certified quality management systems.",
    href: "/why-fei",
    icon: ShieldCheck,
  },
];

const ease = [0.16, 1, 0.3, 1] as const;
const exitEase = "easeIn" as const;

const container = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease },
  },
  exit: {
    opacity: 0,
    y: 2,
    transition: { duration: 0.15, ease: exitEase },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease, delay: 0.04 * i },
  }),
};

interface MegaMenuProps {
  isOpen: boolean;
}

export function MegaMenu({ isOpen }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="absolute left-1/2 top-full mt-2 w-[680px] -translate-x-1/2"
        >
          <div className="rounded-xl border border-brand-border/40 bg-white/95 p-5 shadow-xl shadow-black/5 backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-text-muted">
                Business Divisions
              </span>
              <a
                href="/business-units"
                className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-red transition-colors hover:text-accent-red-hover"
              >
                View All
                <ArrowRight size={12} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MEGA_ITEMS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    custom={i}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ x: 2 }}
                    className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-accent-red/[0.04]"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brand-border/40 bg-brand-off-white text-accent-red transition-colors group-hover:border-accent-red/20 group-hover:bg-accent-red/5">
                      <Icon size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-text-primary">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-text-muted">
                        {item.description}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
