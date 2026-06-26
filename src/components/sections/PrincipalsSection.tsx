"use client";

import { useRef } from "react";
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
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20 lg:px-12">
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

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {principals.map((name, i) => {
            const imgSrc = PRINCIPAL_IMAGES[name];
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex h-28 cursor-default items-center justify-center rounded-lg border border-brand-border bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-red/20 hover:shadow-md md:h-32"
              >
                {imgSrc ? (
                  <div className="relative h-full w-full transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={imgSrc}
                      alt={name}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                ) : (
                  <span className="text-center text-sm font-bold tracking-tight text-text-muted transition-colors duration-300 group-hover:text-accent-red">
                    {name}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
