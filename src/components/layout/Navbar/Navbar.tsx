"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { CTAButton } from "./CTAButton";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hamburgerOpen, setHamburgerOpen] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
    setHamburgerOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setHamburgerOpen(false);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-brand-white/95 shadow-sm shadow-black/[0.02] backdrop-blur-md"
            : "bg-brand-night/60 backdrop-blur-md",
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between px-6 transition-all duration-300 md:px-10 lg:px-12",
            scrolled ? "h-16" : "h-20",
          )}
          style={{ maxWidth: "100rem" }}
        >
          <Logo scrolled={scrolled} />

          <div className="flex items-center gap-2">
            <NavLinks scrolled={scrolled} />

            <div className="ml-3 hidden lg:block">
              <CTAButton />
            </div>

            <button
              onClick={toggleMobile}
              className="relative ml-2 flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <div className="relative flex h-5 w-5 flex-col items-center justify-center gap-[4.5px]">
                <motion.span
                  animate={
                    hamburgerOpen
                      ? { rotate: 45, y: 6.5, width: 20 }
                      : { rotate: 0, y: 0, width: 18 }
                  }
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "block h-[2px] origin-center rounded-full transition-colors duration-300",
                    scrolled ? "bg-brand-night" : "bg-white",
                  )}
                  style={{ width: 18 }}
                />
                <motion.span
                  animate={hamburgerOpen ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "block h-[2px] w-[14px] rounded-full transition-colors duration-300",
                    scrolled ? "bg-brand-night" : "bg-white",
                  )}
                />
                <motion.span
                  animate={
                    hamburgerOpen
                      ? { rotate: -45, y: -6.5, width: 20 }
                      : { rotate: 0, y: 0, width: 18 }
                  }
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "block h-[2px] origin-center rounded-full transition-colors duration-300",
                    scrolled ? "bg-brand-night" : "bg-white",
                  )}
                  style={{ width: 18 }}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={closeMobile} />
    </>
  );
}
