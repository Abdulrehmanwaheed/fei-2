"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

interface MetricCounterProps {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
}

export function MetricCounter({
  value,
  suffix = "",
  label,
  className,
}: MetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.3 });
  const displayValue = isVisible ? value : 0;

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <span className="block font-sans text-4xl font-bold tracking-tight text-text-primary md:text-5xl lg:text-6xl tabular-nums">
        {displayValue}
        {suffix}
      </span>
      <span className="mt-2 block text-sm font-medium text-text-secondary uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
