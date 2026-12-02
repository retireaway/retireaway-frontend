import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { LandingView } from "#/features/marketing/components/landing-view";

export function LandingRoute() {
  return (
    <SectionErrorBoundary sectionName="Landing page">
      <LandingView />
    </SectionErrorBoundary>
  );
}
