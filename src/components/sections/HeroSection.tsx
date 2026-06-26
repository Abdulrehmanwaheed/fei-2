"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { HeroSlide } from "@/types";

interface HeroSectionProps {
  slides: readonly HeroSlide[];
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  certifications: readonly string[];
  principals: readonly string[];
  trustCount: { value: number; label: string };
}

const ease = [0.16, 1, 0.3, 1] as const;

const ACCENT_COLORS: Record<string, string> = {
  amber: "#F59E0B",
  blue: "#0066CC",
  rose: "#E11D48",
  red: "#C41230",
};

function getAccent(slide: HeroSlide): string {
  return ACCENT_COLORS[slide.accentColor] ?? ACCENT_COLORS.red;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function Dots({
  count,
  active,
  onSelect,
  accentColor,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
  accentColor: string;
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="group relative flex h-6 w-6 items-center justify-center"
          aria-label={`Go to slide ${i + 1}`}
        >
          <span
            className={`block rounded-full transition-all duration-500 ${
              i === active
                ? "h-2.5 w-2.5 shadow-sm"
                : "h-2 w-2 bg-white/30 group-hover:bg-white/50"
            }`}
            style={
              i === active ? { backgroundColor: accentColor } : undefined
            }
          />
        </button>
      ))}
    </div>
  );
}

function SlideBackground({
  slide,
}: {
  slide: HeroSlide;
}) {
  return (
    <motion.div
      key={slide.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease }}
      className="absolute inset-0"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.image})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${slide.gradientFrom}cc 0%, ${slide.gradientVia}99 50%, ${slide.gradientTo}80 100%)`,
        }}
      />
    </motion.div>
  );
}

export function HeroSection({
  slides,
  ctaPrimary,
  ctaSecondary,
  trustCount,
}: HeroSectionProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
  }, [slides.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
      startTimer();
    },
    [current, startTimer],
  );

  const goPrev = useCallback(() => {
    const prev = current === 0 ? slides.length - 1 : current - 1;
    setDirection(-1);
    setCurrent(prev);
    startTimer();
  }, [current, slides.length, startTimer]);

  const goNext = useCallback(() => {
    const next = (current + 1) % slides.length;
    setDirection(1);
    setCurrent(next);
    startTimer();
  }, [current, slides.length, startTimer]);

  const slide = slides[current];
  const accent = getAccent(slide);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <SlideBackground key={slide.id} slide={slide} />
      </AnimatePresence>

      <div className="noise-overlay absolute inset-0 z-[1]" />

      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/[0.03] to-transparent" />

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[2] h-1/3 bg-gradient-to-t from-white/[0.06] to-transparent" />

      <div className="absolute right-0 top-1/2 z-[3] -translate-y-1/2 select-none pointer-events-none hidden lg:block">
        <AnimatePresence mode="wait">
          <motion.span
            key={slide.id + "-ghost"}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="block font-bold leading-none tracking-tighter"
            style={{
              color: hexToRgba(accent, 0.06),
              fontSize: "clamp(8rem, 18vw, 16rem)",
            }}
          >
            FEI
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative z-[4] mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 md:px-10 lg:px-12">
        <div className="w-full pt-28 pb-36 md:pt-32 md:pb-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "-content"}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease, delay: 0.12 }}
              className="flex gap-5 md:gap-7"
            >
              <div
                className="w-[3px] shrink-0 rounded-full md:w-[5px]"
                style={{ backgroundColor: accent }}
              />

              <div className="min-w-0 max-w-[640px]">
                <span
                  className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em]"
                  style={{
                    backgroundColor: hexToRgba(accent, 0.1),
                    color: accent,
                  }}
                >
                  {slide.accentLabel}
                </span>

                <h1 className="mt-7 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-text-primary md:mt-8 md:text-5xl lg:text-6xl">
                  {slide.headline}
                </h1>

                <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-secondary md:mt-5 md:text-xl">
                  {slide.subhead}
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row md:mt-10">
                  <Button
                    size="lg"
                    as="a"
                    href={ctaPrimary.href}
                    icon={ArrowRight}
                  >
                    {ctaPrimary.label}
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    as="a"
                    href={ctaSecondary.href}
                  >
                    {ctaSecondary.label}
                  </Button>
                </div>

                <div className="mt-16 flex items-center gap-4 md:mt-20">
                  <button
                    onClick={goPrev}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 text-text-secondary backdrop-blur-sm transition-colors hover:bg-white/40"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <Dots
                    count={slides.length}
                    active={current}
                    onSelect={goTo}
                    accentColor={accent}
                  />

                  <button
                    onClick={goNext}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 text-text-secondary backdrop-blur-sm transition-colors hover:bg-white/40"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-[4] border-t border-white/20 bg-white/10 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <div className="flex items-center justify-between py-3 text-sm">
            <div className="flex items-center gap-2 text-text-secondary">
              <Shield size={14} style={{ color: accent }} />
              <span className="font-medium">{trustCount.label}</span>
            </div>
            <div className="flex items-center gap-3">
              {trustCount.value > 0 && (
                <span className="text-[13px] font-bold tabular-nums tracking-tight text-text-primary">
                  {trustCount.value.toLocaleString()}
                  {trustCount.label.includes("+") ? "+" : ""}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
