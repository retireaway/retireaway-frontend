import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { CalculatorFormView } from "#/features/calculator/components/calculator-form-view";
import { CalculatorResultsView } from "#/features/calculator/components/calculator-results-view";

export function CalculatorFormRoute() {
  return (
    <SectionErrorBoundary sectionName="Cost calculator">
      <CalculatorFormView />
    </SectionErrorBoundary>
  );
}

export function CalculatorResultsRoute() {
  return (
    <SectionErrorBoundary sectionName="Calculator results">
      <CalculatorResultsView />
    </SectionErrorBoundary>
  );
}
