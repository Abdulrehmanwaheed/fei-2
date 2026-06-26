"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const PRINCIPAL_IMAGES: Record<string, string> = {
  ISHIDA: "/images/principals/ishida.jpg",
  CEIA: "/images/principals/ceia.jpg",
  YAMATO: "/images/principals/yamato.jpg",
  MULTIVAC: "/images/principals/multivac.jpg",
  BIZZOZZERO: "/images/principals/bizozzero.jpg",
  GEA: "/images/principals/gea.jpg",
  "TETRA PAK": "/images/principals/tetrapak.jpg",
  BUHLER: "/images/principals/buhler.jpg",
};

interface PrincipalsSectionProps {
  principals: string[];
}

export function PrincipalsSection({ principals }: PrincipalsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  return (
    <section ref={sectionRef} className="bg-white pb-16 md:pb-28">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/40 to-white/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10" />

        <div className="relative z-10">
          <div className="mx-auto max-w-7xl px-6 pt-0 md:px-10 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-3 text-2xl font-bold uppercase tracking-wide text-accent-red md:text-3xl">
                <span className="h-0.5 w-8 bg-accent-red/50" />
                Global Partnerships
                <span className="h-0.5 w-8 bg-accent-red/50" />
              </span>
              <p className="mt-3 text-lg font-semibold tracking-tight text-text-secondary md:text-xl">
                Trusted International Principals
              </p>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-text-secondary">
                We represent world-leading manufacturers to bring global technology
                to Pakistan.
              </p>
            </motion.div>
          </div>

          <div className="mx-auto max-w-7xl px-6 pb-12 md:px-10 lg:px-12 md:pb-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative mt-12 overflow-hidden"
            >
              <div
                className={`flex gap-8 marquee-scroll ${isHovered ? "marquee-scroll-paused" : ""}`}
                style={{ width: "max-content" }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {[...principals, ...principals].map((name, i) => {
                  const imgSrc = PRINCIPAL_IMAGES[name];
                  return (
                    <div
                      key={`${name}-${i}`}
                      className="flex h-28 w-44 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-accent-red/30 hover:shadow-md md:h-32 md:w-52"
                    >
                      {imgSrc ? (
                        <div className="relative h-full w-full transition-transform duration-300 hover:scale-105">
                          <Image
                            src={imgSrc}
                            alt={name}
                            fill
                            className="object-contain p-2"
                            sizes="200px"
                          />
                        </div>
                      ) : (
                        <span className="text-center text-sm font-bold tracking-tight text-text-muted">
                          {name}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
