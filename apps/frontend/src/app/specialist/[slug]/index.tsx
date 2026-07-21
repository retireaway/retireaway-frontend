import { assert } from "chai";
import {
  Breadcrumbs,
  Hero,
  About,
  Resources,
  RelatedSpecialists,
  Gallery,
} from "./sections";
import { useParametersSpecialist } from "#/hooks";
import { Page } from "#/components/page";
import { MatchmakerCard } from "#/components/matchmaker-card";
import { InternationalLivingCard } from "#/components/international-living-card";
import { SjpCard } from "#/components/sjp-card";
import COUNTRIES from "#/data/countries.json" with { type: "json" };

export function Specialist() {
  const specialist = useParametersSpecialist();
  const country = COUNTRIES.find((c) => c.slug === specialist.country);

  const message = `specialist's country not found ${specialist.country}`;
  assert.isDefined(country, message);

  return (
    <Page>
      <div className="mx-auto w-full max-w-280">
        <div className="h-6" />
        <Breadcrumbs specialist={specialist} />
        <div className="h-6" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[65fr_35fr] lg:px-6">
          <div className="min-w-0 border-neutral-200 lg:border-r lg:pr-8">
            <Hero specialist={specialist} />
            <div className="h-6" />
            <Gallery specialist={specialist} />
            <div className="lg:hidden">
              <div className="h-4" />
              <div className="px-4">
                <MatchmakerCard country={country} />
              </div>
              {specialist.slug === "sjp" && (
                <div className="pl-4">
                  <div className="h-4" />
                  <SjpCard />
                </div>
              )}
            </div>
            <div className="h-12" />
            <About specialist={specialist} />
          </div>
          <div className="relative hidden lg:block">
            <div className="sticky top-24">
              <MatchmakerCard country={country} />
              {specialist.slug === "sjp" && (
                <>
                  <div className="h-8" />
                  <SjpCard />
                </>
              )}
              {country.internationalLiving && (
                <>
                  <div className="h-8" />
                  <InternationalLivingCard country={country} />
                </>
              )}
            </div>
          </div>
        </div>
        <div className="h-8" />
        <Resources specialist={specialist} />
        <RelatedSpecialists specialist={specialist} />
        <div className="h-12" />
      </div>
    </Page>
  );
}
