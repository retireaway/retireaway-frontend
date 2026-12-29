import { Menu } from "@base-ui/react/menu";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { CalculatorNotFoundView } from "./calculator-form-view";
import {
  BreakdownCard,
  CompareHomeVsTargetCard,
  RequiredSavingsCard,
  SummaryCard,
} from "./calculator-result-cards";
import { CalculatorResultsDestinationCard } from "./destination-rail";
import { FinancialBreakdownCard } from "./financial-breakdown-card";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { SpecList } from "#/components/ui/spec-list";
import { paths } from "#/config/paths";
import { getCountryBySlugResult } from "#/data/catalog";
import {
  buildYearlyWealthSeries,
  CALCULATOR_LIFESTYLE_LABELS,
  calculateAverageAssetGrowthRate,
  calculateCountryRetirementCost,
  calculateFundingProjection,
  calculateMonthlySpendAtRetirement,
  type CalculatorInputs,
  getPersonalizedExpenditure,
} from "#/features/calculator/utils/calculator-math";
import { decodeCalculatorResultsResult } from "#/features/calculator/utils/calculator-query";
import { useCurrencies, useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";

function ResultsCurrencyMenu() {
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <Menu.Root>
      <Menu.Trigger
        title="Select currency"
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs font-medium text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
      >
        <Flag
          code={selectedCurrency.country}
          label={selectedCurrency.code}
          size="xs"
        />
        <span>{selectedCurrency.code.toUpperCase()}</span>
        <Lucide.ChevronDown className="size-3 text-brand-text-lighter" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6}>
          <Menu.Popup className="z-50 max-h-72 min-w-32 overflow-y-auto border border-brand-base/25 bg-brand-surface-light p-1 shadow-sm outline-none">
            {currencies.map((currency) => (
              <Menu.Item
                key={currency.code}
                onClick={() => {
                  setSelectedCurrency(currency);
                }}
                className="flex cursor-pointer items-center gap-2 px-2.5 py-1.5 font-roboto-mono text-xs text-brand-text-muted outline-none select-none data-highlighted:bg-brand-surface data-highlighted:text-brand-text"
              >
                <Flag code={currency.country} label={currency.code} size="xs" />
                <span>{currency.code.toUpperCase()}</span>
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function AssumptionsSidebarCard({
  inputs,
}: {
  readonly inputs: CalculatorInputs;
}) {
  const [currency] = useCurrency();
  const averageGrowthRate = calculateAverageAssetGrowthRate(inputs.assets);
  const averageGrowthPercent =
    averageGrowthRate === undefined
      ? undefined
      : Number((averageGrowthRate * 100).toFixed(1));

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="border-b border-brand-base/15 bg-brand-surface/50 px-4 py-2.5">
        <h2 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text uppercase">
          Your Assumptions
        </h2>
      </div>
      <SpecList.Root className="px-4">
        <SpecList.Row
          label="Retire at"
          value={String(inputs.retirementAge)}
          className="py-2"
        />
        <SpecList.Row
          label="Duration"
          value={`${String(inputs.retirementDuration)} yrs`}
          className="py-2"
        />
        <SpecList.Row
          label="Household"
          value={<span className="capitalize">{inputs.headCount}</span>}
          className="py-2"
        />
        <SpecList.Row
          label="Lifestyle"
          value={CALCULATOR_LIFESTYLE_LABELS[inputs.lifestyle]}
          className="py-2"
        />
        <SpecList.Row
          label="Monthly savings"
          value={`${formatFromUsd(inputs.monthlyContributionUsd, currency, "Exact")}/mo`}
          className="py-2"
        />
        <SpecList.Row
          label={`Assets (${String(inputs.assets.length)})`}
          value={
            <span className="inline-flex items-center gap-2">
              {averageGrowthPercent !== undefined && (
                <span className="inline-flex items-center gap-0.5 font-roboto-mono text-[10px] font-normal text-brand-text-light">
                  <Lucide.TrendingUp className="size-3" />
                  {averageGrowthPercent}%
                </span>
              )}
              <span>
                {formatFromUsd(inputs.currentSavingsUsd, currency, "Exact")}
              </span>
            </span>
          }
          className="py-2"
        />
      </SpecList.Root>
    </section>
  );
}

function buildResultsCrumbs(
  country: CountryT,
  editHref: string,
  setLocation: (href: string) => void,
): readonly FrameCrumb[] {
  return [
    {
      label: "Explore",
      onClick() {
        setLocation(paths.explore.hub.getHref());
      },
    },
    {
      label: "Destinations",
      onClick() {
        setLocation(paths.explore.destinations.getHref());
      },
    },
    {
      label: country.name,
      onClick() {
        setLocation(paths.explore.destination.getHref(country.slug));
      },
    },
    {
      label: "Calculator",
      onClick() {
        setLocation(editHref);
      },
    },
    { label: "Results" },
  ];
}

function CalculatorResultsHeader({
  inputs,
  editHref,
}: {
  readonly inputs: CalculatorInputs;
  readonly editHref: string;
}) {
  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Eyebrow>Projection Report</PageHeader.Eyebrow>
        <PageHeader.Title>
          Retiring in {inputs.targetCountry.name}
        </PageHeader.Title>
        <p className="mt-2 font-roboto-mono text-xs text-brand-text-muted">
          {inputs.headCount === "single" ? "Solo" : "Couple"} · Retiring at{" "}
          {inputs.retirementAge} for {inputs.retirementDuration} years · From{" "}
          {inputs.sourceCountry.name}
        </p>
      </PageHeader.Heading>

      <PageHeader.Actions>
        <ResultsCurrencyMenu />
        <Wouter.Link
          href={editHref}
          className={buttonVariants({
            variant: "outlineSquare",
            size: "md",
            className: "px-3.5",
          })}
        >
          <Lucide.SlidersHorizontal className="size-3.5" />
          <span>Adjust inputs</span>
        </Wouter.Link>
      </PageHeader.Actions>
    </PageHeader.Root>
  );
}

function ResultsCardsStack({ inputs }: { readonly inputs: CalculatorInputs }) {
  const totalCostUsd = calculateCountryRetirementCost(
    inputs,
    inputs.targetCountry,
    { shouldApplyLifestyle: true },
  );
  const homeTotalCostUsd = calculateCountryRetirementCost(
    inputs,
    inputs.sourceCountry,
    { shouldApplyLifestyle: false },
  );
  const yearsToRetire = Math.max(0, inputs.retirementAge - inputs.currentAge);
  const targetMonthlyTodayUsd = getPersonalizedExpenditure({
    expenditureUsd: inputs.expenditureUsd,
    headCount: inputs.headCount,
    sourceCountry: inputs.sourceCountry,
    targetCountry: inputs.targetCountry,
    lifestyle: inputs.lifestyle,
  });
  const targetMonthlyAtRetirementUsd = calculateMonthlySpendAtRetirement(
    targetMonthlyTodayUsd,
    inputs.targetCountry.inflationRate,
    yearsToRetire,
  );
  const funding = calculateFundingProjection(inputs, totalCostUsd);
  const wealthSeries = buildYearlyWealthSeries(inputs);

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <SummaryCard
        totalUsd={totalCostUsd}
        targetMonthlyAtRetirementUsd={targetMonthlyAtRetirementUsd}
        projectedRetirementFundUsd={funding.projectedRetirementFundUsd}
        shortfallUsd={funding.shortfallUsd}
        surplusUsd={funding.surplusUsd}
        isFullyFunded={funding.isFullyFunded}
        retirementAge={inputs.retirementAge}
        retirementDuration={inputs.retirementDuration}
        lifestyle={inputs.lifestyle}
        targetCountryName={inputs.targetCountry.name}
        targetCountryInflationRate={inputs.targetCountry.inflationRate}
      />
      <FinancialBreakdownCard
        series={wealthSeries}
        totalCostUsd={totalCostUsd}
        isFullyFunded={funding.isFullyFunded}
        retirementAge={inputs.retirementAge}
        targetCountryName={inputs.targetCountry.name}
      />
      <RequiredSavingsCard
        totalCostUsd={totalCostUsd}
        retirementAge={inputs.retirementAge}
        currentAge={inputs.currentAge}
        currentSavingsUsd={inputs.currentSavingsUsd}
        targetCountryName={inputs.targetCountry.name}
      />
      <BreakdownCard totalCostUsd={totalCostUsd} />
      <CompareHomeVsTargetCard
        targetTotalCostUsd={totalCostUsd}
        homeTotalCostUsd={homeTotalCostUsd}
        sourceCountry={inputs.sourceCountry}
        targetCountry={inputs.targetCountry}
      />
    </div>
  );
}

function CalculatorResultsBody({
  country,
  inputs,
  rawQuery,
}: {
  readonly country: CountryT;
  readonly inputs: CalculatorInputs;
  readonly rawQuery: string | undefined;
}) {
  const [, setLocation] = Wouter.useLocation();
  const editHref = paths.calculator.form.getHref(country.slug, rawQuery);

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={buildResultsCrumbs(country, editHref, setLocation)}
      isWide={true}
    >
      <CalculatorResultsHeader inputs={inputs} editHref={editHref} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="flex flex-col gap-5 lg:sticky lg:top-(--frame-sticky-offset) lg:self-start">
          <CalculatorResultsDestinationCard country={inputs.targetCountry} />
          <AssumptionsSidebarCard inputs={inputs} />
        </aside>

        <ResultsCardsStack inputs={inputs} />
      </div>
    </AppFrame>
  );
}

export function CalculatorResultsView() {
  ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Filler,
    Tooltip,
    Legend,
  );

  const { country: slug } = Wouter.useParams();
  const [parameters] = Wouter.useSearchParams();
  const rawQuery = parameters.get("q");

  return Result.match(getCountryBySlugResult(slug ?? ""), {
    onFailure: () => <CalculatorNotFoundView />,
    onSuccess: (country) =>
      Result.match(decodeCalculatorResultsResult(rawQuery, country), {
        onFailure: () => (
          <Wouter.Redirect
            to={paths.calculator.form.getHref(country.slug)}
            replace
          />
        ),
        onSuccess: (inputs) => (
          <CalculatorResultsBody
            country={country}
            inputs={inputs}
            rawQuery={rawQuery ?? undefined}
          />
        ),
      }),
  });
}
