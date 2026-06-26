"use client";

import { FlaskConical, ShieldCheck, Headphones } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import type { WhyFEIItem } from "@/types";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  FlaskConical,
  ShieldCheck,
  Headphones,
};

interface WhyFEISectionProps {
  items: WhyFEIItem[];
}

export function WhyFEISection({ items }: WhyFEISectionProps) {
  return (
    <Section variant="muted" id="why-fei">
      <FadeIn direction="up">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-red">
          Why FEI
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Engineered for Excellence
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
          Six decades of expertise backed by certified quality, in-house
          innovation, and nationwide support.
        </p>
      </FadeIn>

      <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <FadeIn key={item.title} direction="up">
              <Card variant="borderless" hover={false} className="border-0 bg-transparent p-0">
                {Icon && (
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-red/10">
                    <Icon size={24} className="text-accent-red" />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </Card>
            </FadeIn>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}
