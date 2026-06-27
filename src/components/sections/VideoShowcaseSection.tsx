"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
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
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        if (videoRef.current) {
          if (visible) {
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
          } else {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.15 },
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const togglePlay = useCallback(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    if (!videoRef.current) return;
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  }, [isMuted]);

  return (
    <section ref={sectionRef} className="relative min-h-[70vh] overflow-hidden md:min-h-[80vh]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/fei-corporate.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      <div className="absolute bottom-24 right-6 z-20 flex flex-col gap-3 md:bottom-28 md:right-8">
        <button
          onClick={togglePlay}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 active:scale-95"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
        </button>
        <button
          onClick={toggleMute}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 active:scale-95"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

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
              <span className="text-sm font-semibold uppercase tracking-widest text-white/50 md:text-base md:tracking-[0.2em]">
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
              className="mt-8 text-balance text-center text-2xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-7xl"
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
        <div className="mx-auto flex max-w-7xl items-center justify-center px-6 py-4 md:px-10 lg:px-12">
          <div className="flex items-center justify-center gap-4 text-xs sm:gap-8 sm:text-sm md:gap-16">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-sm font-bold text-white sm:text-lg">60+</span>
              <span className="text-white/50">Years</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-sm font-bold text-white sm:text-lg">500+</span>
              <span className="text-white/50">Products</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-sm font-bold text-white sm:text-lg">4</span>
              <span className="text-white/50">Divisions</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
