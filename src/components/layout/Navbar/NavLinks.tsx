"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";
import { MegaMenu } from "./MegaMenu";

interface NavLinksProps {
  scrolled: boolean;
}

const MEGA_LINK = "Business Divisions";

export function NavLinks({ scrolled }: NavLinksProps) {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredLink(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setHoveredLink(null), 120);
  };

  const isMegaOpen = hoveredLink === MEGA_LINK;

  return (
    <nav
      className="hidden items-center gap-1 lg:flex"
      onMouseLeave={handleMouseLeave}
    >
      {NAV_LINKS.map((link) => {
        const isActive = hoveredLink === link.label;
        const hasMega = link.label === MEGA_LINK;

        return (
          <div
            key={link.href}
            className="relative"
            onMouseEnter={() => handleMouseEnter(link.label)}
          >
            <a
              href={hasMega ? undefined : link.href}
              onClick={(e) => {
                if (hasMega) e.preventDefault();
              }}
              className={cn(
                "relative flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                scrolled
                  ? "text-text-secondary hover:text-text-primary"
                  : "text-white/80 hover:text-white",
              )}
            >
              {link.label}
              {hasMega && (
                <ChevronDown
                  size={12}
                  className={cn(
                    "transition-transform duration-200",
                    isMegaOpen && "rotate-180",
                  )}
                />
              )}
              <span
                className={cn(
                  "absolute bottom-0 left-3 right-3 h-[2px] origin-left scale-x-0 rounded-full transition-transform duration-200",
                  scrolled ? "bg-accent-red" : "bg-white",
                  isActive && "scale-x-100",
                )}
              />
            </a>

            {hasMega && <MegaMenu isOpen={isMegaOpen} />}
          </div>
        );
      })}
    </nav>
  );
}
