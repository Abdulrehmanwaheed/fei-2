"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { Testimonial } from "@/types";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section ref={sectionRef} className="bg-brand-off-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-3 text-2xl font-bold uppercase tracking-wide text-accent-red md:text-3xl">
            <span className="h-0.5 w-8 bg-accent-red/50" />
            Testimonials
            <span className="h-0.5 w-8 bg-accent-red/50" />
          </span>
          <p className="mt-3 text-lg font-semibold tracking-tight text-text-secondary md:text-xl">
            What Our Clients Say
          </p>
        </motion.div>

        <div className="relative mt-14">
          <div className="mx-auto max-w-3xl">
            <div className="relative rounded-xl border border-brand-border bg-white p-8 shadow-sm md:p-12">
              <div className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-accent-red shadow-sm">
                <Quote size={18} className="text-white" />
              </div>

              <div className="relative min-h-[180px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-0"
                  >
                    <blockquote className="text-base leading-relaxed text-text-primary md:text-lg">
                      &ldquo;{testimonials[active].quote}&rdquo;
                    </blockquote>
                    <div className="mt-8 flex items-center gap-3 border-t border-brand-border pt-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-red/10 text-sm font-bold text-accent-red">
                        {testimonials[active].author.charAt(0)}
                      </div>
                      <div>
                        <cite className="not-italic text-sm font-semibold text-text-primary">
                          {testimonials[active].author}
                        </cite>
                        <span className="block text-xs text-text-muted">
                          {testimonials[active].company}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === active
                    ? "w-8 bg-accent-red"
                    : "w-2.5 bg-brand-border hover:bg-text-muted",
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
