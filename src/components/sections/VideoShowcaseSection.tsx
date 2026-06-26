"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";

const stagger = [0.16, 1, 0.3, 1] as const;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: stagger, delay: 0.2 + i * 0.12 },
  }),
};

export function VideoShowcaseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        if (videoRef.current) {
          if (visible) {
            videoRef.current.muted = true;
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
          } else {
            videoRef.current.pause();
            videoRef.current.muted = true;
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.3 },
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      videoRef.current.muted = true;
      setIsPlaying(false);
    } else {
      videoRef.current.muted = false;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/fei-corporate.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 md:px-10 lg:px-12">
        <div className="w-full pt-24 pb-36 md:pt-32 md:pb-44">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: stagger }}
              className="flex items-center justify-center gap-4"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.6, ease: stagger, delay: 0.1 }}
                className="h-[1px] w-12 origin-right bg-white/20"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                FEI Capabilities
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.6, ease: stagger, delay: 0.1 }}
                className="h-[1px] w-12 origin-left bg-white/20"
              />
            </motion.div>

            <motion.h1
              custom={0}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              variants={slideUp}
              className="mt-8 text-balance text-center text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-7xl"
            >
              Integrated Solutions for
              <br />
              Food Processing & Beyond
            </motion.h1>

            <motion.p
              custom={1}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              variants={slideUp}
              className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-white/60 md:text-lg"
            >
              From ingredients to automation, we deliver end-to-end solutions
              for Pakistan&apos;s food and beverage industry.
            </motion.p>

            <motion.div
              custom={2}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              variants={slideUp}
              className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:mt-12"
            >
              <Button
                size="lg"
                as="a"
                href="/business-units"
                icon={ArrowRight}
              >
                Explore Our Capabilities
              </Button>
              <Button
                size="lg"
                variant="ghost"
                as="a"
                href="/contact"
                className="border border-white/20 text-white/80 hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                Request a Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={
          isVisible
            ? { y: 0, opacity: 1 }
            : { y: 30, opacity: 0 }
        }
        transition={{ duration: 0.5, ease: stagger, delay: 1 }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/40 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 lg:px-12">
          <div className="flex items-center gap-6 divide-x divide-white/10 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">60+</span>
              <span className="text-white/50">Years in Business</span>
            </div>
            <div className="flex items-center gap-2 pl-6">
              <span className="text-lg font-bold text-white">500+</span>
              <span className="text-white/50">Products & Solutions</span>
            </div>
            <div className="hidden items-center gap-2 pl-6 sm:flex">
              <span className="text-lg font-bold text-white">4</span>
              <span className="text-white/50">Business Divisions</span>
            </div>
          </div>

          <button
            onClick={togglePlay}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-white/40 hover:text-white"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
