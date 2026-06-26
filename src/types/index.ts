export interface BusinessUnit {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface Metric {
  value: number;
  suffix: string;
  label: string;
}

export interface WhyFEIItem {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  headline: string;
  subhead: string;
  accentLabel: string;
  accentColor: string;
}

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "muted" | "dark";
}
