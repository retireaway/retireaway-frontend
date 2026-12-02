import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { CompareView } from "#/features/compare/components/compare-view";

export function CompareRoute() {
  return (
    <SectionErrorBoundary sectionName="Compare destinations">
      <CompareView />
    </SectionErrorBoundary>
  );
}
