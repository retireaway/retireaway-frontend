import { HeroSection } from "./hero-section";
import {
  FinalCtaSection,
  JourneyStagesSection,
} from "./journey-and-cta-sections";
import {
  FeaturesGridSection,
  StatsSection,
} from "./stats-and-pitfalls-sections";
import {
  WhyRetireAwaySection,
  WorkspacePreviewSection,
} from "./workspace-and-why-sections";
import { MarketingFrame } from "#/components/layouts/marketing-frame";

export function LandingView() {
  return (
    <MarketingFrame>
      <HeroSection />
      <StatsSection />
      <FeaturesGridSection />
      <WorkspacePreviewSection />
      <WhyRetireAwaySection />
      <JourneyStagesSection />
      <FinalCtaSection />
    </MarketingFrame>
  );
}
