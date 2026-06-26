import {
  BUSINESS_UNITS,
  METRICS,
  WHY_FEI,
  TESTIMONIALS,
  PRINCIPALS,
  CERTIFICATIONS,
  HERO_SLIDES,
} from "@/lib/constants";
import type { BusinessUnit, Metric, WhyFEIItem, Testimonial, HeroSlide } from "@/types";

export interface HomepageData {
  hero: {
    slides: HeroSlide[];
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    certifications: readonly string[];
    principals: readonly string[];
    trustCount: { value: number; label: string };
  };
  metrics: Metric[];
  businessUnits: BusinessUnit[];
  whyFEI: WhyFEIItem[];
  testimonials: Testimonial[];
  principals: string[];
}

export const homepageData: HomepageData = {
  hero: {
    slides: [...HERO_SLIDES],
    ctaPrimary: { label: "Explore Our Business Units", href: "/business-units" },
    ctaSecondary: { label: "Request a Consultation", href: "/contact" },
    certifications: CERTIFICATIONS,
    principals: PRINCIPALS,
    trustCount: { value: 500, label: "Trusted by 500+ food & beverage companies" },
  },
  metrics: [...METRICS],
  businessUnits: [...BUSINESS_UNITS],
  whyFEI: [...WHY_FEI],
  testimonials: [...TESTIMONIALS],
  principals: [...PRINCIPALS],
};
