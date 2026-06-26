"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { BusinessUnit } from "@/types";

const UNIT_ACCENTS: Record<string, string> = {
  "food-ingredients": "#F59E0B",
  "engineering-automation": "#0066CC",
  "scents-care": "#E11D48",
  vibgyor: "#C41230",
};

interface BusinessUnitsSectionProps {
  units: BusinessUnit[];
}

export function BusinessUnitsSection({ units }: BusinessUnitsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  return (
    <section ref={sectionRef} className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-red">
            <span className="h-px w-6 bg-accent-red/50" />
            Our Expertise
            <span className="h-px w-6 bg-accent-red/50" />
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
            What We Do
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Four specialized divisions delivering end-to-end solutions for
            Pakistan&apos;s food, beverage, and personal care industries.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {units.map((unit, i) => {
            const accent = UNIT_ACCENTS[unit.id] ?? "#C41230";
            return (
              <motion.a
                key={unit.id}
                href={unit.href}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="h-1 w-full transition-all duration-300 group-hover:h-1.5"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex items-start gap-5 p-6 md:p-8">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-brand-off-white p-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-sm">
                    <Image
                      src={`/images/business-units/${unit.id}.png`}
                      alt={unit.title}
                      width={60}
                      height={60}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-semibold text-text-primary md:text-2xl">
                      {unit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary md:text-base">
                      {unit.description}
                    </p>
                    <span
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-300 group-hover:gap-2"
                      style={{ color: accent }}
                    >
                      Learn More <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
