import { homepageData } from "@/data/homepage";
import { HeroSection } from "@/components/sections/HeroSection";
import { VideoShowcaseSection } from "@/components/sections/VideoShowcaseSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { BusinessUnitsSection } from "@/components/sections/BusinessUnitsSection";
import { WhyFEISection } from "@/components/sections/WhyFEISection";
import { PrincipalsSection } from "@/components/sections/PrincipalsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  const { hero, metrics, businessUnits, whyFEI, testimonials, principals } =
    homepageData;

  return (
    <>
      <HeroSection
        slides={hero.slides}
        ctaPrimary={hero.ctaPrimary}
        ctaSecondary={hero.ctaSecondary}
        certifications={hero.certifications}
        principals={hero.principals}
        trustCount={hero.trustCount}
      />
      <VideoShowcaseSection />
      <MetricsStripSection metrics={metrics} />
      <BusinessUnitsSection units={businessUnits} />
      <WhyFEISection items={whyFEI} />
      <PrincipalsSection principals={principals} />
      <TestimonialsSection testimonials={testimonials} />
    </>
  );
}
