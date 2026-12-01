import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { DestinationRail } from "../destination-rail";
import { Breakdown } from "./components/breakdown";
import { Compare } from "./components/compare";
import { RequiredSavingsCard } from "./components/required-savings";
import { SummaryCard } from "./components/summary";
import { AppFrame } from "#/components/app-frame";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import {
  calculateCountryRetirementCost,
  getPersonalizedExpenditure,
} from "#/utils/calculator";

const ALL_COUNTRIES = COUNTRIES as readonly CountryT[];

type ParsedResponses = {
  readonly expenditure: number;
  readonly currentAge: number;
  readonly retirementAge: number;
  readonly retirementDuration: number;
  readonly sourceCountry: CountryT;
  readonly targetCountry: CountryT;
  readonly headCount: "single" | "couple";
  readonly currentSavings: number;
};

function parseCalculatorQuery(
  rawQuery: string | null,
  fallbackTarget: CountryT,
): ParsedResponses | undefined {
  if (rawQuery === null || rawQuery.length === 0) {
    return undefined;
  }

  try {
    const json = atob(decodeURIComponent(rawQuery));
    const data = JSON.parse(json) as Record<string, string | undefined>;
    const sourceCountry = ALL_COUNTRIES.find(
      (item) => item.id === data["sourceCountry"],
    );
    if (sourceCountry === undefined) {
      return undefined;
    }

    const expenditure = Number(data["expenditure"]);
    const currentAge = Number(data["currentAge"]);
    const retirementAge = Number(data["retirementAge"]);
    const retirementDuration = Number(data["retirementDuration"]);

    if (
      !Number.isFinite(expenditure) ||
      !Number.isFinite(currentAge) ||
      !Number.isFinite(retirementAge) ||
      !Number.isFinite(retirementDuration)
    ) {
      return undefined;
    }

    const targetCountry =
      ALL_COUNTRIES.find((item) => item.id === data["targetCountry"]) ??
      fallbackTarget;
    const currentSavings = Number(data["currentSavings"] ?? 0);
    const headCount = data["headCount"] === "single" ? "single" : "couple";

    return {
      expenditure,
      currentAge,
      retirementAge,
      retirementDuration,
      sourceCountry,
      targetCountry,
      headCount,
      currentSavings: Number.isFinite(currentSavings) ? currentSavings : 0,
    };
  } catch {
    return undefined;
  }
}

export function CalculatorResults() {
  ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
  );

  const { country: slug } = Wouter.useParams();
  const [parameters] = Wouter.useSearchParams();
  const [, setLocation] = Wouter.useLocation();

  const rawQuery = parameters.get("q");
  const country = React.useMemo(
    () => ALL_COUNTRIES.find((item) => item.slug === slug),
    [slug],
  );

  const responses = React.useMemo(
    () =>
      country === undefined
        ? undefined
        : parseCalculatorQuery(rawQuery, country),
    [country, rawQuery],
  );

  if (country === undefined) {
    return (
      <AppFrame
        activeSection="Explore"
        crumbs={[
          {
            label: "Explore",
            onClick() {
              setLocation("/explore");
            },
          },
          { label: "Calculator" },
          { label: "Not found" },
        ]}
      >
        <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center">
          <p className="text-base font-medium text-brand-text">
            Destination not found
          </p>
          <Wouter.Link
            href="/explore/destinations"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Browse destinations
          </Wouter.Link>
        </div>
      </AppFrame>
    );
  }

  if (responses === undefined) {
    return <Wouter.Redirect to={`/calculator/${country.slug}`} replace />;
  }

  const total = calculateCountryRetirementCost(
    responses,
    responses.targetCountry,
  );
  const homeTotalCost = calculateCountryRetirementCost(
    responses,
    responses.sourceCountry,
  );
  const monthlyAdjusted = getPersonalizedExpenditure(
    responses.expenditure,
    responses.headCount,
    responses.sourceCountry,
    responses.targetCountry,
  );

  const editHref =
    rawQuery === null
      ? `/calculator/${country.slug}`
      : `/calculator/${country.slug}?q=${encodeURIComponent(rawQuery)}`;

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            setLocation("/explore");
          },
        },
        {
          label: "Destinations",
          onClick() {
            setLocation("/explore/destinations");
          },
        },
        {
          label: country.name,
          onClick() {
            setLocation(`/explore/destinations/${country.slug}`);
          },
        },
        {
          label: "Calculator",
          onClick() {
            setLocation(editHref);
          },
        },
        { label: "Results" },
      ]}
      wide
    >
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-brand-base/30 pb-6">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Projection Report
          </span>
          <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Retiring in {responses.targetCountry.name}
          </h1>
          <p className="mt-2 font-roboto-mono text-xs text-brand-text-muted">
            {responses.headCount === "single" ? "Solo" : "Couple"} · Retiring at{" "}
            {responses.retirementAge} for {responses.retirementDuration} years ·
            From {responses.sourceCountry.name}
          </p>
        </div>

        <Wouter.Link
          href={editHref}
          className="inline-flex h-9 items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
        >
          <Lucide.SlidersHorizontal className="size-3.5" />
          <span>Adjust inputs</span>
        </Wouter.Link>
      </header>

      {/* Main 2-column split */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="flex flex-col gap-5 lg:sticky lg:top-8 lg:self-start">
          <DestinationRail
            country={responses.targetCountry}
            onSwitchCountry={(nextSlug) => {
              const nextTarget = ALL_COUNTRIES.find(
                (item) => item.slug === nextSlug,
              );
              if (nextTarget === undefined) {
                return;
              }

              const nextPayload = {
                targetCountry: nextTarget.id,
                sourceCountry: responses.sourceCountry.id,
                currentAge: String(responses.currentAge),
                retirementAge: String(responses.retirementAge),
                headCount: responses.headCount,
                expenditure: String(responses.expenditure),
                currentSavings: String(responses.currentSavings),
                retirementDuration: String(responses.retirementDuration),
              };
              const nextQuery = encodeURIComponent(
                btoa(JSON.stringify(nextPayload)),
              );
              setLocation(`/calculator/${nextTarget.slug}/results?q=${nextQuery}`);
            }}
          />

          {/* Compact Assumptions Summary */}
          <section className="border border-brand-base/20 bg-brand-surface-light">
            <div className="border-b border-brand-base/15 bg-brand-surface/50 px-4 py-2.5">
              <h2 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text uppercase">
                Your Assumptions
              </h2>
            </div>
            <dl className="divide-y divide-dashed divide-brand-base/25 px-4 font-roboto-mono text-xs">
              <div className="flex justify-between py-2">
                <dt className="text-brand-text-light">Current age</dt>
                <dd className="text-brand-text">{responses.currentAge}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-brand-text-light">Retire at</dt>
                <dd className="text-brand-text">{responses.retirementAge}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-brand-text-light">Duration</dt>
                <dd className="text-brand-text">
                  {responses.retirementDuration} yrs
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-brand-text-light">Household</dt>
                <dd className="text-brand-text capitalize">
                  {responses.headCount}
                </dd>
              </div>
            </dl>
          </section>
        </aside>

        {/* Results Stack */}
        <div className="flex min-w-0 flex-col gap-6">
          <SummaryCard
            total={total}
            monthlyAdjusted={monthlyAdjusted}
            currentMonthly={responses.expenditure}
            retirementDuration={responses.retirementDuration}
            targetCountryName={responses.targetCountry.name}
            sourceCountryName={responses.sourceCountry.name}
            targetCountryInflationRate={responses.targetCountry.inflationRate}
          />

          <RequiredSavingsCard
            totalCost={total}
            retirementAge={responses.retirementAge}
            currentAge={responses.currentAge}
            currentSavings={responses.currentSavings}
            targetCountryName={responses.targetCountry.name}
          />

          <Breakdown totalCost={total} />

          <Compare
            targetTotalCost={total}
            homeTotalCost={homeTotalCost}
            sourceCountry={responses.sourceCountry}
            targetCountry={responses.targetCountry}
          />
        </div>
      </div>
    </AppFrame>
  );
}
