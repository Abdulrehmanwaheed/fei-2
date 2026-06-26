"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, FlaskRound, ShieldCheck, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import type { WhyFEIItem } from "@/types";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  FlaskConical,
  FlaskRound,
  ShieldCheck,
  Headphones,
};

const TAB_IMAGES: Record<number, string> = {
  0: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1200&q=80",
  1: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200&q=80",
  2: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=1200&q=80",
  3: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80",
};

interface WhyFEISectionProps {
  items: WhyFEIItem[];
}

export function WhyFEISection({ items }: WhyFEISectionProps) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const [displayImage, setDisplayImage] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  useEffect(() => {
    Object.entries(TAB_IMAGES).forEach(([key, url]) => {
      const idx = Number(key);
      const img = new Image();
      img.onload = () => setLoaded((prev) => ({ ...prev, [idx]: true }));
      img.src = url;
    });
  }, []);

  useEffect(() => {
    if (loaded[active]) {
      setDisplayImage(active);
    }
  }, [active, loaded]);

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
            Why Should You Choose Us?
            <span className="h-px w-6 bg-accent-red/50" />
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-nowrap justify-center gap-1 overflow-x-auto rounded-xl bg-brand-off-white p-1.5 scrollbar-none md:gap-2"
        >
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <button
                key={item.title}
                onClick={() => setActive(i)}
                className={cn(
                  "relative rounded-lg px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 md:px-6 md:text-sm",
                  isActive
                    ? "bg-white text-accent-red shadow-sm"
                    : "text-text-muted hover:text-text-primary",
                )}
              >
                {item.title}
                {isActive && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-1 left-4 right-4 h-0.5 bg-accent-red md:left-6 md:right-6"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        <div className="relative mt-8 overflow-hidden rounded-xl">
          {Object.entries(TAB_IMAGES).map(([key, url]) => {
            const idx = Number(key);
            return (
              <div
                key={idx}
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
                style={{
                  backgroundImage: `url(${url})`,
                  opacity: idx === displayImage ? 1 : 0,
                  zIndex: idx === displayImage ? 1 : 0,
                }}
              />
            );
          })}

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

          <div className="relative z-10 flex min-h-[420px] items-center px-8 py-16 md:min-h-[500px] md:px-20 md:py-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                {(() => {
                  const Icon = iconMap[items[active].icon];
                  return Icon ? (
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
                      <Icon size={22} className="text-white" />
                    </div>
                  ) : null;
                })()}

                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  {items[active].title}
                </h3>
                <div className="mt-3 h-px w-12 bg-accent-red" />
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
                  {items[active].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
