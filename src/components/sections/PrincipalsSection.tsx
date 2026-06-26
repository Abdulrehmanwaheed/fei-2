"use client";

import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";

interface PrincipalsSectionProps {
  principals: string[];
}

export function PrincipalsSection({ principals }: PrincipalsSectionProps) {
  return (
    <Section id="principals">
      <FadeIn direction="up" className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-red">
          Global Partnerships
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Trusted International Principals
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-text-secondary">
          We represent world-leading manufacturers to bring global technology to
          Pakistan.
        </p>
      </FadeIn>

      <StaggerContainer className="mt-12 flex flex-wrap justify-center gap-x-16 gap-y-10">
        {principals.map((name) => (
          <FadeIn key={name} direction="up">
            <div className="flex h-12 items-center">
              <span className="text-lg font-bold tracking-tight text-text-muted grayscale transition-all duration-200 hover:grayscale-0 hover:text-text-primary">
                {name}
              </span>
            </div>
          </FadeIn>
        ))}
      </StaggerContainer>
    </Section>
  );
}
