import {
  Hero,
  Gallery,
  Navigation,
  Overview,
  About,
  CostBreakdown,
  Specialists,
  Resources,
} from "./sections";
import { useParametersCountry } from "#/hooks";
import { Page } from "#/components/page";
import { MatchmakerCard } from "#/components/matchmaker-card";
import { InternationalLivingCard } from "#/components/international-living-card";

export function Country() {
  const country = useParametersCountry();

  return (
    <Page>
      <div className="mx-auto w-full max-w-280">
        <div className="h-6" />
        <Hero country={country} />
        <div className="h-6" />
        <Gallery country={country} />
        <div className="px-4 lg:hidden">
          <div className="h-4" />

          <MatchmakerCard country={country} />

          <div className="h-4" />

          <InternationalLivingCard country={country} />
        </div>
        <Navigation />
        <div className="h-12 lg:h-0" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65fr_35fr] lg:px-6">
          <div className="min-w-0 border-neutral-200 lg:border-r lg:pr-6">
            <Overview country={country} />
            <div className="h-12" />
            <About country={country} />
            <div className="h-12" />
            <CostBreakdown country={country} />
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-18">
              <MatchmakerCard country={country} />

              <div className="h-4" />

              <InternationalLivingCard country={country} />
            </div>
          </div>
        </div>
        <div className="h-12" />
        <Specialists country={country} />
        <div className="h-12" />
        <Resources country={country} />
        <div className="h-12" />
      </div>
    </Page>
  );
}
