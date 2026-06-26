"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Cog, FlaskRound, ChefHat, Factory,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { BusinessUnit } from "@/types";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  "food-ingredients": FlaskRound,
  "engineering-automation": Cog,
  "scents-care": Factory,
  vibgyor: ChefHat,
};

const UNIT_ACCENTS: Record<string, string> = {
  "food-ingredients": "#F59E0B",
  "engineering-automation": "#0066CC",
  "scents-care": "#E11D48",
  vibgyor: "#C41230",
};

const KEYWORDS: Record<string, string[]> = {
  "food-ingredients": ["Flavors", "Colors", "Sweeteners", "Preservatives", "Dairy Solutions"],
  "engineering-automation": ["Processing", "Packaging", "Inspection", "Quality Assurance", "Automation"],
  "scents-care": ["Fragrances", "Cosmetics", "Personal Care", "Active Ingredients", "Toiletries"],
  vibgyor: ["Baking Mixes", "HoReCa", "Confectionery", "Pastry", "Culinary Solutions"],
};

const UNIT_IMAGES: Record<string, string> = {
  "food-ingredients": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
  "engineering-automation": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80",
  "scents-care": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=80",
  vibgyor: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1200&q=80",
};

const FEATURES: Record<string, string[]> = {
  "food-ingredients": ["400+ formulations annually", "In-house R&D lab", "Global ingredient sourcing", "Custom flavor development"],
  "engineering-automation": ["End-to-line integration", "Multi-spectrum inspection", "High-speed weighing", "After-sales engineering support"],
  "scents-care": ["ISO-certified production", "Custom fragrance blending", "Active ingredient expertise", "Regulatory compliance"],
  vibgyor: ["Premium baking ingredients", "HoReCa-tailored portfolio", "Consistent quality supply", "Bakery technical support"],
};

const ease = [0.19, 1, 0.22, 1] as const;

const containerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease },
  },
};

interface BusinessUnitsSectionProps {
  units: BusinessUnit[];
}

export function BusinessUnitsSection({ units }: BusinessUnitsSectionProps) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="relative overflow-hidden">
        {Object.entries(UNIT_IMAGES).map(([key, url]) => {
          const idx = units.findIndex((u) => u.id === key);
          return (
            <div
              key={key}
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
              style={{
                backgroundImage: `url(${url})`,
                opacity: idx === active ? 1 : 0,
              }}
            />
          );
        })}

        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: `linear-gradient(to right, ${UNIT_ACCENTS[units[active].id]}08, ${UNIT_ACCENTS[units[active].id]}03)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/80 to-white/70" />

        <div className="relative z-10">
          <div className="mx-auto max-w-7xl px-6 pt-12 md:px-10 lg:px-12 md:pt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-3 text-2xl font-bold uppercase tracking-wide text-accent-red md:text-3xl">
                <span className="h-0.5 w-8 bg-accent-red/50" />
                Our Expertise
                <span className="h-0.5 w-8 bg-accent-red/50" />
              </span>
              <p className="mt-3 text-lg font-semibold tracking-tight text-text-secondary md:text-xl">
                What We Do
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
                Four specialized divisions delivering end-to-end solutions for
                Pakistan&apos;s food, beverage, and personal care industries.
              </p>
            </motion.div>
          </div>

          <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-12 md:py-12">
            <div className="flex flex-col gap-1 md:flex-row md:justify-center md:gap-1.5">
              {units.map((unit, i) => {
                const isActive = i === active;
                const accent = UNIT_ACCENTS[unit.id] ?? "#C41230";
                return (
                  <button
                    key={unit.id}
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative flex items-center gap-3 border-b border-brand-border/50 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider transition-all duration-300 last:border-b-0 md:shrink-0 md:rounded-full md:border-0 md:px-6 md:py-2.5 md:text-sm",
                      isActive
                        ? "text-accent-red md:text-white md:shadow-sm"
                        : "text-text-muted hover:text-text-primary md:bg-white/70 md:text-text-muted md:backdrop-blur-sm md:hover:text-text-primary",
                    )}
                    style={isActive ? { backgroundColor: accent } : undefined}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="bu-tab-indicator"
                        className="absolute left-0 top-0 h-full w-0.5 bg-accent-red md:hidden"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    {unit.title}
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                >
                  {(() => {
                    const unit = units[active];
                    const Icon = iconMap[unit.id];
                    const accent = UNIT_ACCENTS[unit.id] ?? "#C41230";
                    const keywords = KEYWORDS[unit.id] ?? [];
                    const features = FEATURES[unit.id] ?? [];

                    return (
                      <motion.div
                        variants={containerVariant}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col gap-8 md:flex-row md:items-start md:gap-16"
                      >
                        <div className="flex items-start gap-5 md:min-w-0 md:flex-1">
                          <motion.div
                            variants={itemVariant}
                            className="w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: accent }}
                          />
                          <div className="min-w-0 flex-1">
                            <motion.div variants={itemVariant} className="flex items-center gap-4">
                              {Icon && (
                                <div
                                  className="flex h-14 w-14 items-center justify-center rounded-xl"
                                  style={{ backgroundColor: `${accent}15` }}
                                >
                                  <Icon size={28} style={{ color: accent }} />
                                </div>
                              )}
                              <h3 className="text-2xl font-bold text-text-primary md:text-3xl">
                                {unit.title}
                              </h3>
                            </motion.div>

                            <motion.p
                              variants={itemVariant}
                              className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg"
                            >
                              {unit.description}
                            </motion.p>

                            <motion.div variants={itemVariant} className="mt-6 space-y-3">
                              {features.map((f, fi) => (
                                <motion.div
                                  key={f}
                                  initial={{ opacity: 0, x: -12 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.3, delay: 0.35 + fi * 0.06, ease }}
                                  className="flex items-center gap-3"
                                >
                                  <CheckCircle2 size={18} style={{ color: accent }} className="shrink-0" />
                                  <span className="text-base text-text-secondary md:text-lg">{f}</span>
                                </motion.div>
                              ))}
                            </motion.div>

                            <motion.div
                              variants={itemVariant}
                              className="mt-6 flex flex-wrap gap-2.5"
                            >
                              {keywords.map((kw) => (
                                <span
                                  key={kw}
                                  className="rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
                                  style={{
                                    borderColor: `${accent}30`,
                                    color: accent,
                                    backgroundColor: `${accent}08`,
                                  }}
                                >
                                  {kw}
                                </span>
                              ))}
                            </motion.div>

                            <motion.div variants={itemVariant}>
                              <a
                                href={unit.href}
                                className="mt-7 inline-flex items-center gap-2 text-base font-semibold transition-all duration-250 hover:gap-3"
                                style={{ color: accent }}
                              >
                                Explore Division <ArrowRight size={16} />
                              </a>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
    </section>
  );
}
