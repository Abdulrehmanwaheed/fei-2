"use client";

import { Section } from "@/components/ui/Section";
import { CountUp } from "@/components/animations/CountUp";
import type { Metric } from "@/types";

interface MetricsStripSectionProps {
  metrics: Metric[];
}

export function MetricsStripSection({ metrics }: MetricsStripSectionProps) {
  return (
    <Section variant="dark" className="!py-12 md:!py-16">
      <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="text-center">
            <CountUp
              end={metric.value}
              suffix={metric.suffix}
              className="block font-sans text-4xl font-bold tracking-tight text-text-inverse md:text-5xl lg:text-6xl"
            />
            <span className="mt-3 block text-xs font-semibold uppercase tracking-widest text-text-inverse/50">
              {metric.label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
