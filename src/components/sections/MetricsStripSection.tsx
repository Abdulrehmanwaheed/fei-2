"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CountUp } from "@/components/animations/CountUp";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { Metric } from "@/types";

interface MetricsStripSectionProps {
  metrics: Metric[];
}

export function MetricsStripSection({ metrics }: MetricsStripSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.2 });

  return (
    <section className="bg-brand-off-white py-16 md:py-20">
      <div ref={ref} className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-2 gap-0 md:grid-cols-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col items-center justify-center px-4 py-8 text-center md:py-12"
            >
              {i > 0 && (
                <span className="absolute left-0 top-1/2 hidden h-10 w-px -translate-y-1/2 bg-brand-border/60 md:block" />
              )}
              <span className="flex items-baseline gap-0.5 transition-transform duration-300 group-hover:scale-110">
                <CountUp
                  end={metric.value}
                  suffix={metric.suffix}
                  className="font-sans text-4xl font-bold tracking-tight text-accent-red md:text-5xl lg:text-6xl"
                />
              </span>
              <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-text-muted transition-colors duration-300 group-hover:text-text-primary md:mt-3">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
