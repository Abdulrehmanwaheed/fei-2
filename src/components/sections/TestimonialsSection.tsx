"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { Testimonial } from "@/types";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  const scrollTo = (index: number) => {
    setActive(index);
    scrollRef.current?.children[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const goNext = () => {
    const next = (active + 1) % testimonials.length;
    scrollTo(next);
  };

  const goPrev = () => {
    const prev = (active - 1 + testimonials.length) % testimonials.length;
    scrollTo(prev);
  };

  return (
    <section ref={sectionRef} className="bg-white pb-16 md:pb-28">
      <div className="relative border-y border-brand-border shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-white/30 to-white/50" />

        <div className="relative z-10">
          <div className="mx-auto max-w-7xl px-6 pt-8 md:px-10 lg:px-12 md:pt-12">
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
          </div>

          <div className="relative mt-10">
            <div
              ref={scrollRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 scroll-smooth scrollbar-none md:px-10 lg:px-12"
            >
              {testimonials.map((item, i) => (
                <div
                  key={i}
                  className="flex w-[85vw] shrink-0 snap-center flex-col justify-between rounded-xl border border-brand-border bg-white p-8 shadow-sm md:w-[500px] md:p-10"
                >
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-red shadow-sm">
                      <Quote size={16} className="text-white" />
                    </div>
                    <blockquote className="mt-5 text-base leading-relaxed text-text-primary md:text-lg">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="mt-8 flex items-center gap-3 border-t border-brand-border pt-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-red/10 text-sm font-bold text-accent-red">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <cite className="not-italic text-sm font-semibold text-text-primary">
                        {item.author}
                      </cite>
                      <span className="block text-xs text-text-muted">
                        {item.company}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 pb-8 md:pb-12">
              <button
                onClick={goPrev}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-white text-text-muted shadow-sm transition-colors hover:border-accent-red/30 hover:text-accent-red"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollTo(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === active
                        ? "w-8 bg-accent-red"
                        : "w-2.5 bg-brand-border hover:bg-text-muted"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goNext}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-white text-text-muted shadow-sm transition-colors hover:border-accent-red/30 hover:text-accent-red"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
