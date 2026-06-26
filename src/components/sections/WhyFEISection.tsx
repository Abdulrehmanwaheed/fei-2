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
    <section ref={sectionRef} className="bg-white pb-8 md:pb-16">
      <div className="relative flex flex-col border-y border-brand-border shadow-sm">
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

        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/80 to-white/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10" />

        <div className="relative z-10">
          <div className="mx-auto max-w-7xl px-6 pt-12 md:px-10 lg:px-12 md:pt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-3 text-2xl font-bold uppercase tracking-wide text-accent-red md:text-3xl">
                <span className="h-0.5 w-8 bg-accent-red/50" />
                Why Should You Choose Us?
                <span className="h-0.5 w-8 bg-accent-red/50" />
              </span>
            </motion.div>
          </div>

          <div className="flex flex-col md:flex-row md:items-stretch">
            <div className="flex flex-row border-b border-brand-border md:flex-col md:border-b-0 md:border-r md:border-brand-border">
              {items.map((item, i) => {
                const isActive = i === active;
                const Icon = iconMap[item.icon];
                return (
                  <button
                    key={item.title}
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative flex flex-1 items-center justify-center gap-1.5 border-b border-brand-border/50 px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 last:border-b-0 md:justify-start md:gap-3 md:px-6 md:py-5 md:text-sm",
                      isActive
                        ? "text-accent-red"
                        : "text-text-muted hover:text-text-primary",
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-red md:bottom-auto md:left-0 md:top-0 md:h-full md:w-1"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    {Icon && <Icon size={22} />}
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1">
              <div className="flex min-h-[300px] items-center px-8 py-12 md:min-h-[450px] md:px-16 md:py-20">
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
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/70 ring-1 ring-brand-border backdrop-blur-sm">
                          <Icon size={26} className="text-accent-red" />
                        </div>
                      ) : null;
                    })()}

                    <h3 className="text-2xl font-bold text-text-primary md:text-3xl">
                      {items[active].title}
                    </h3>
                    <div className="mt-3 h-px w-12 bg-accent-red" />
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
                      {items[active].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
