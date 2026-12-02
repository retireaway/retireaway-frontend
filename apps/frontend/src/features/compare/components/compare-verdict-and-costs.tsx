import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { CompareRadar, gradeToScore } from "./compare-radar";
import { ComparisonBar } from "#/components/ui/comparison-bar";
import { MetricGrid } from "#/components/ui/metric-grid";
import { SpecList } from "#/components/ui/spec-list";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT, RatingKey } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

type Country30YrCost = ReturnType<typeof calculate30yr>;

const ALL_RATING_KEYS: readonly RatingKey[] = [
  "affordability",
  "healthcareQuality",
  "healthcareCost",
  "personalSafety",
  "politicalStability",
  "visaEase",
  "taxEnvironment",
  "infrastructure",
  "weatherComfort",
  "economy",
];

function tallyRatingLeads(left: CountryT, right: CountryT) {
  let leftEdges = 0;
  let rightEdges = 0;
  let tiedCount = 0;

  for (const key of ALL_RATING_KEYS) {
    const scoreLeft = gradeToScore(left.ratings[key]?.grade);
    const scoreRight = gradeToScore(right.ratings[key]?.grade);
    if (scoreLeft > scoreRight) {
      leftEdges += 1;
    } else if (scoreRight > scoreLeft) {
      rightEdges += 1;
    } else {
      tiedCount += 1;
    }
  }

  return { leftEdges, rightEdges, tiedCount };
}

function VerdictCostTakeaway({
  left,
  right,
  currency,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
  readonly currency: CurrencyT;
}) {
  const isSameMonthlyCost =
    left.expenditure.couple === right.expenditure.couple;

  if (isSameMonthlyCost) {
    return (
      <p className="text-sm leading-relaxed text-brand-text-muted">
        <strong className="font-medium text-brand-text">{left.name}</strong> and{" "}
        <strong className="font-medium text-brand-text">{right.name}</strong>{" "}
        have the same estimated monthly couple budget of{" "}
        <span className="font-roboto-mono text-brand-text">
          {formatFromUsd(left.expenditure.couple, currency, "Exact")}
        </span>
        .
      </p>
    );
  }

  const left30yr = calculate30yr(left);
  const right30yr = calculate30yr(right);
  const monthlyDiff = Math.abs(
    left.expenditure.couple - right.expenditure.couple,
  );
  const cheaperMonthly =
    left.expenditure.couple <= right.expenditure.couple ? left : right;
  const longTermDiff = Math.abs(
    left30yr.couple.inflated - right30yr.couple.inflated,
  );
  const cheaperLongTerm =
    left30yr.couple.inflated <= right30yr.couple.inflated ? left : right;

  return (
    <p className="text-sm leading-relaxed text-brand-text-muted">
      <strong className="font-medium text-brand-text">
        {cheaperMonthly.name}
      </strong>{" "}
      costs roughly{" "}
      <span className="font-roboto-mono font-medium text-brand-text">
        {formatFromUsd(monthlyDiff, currency, "Exact")}/mo
      </span>{" "}
      less for a couple today. Over a 30-year retirement adjusted for local
      inflation,{" "}
      <strong className="font-medium text-brand-text">
        {cheaperLongTerm.name}
      </strong>{" "}
      projects to save around{" "}
      <span className="font-roboto-mono font-medium text-brand-text">
        {formatFromUsd(longTermDiff, currency, "Compact")}
      </span>
      .
    </p>
  );
}

function VerdictScorecardGrid({
  leftName,
  rightName,
  leftMatchScore,
  rightMatchScore,
  tally,
}: {
  readonly leftName: string;
  readonly rightName: string;
  readonly leftMatchScore: number | undefined;
  readonly rightMatchScore: number | undefined;
  readonly tally: {
    readonly leftEdges: number;
    readonly rightEdges: number;
    readonly tiedCount: number;
  };
}) {
  return (
    <MetricGrid.Root className="grid-cols-1 sm:grid-cols-3">
      <MetricGrid.Cell className="border-b px-4 py-3.5 sm:border-r sm:border-b-0">
        <MetricGrid.Label className="flex items-center gap-1.5 text-[10px]">
          <span className="size-2 rounded-full bg-brand-primary" />
          {leftName}
        </MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 text-lg">
          {tally.leftEdges}
          <span className="ml-1 font-sans text-xs font-normal text-brand-text-muted">
            rating leads
          </span>
        </MetricGrid.Value>
        {leftMatchScore !== undefined && (
          <p className="mt-1 font-roboto-mono text-[11px] text-brand-primary">
            {leftMatchScore}% matchmaker fit
          </p>
        )}
      </MetricGrid.Cell>

      <MetricGrid.Cell className="border-b px-4 py-3.5 sm:border-r sm:border-b-0">
        <MetricGrid.Label className="flex items-center gap-1.5 text-[10px]">
          <span className="size-2 rounded-full bg-brand-accent" />
          {rightName}
        </MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 text-lg">
          {tally.rightEdges}
          <span className="ml-1 font-sans text-xs font-normal text-brand-text-muted">
            rating leads
          </span>
        </MetricGrid.Value>
        {rightMatchScore !== undefined && (
          <p className="mt-1 font-roboto-mono text-[11px] text-brand-accent">
            {rightMatchScore}% matchmaker fit
          </p>
        )}
      </MetricGrid.Cell>

      <MetricGrid.Cell className="px-4 py-3.5">
        <MetricGrid.Label className="text-[10px]">Tied Metrics</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 text-lg">
          {tally.tiedCount}
          <span className="ml-1 font-sans text-xs font-normal text-brand-text-muted">
            of {ALL_RATING_KEYS.length}
          </span>
        </MetricGrid.Value>
        <p className="mt-1 font-roboto-mono text-[11px] text-brand-text-light">
          Equal letter grade
        </p>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

export function CompareVerdictSection({
  left,
  right,
  leftMatchScore,
  rightMatchScore,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
  readonly leftMatchScore?: number | undefined;
  readonly rightMatchScore?: number | undefined;
}) {
  const [currency] = useCurrency();
  const tally = tallyRatingLeads(left, right);

  return (
    <section id="verdict" className="scroll-mt-8">
      <div className="border-b border-brand-base/15 pb-3">
        <Eyebrow>01 · Overview</Eyebrow>
        <SectionTitle className="mt-1">At a Glance</SectionTitle>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="flex flex-col gap-5">
          <VerdictCostTakeaway left={left} right={right} currency={currency} />
          <VerdictScorecardGrid
            leftName={left.name}
            rightName={right.name}
            leftMatchScore={leftMatchScore}
            rightMatchScore={rightMatchScore}
            tally={tally}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="border border-brand-base/20 bg-brand-surface-light p-3.5">
              <Eyebrow className="text-brand-primary">
                {left.name} Profile
              </Eyebrow>
              <p className="mt-1 text-xs text-brand-text-muted">
                {left.subregion} · {left.climate} · {left.englishUsage} English
              </p>
            </div>
            <div className="border border-brand-base/20 bg-brand-surface-light p-3.5">
              <Eyebrow className="text-brand-accent">
                {right.name} Profile
              </Eyebrow>
              <p className="mt-1 text-xs text-brand-text-muted">
                {right.subregion} · {right.climate} · {right.englishUsage}{" "}
                English
              </p>
            </div>
          </div>
        </div>

        <div className="border border-brand-base/20 bg-brand-surface/35 p-4 sm:p-5">
          <CompareRadar left={left} right={right} />
        </div>
      </div>
    </section>
  );
}

function CountryCostBreakdownCard({
  country,
  cost30,
  currency,
  isPrimaryTone,
  hasAnyRent,
}: {
  readonly country: CountryT;
  readonly cost30: Country30YrCost;
  readonly currency: CurrencyT;
  readonly isPrimaryTone: boolean;
  readonly hasAnyRent: boolean;
}) {
  const { propertyRentMin, propertyRentMax } = country;
  const rentDisplay =
    typeof propertyRentMin === "number" && typeof propertyRentMax === "number"
      ? `${formatFromUsd(propertyRentMin, currency, "Exact")} – ${formatFromUsd(propertyRentMax, currency, "Exact")}`
      : "—";

  return (
    <div className="border border-brand-base/20 bg-brand-surface-light">
      <div className="flex items-center justify-between border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3">
        <span className="flex items-center gap-2 font-roboto-mono text-xs font-medium text-brand-text">
          <span
            className={`size-2 rounded-full ${
              isPrimaryTone ? "bg-brand-primary" : "bg-brand-accent"
            }`}
          />
          {country.name}
        </span>
        <span className="font-roboto-mono text-[10px] text-brand-text-muted">
          {Number((country.inflationRate * 100).toFixed(1))}% inflation
        </span>
      </div>

      <SpecList.Root className="px-4">
        <SpecList.Row
          label="Annual cost (single)"
          value={formatFromUsd(country.expenditure.single * 12, currency, "Exact")}
        />
        <SpecList.Row
          label="Annual cost (couple)"
          value={formatFromUsd(country.expenditure.couple * 12, currency, "Exact")}
        />
        <SpecList.Row
          label="30-year single (inflated)"
          value={formatFromUsd(cost30.single.inflated, currency, "Compact")}
        />
        <SpecList.Row
          label="30-year couple (inflated)"
          value={formatFromUsd(cost30.couple.inflated, currency, "Compact")}
        />
        {hasAnyRent && (
          <SpecList.Row label="Typical monthly rent" value={rentDisplay} />
        )}
      </SpecList.Root>

      <div className="border-t border-brand-base/15 bg-brand-surface/35 px-4 py-3">
        <Wouter.Link
          href={paths.calculator.form.getHref(country.slug)}
          className={`inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium underline underline-offset-4 ${
            isPrimaryTone ? "text-brand-primary" : "text-brand-accent"
          }`}
        >
          <Lucide.Calculator className="size-3.5" />
          Open {country.name} cost calculator
        </Wouter.Link>
      </div>
    </div>
  );
}

function CostComparisonBarsGrid({
  left,
  right,
  left30yrInflated,
  right30yrInflated,
  currency,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
  readonly left30yrInflated: number;
  readonly right30yrInflated: number;
  readonly currency: CurrencyT;
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
      <ComparisonBar
        title="Monthly · Single"
        firstLabel={left.name}
        secondLabel={right.name}
        firstAmount={left.expenditure.single}
        secondAmount={right.expenditure.single}
        firstDisplay={formatFromUsd(left.expenditure.single, currency, "Exact")}
        secondDisplay={formatFromUsd(right.expenditure.single, currency, "Exact")}
      />
      <ComparisonBar
        title="Monthly · Couple"
        firstLabel={left.name}
        secondLabel={right.name}
        firstAmount={left.expenditure.couple}
        secondAmount={right.expenditure.couple}
        firstDisplay={formatFromUsd(left.expenditure.couple, currency, "Exact")}
        secondDisplay={formatFromUsd(right.expenditure.couple, currency, "Exact")}
      />
      <ComparisonBar
        title="30-Year Inflated · Couple"
        firstLabel={left.name}
        secondLabel={right.name}
        firstAmount={left30yrInflated}
        secondAmount={right30yrInflated}
        firstDisplay={formatFromUsd(left30yrInflated, currency, "Compact")}
        secondDisplay={formatFromUsd(right30yrInflated, currency, "Compact")}
      />
    </div>
  );
}

export function CompareCostsSection({
  left,
  right,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  const [currency] = useCurrency();
  const left30yr = calculate30yr(left);
  const right30yr = calculate30yr(right);

  const hasAnyRent =
    (typeof left.propertyRentMin === "number" &&
      typeof left.propertyRentMax === "number") ||
    (typeof right.propertyRentMin === "number" &&
      typeof right.propertyRentMax === "number");

  return (
    <section
      id="costs"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-brand-base/15 pb-3">
        <div>
          <Eyebrow>02 · Financials</Eyebrow>
          <SectionTitle className="mt-1">
            Cost of Living &amp; 30-Year Projection
          </SectionTitle>
        </div>
        <span className="font-roboto-mono text-[11px] text-brand-text-light">
          Displayed in {currency.code.toUpperCase()}
        </span>
      </div>

      <CostComparisonBarsGrid
        left={left}
        right={right}
        left30yrInflated={left30yr.couple.inflated}
        right30yrInflated={right30yr.couple.inflated}
        currency={currency}
      />

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <CountryCostBreakdownCard
          country={left}
          cost30={left30yr}
          currency={currency}
          isPrimaryTone={true}
          hasAnyRent={hasAnyRent}
        />
        <CountryCostBreakdownCard
          country={right}
          cost30={right30yr}
          currency={currency}
          isPrimaryTone={false}
          hasAnyRent={hasAnyRent}
        />
      </div>
    </section>
  );
}
