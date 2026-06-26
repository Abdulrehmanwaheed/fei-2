"use client";

import { useState, useEffect } from "react";
import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/animations/FadeIn";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <Section variant="muted" id="testimonials">
      <FadeIn direction="up">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-red">
          Testimonials
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          What Our Clients Say
        </h2>
      </FadeIn>

      <div className="relative mt-12 overflow-hidden">
        <div className="mx-auto max-w-3xl text-center">
          <Quote
            size={40}
            className="mx-auto mb-6 text-accent-red/20"
          />

          {testimonials.map((t, i) => (
            <div
              key={i}
              className={cn(
                "transition-all duration-300",
                i === active
                  ? "visible translate-y-0 opacity-100"
                  : "invisible absolute inset-x-0 translate-y-4 opacity-0",
              )}
            >
              <blockquote className="text-xl leading-relaxed text-text-primary md:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6">
                <cite className="not-italic font-semibold text-text-primary">
                  {t.author}
                </cite>
                <span className="block text-sm text-text-secondary">
                  {t.company}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "h-2 w-2 rounded-full transition-all duration-200",
                i === active
                  ? "w-8 bg-accent-red"
                  : "bg-brand-border hover:bg-text-muted",
              )}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
