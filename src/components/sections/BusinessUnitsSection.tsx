"use client";

import { ArrowRight, Factory, Cog, FlaskRound, ChefHat } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import type { BusinessUnit } from "@/types";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "food-ingredients": FlaskRound,
  "engineering-automation": Cog,
  "scents-care": Factory,
  vibgyor: ChefHat,
};

interface BusinessUnitsSectionProps {
  units: BusinessUnit[];
}

export function BusinessUnitsSection({ units }: BusinessUnitsSectionProps) {
  return (
    <Section id="business-units">
      <FadeIn direction="up">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-red">
          Our Expertise
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          What We Do
        </h2>
      </FadeIn>

      <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
        {units.map((unit) => {
          const Icon = iconMap[unit.id];
          return (
            <FadeIn key={unit.id} direction="up">
              <Card as="a" href={unit.href} className="group">
                {Icon && (
                  <Icon
                    size={32}
                    className="mb-4 text-accent-red transition-colors group-hover:text-accent-red-hover"
                  />
                )}
                <h3 className="text-xl font-semibold text-text-primary">
                  {unit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {unit.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-red transition-colors group-hover:text-accent-red-hover">
                  Learn More <ArrowRight size={14} />
                </span>
              </Card>
            </FadeIn>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}
