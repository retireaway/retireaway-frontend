import type * as React from "react";
import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { CompareProvider } from "#/lib/contexts/compare-context";
import { CurrencyProvider } from "#/lib/contexts/currency-context";
import { MatcherProvider } from "#/lib/contexts/matcher-context";
import { SessionProvider } from "#/lib/contexts/session-context";

export function AppProvider({ children }: React.PropsWithChildren) {
  return (
    <SectionErrorBoundary sectionName="Application">
      <SessionProvider>
        <CurrencyProvider>
          <CompareProvider>
            <MatcherProvider>{children}</MatcherProvider>
          </CompareProvider>
        </CurrencyProvider>
      </SessionProvider>
    </SectionErrorBoundary>
  );
}
