import { Hero } from "../components/hero";
import { SportsShowcase } from "../components/sports-showcase";
import { VenuesSection } from "../components/venues-section";
import { LaunchPromoSection } from "../components/launch-promo-section";
import { FeaturesSection } from "../components/features-section";
import { QualityStandardsSection } from "../components/quality-standards-section";
import { AboutSection } from "../components/about-section";
import { CTASection } from "../components/cta-section";
import { BloomReveal } from "../components/bloom-reveal";

export function Home() {
  return (
    <main className="w-full">
      <h1 className="sr-only">SportXClub - Premium sports venue booking</h1>
      <Hero />
      <BloomReveal delay={0.1}>
        <SportsShowcase />
      </BloomReveal>
      <BloomReveal delay={0.1}>
        <VenuesSection />
      </BloomReveal>
      <BloomReveal delay={0.1}>
        <LaunchPromoSection />
      </BloomReveal>
      <BloomReveal delay={0.1}>
        <FeaturesSection />
      </BloomReveal>
      <BloomReveal delay={0.1}>
        <QualityStandardsSection />
      </BloomReveal>
      <BloomReveal delay={0.1}>
        <AboutSection />
      </BloomReveal>
      <BloomReveal delay={0.1}>
        <CTASection />
      </BloomReveal>
    </main>
  );
}
