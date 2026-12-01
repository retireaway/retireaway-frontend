import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { CompareRadar } from "./compare-radar";
import { useCurrency } from "#/contexts/currency";
import { useSession } from "#/contexts/session";
import type { CountryT, RatingKey } from "#/types/country";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

type PairProps = {
  readonly left: CountryT;
  readonly right: CountryT;
};

type VerdictProps = PairProps & {
  readonly leftMatchScore?: number | undefined;
  readonly rightMatchScore?: number | undefined;
};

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

const LIVABILITY_METRICS: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "healthcareQuality", label: "Healthcare Quality" },
  { key: "healthcareCost", label: "Healthcare Cost" },
  { key: "personalSafety", label: "Personal Safety" },
  { key: "politicalStability", label: "Political Stability" },
  { key: "infrastructure", label: "Infrastructure" },
];

const VALUE_ACCESS_METRICS: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "affordability", label: "Affordability" },
  { key: "taxEnvironment", label: "Tax Environment" },
  { key: "visaEase", label: "Visa Ease" },
  { key: "weatherComfort", label: "Weather Comfort" },
  { key: "economy", label: "Economy" },
];

function gradeScore(grade: string | undefined): number {
  switch (grade) {
    case "A": {
      return 4;
    }

    case "B": {
      return 3;
    }

    case "C": {
      return 2;
    }

    case "D": {
      return 1;
    }

    case undefined: {
      return 0;
    }

    default: {
      return 0;
    }
  }
}

export function VerdictSection({
  left,
  right,
  leftMatchScore,
  rightMatchScore,
}: VerdictProps) {
  const [currency] = useCurrency();

  const left30yr = calculate30yr(left);
  const right30yr = calculate30yr(right);

  const monthlyCoupleDiff = Math.abs(
    left.expenditure.couple - right.expenditure.couple,
  );
  const cheaperMonthly =
    left.expenditure.couple <= right.expenditure.couple ? left : right;
  const isSameMonthlyCost = left.expenditure.couple === right.expenditure.couple;

  const longTermDiff = Math.abs(
    left30yr.couple.inflated - right30yr.couple.inflated,
  );
  const cheaperLongTerm =
    left30yr.couple.inflated <= right30yr.couple.inflated ? left : right;

  let leftEdges = 0;
  let rightEdges = 0;
  let tiedCount = 0;

  for (const key of ALL_RATING_KEYS) {
    const scoreLeft = gradeScore(left.ratings[key]?.grade);
    const scoreRight = gradeScore(right.ratings[key]?.grade);
    if (scoreLeft > scoreRight) {
      leftEdges += 1;
    } else if (scoreRight > scoreLeft) {
      rightEdges += 1;
    } else {
      tiedCount += 1;
    }
  }

  return (
    <section id="verdict" className="scroll-mt-8">
      <div className="border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          01 · Overview
        </span>
        <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
          At a Glance
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Editorial Takeaways */}
        <div className="flex flex-col gap-5">
          <p className="text-sm leading-relaxed text-brand-text-muted">
            {isSameMonthlyCost ? (
              <>
                <strong className="font-medium text-brand-text">
                  {left.name}
                </strong>{" "}
                and{" "}
                <strong className="font-medium text-brand-text">
                  {right.name}
                </strong>{" "}
                have the same estimated monthly couple budget of{" "}
                <span className="font-roboto-mono text-brand-text">
                  {formatFromUsd(left.expenditure.couple, currency, "Exact")}
                </span>
                .
              </>
            ) : (
              <>
                <strong className="font-medium text-brand-text">
                  {cheaperMonthly.name}
                </strong>{" "}
                costs roughly{" "}
                <span className="font-roboto-mono font-medium text-brand-text">
                  {formatFromUsd(monthlyCoupleDiff, currency, "Exact")}/mo
                </span>{" "}
                less for a couple today. Over a 30-year retirement adjusted for
                local inflation,{" "}
                <strong className="font-medium text-brand-text">
                  {cheaperLongTerm.name}
                </strong>{" "}
                projects to save around{" "}
                <span className="font-roboto-mono font-medium text-brand-text">
                  {formatFromUsd(longTermDiff, currency, "Compact")}
                </span>
                .
              </>
            )}
          </p>

          {/* Dashed summary scorecard */}
          <dl className="grid grid-cols-1 border border-dashed border-brand-base/30 bg-brand-surface/40 sm:grid-cols-3 sm:divide-x sm:divide-dashed sm:divide-brand-base/25">
            <div className="border-b border-dashed border-brand-base/25 px-4 py-3.5 sm:border-b-0">
              <dt className="flex items-center gap-1.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                <span className="size-2 rounded-full bg-brand-primary" />
                {left.name}
              </dt>
              <dd className="mt-1.5 font-roboto-mono text-lg font-medium text-brand-text">
                {leftEdges}
                <span className="ml-1 text-xs font-normal text-brand-text-muted">
                  rating leads
                </span>
              </dd>
              {leftMatchScore !== undefined && (
                <p className="mt-1 font-roboto-mono text-[11px] text-brand-primary">
                  {leftMatchScore}% matchmaker fit
                </p>
              )}
            </div>

            <div className="border-b border-dashed border-brand-base/25 px-4 py-3.5 sm:border-b-0">
              <dt className="flex items-center gap-1.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                <span className="size-2 rounded-full bg-brand-accent" />
                {right.name}
              </dt>
              <dd className="mt-1.5 font-roboto-mono text-lg font-medium text-brand-text">
                {rightEdges}
                <span className="ml-1 text-xs font-normal text-brand-text-muted">
                  rating leads
                </span>
              </dd>
              {rightMatchScore !== undefined && (
                <p className="mt-1 font-roboto-mono text-[11px] text-brand-accent">
                  {rightMatchScore}% matchmaker fit
                </p>
              )}
            </div>

            <div className="px-4 py-3.5">
              <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Tied Metrics
              </dt>
              <dd className="mt-1.5 font-roboto-mono text-lg font-medium text-brand-text">
                {tiedCount}
                <span className="ml-1 text-xs font-normal text-brand-text-muted">
                  of {ALL_RATING_KEYS.length}
                </span>
              </dd>
              <p className="mt-1 font-roboto-mono text-[11px] text-brand-text-light">
                Equal letter grade
              </p>
            </div>
          </dl>

          {/* Climate & Region contrast chips */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="border border-brand-base/20 bg-brand-surface-light p-3.5">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
                {left.name} Profile
              </span>
              <p className="mt-1 text-xs text-brand-text-muted">
                {left.subregion} · {left.climate} · {left.englishUsage} English
              </p>
            </div>
            <div className="border border-brand-base/20 bg-brand-surface-light p-3.5">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-accent uppercase">
                {right.name} Profile
              </span>
              <p className="mt-1 text-xs text-brand-text-muted">
                {right.subregion} · {right.climate} · {right.englishUsage}{" "}
                English
              </p>
            </div>
          </div>
        </div>

        {/* Dual-Dataset Radar Chart */}
        <div className="border border-brand-base/20 bg-brand-surface/35 p-4 sm:p-5">
          <CompareRadar left={left} right={right} />
        </div>
      </div>
    </section>
  );
}

export function CostComparisonSection({ left, right }: PairProps) {
  const [currency] = useCurrency();
  const left30yr = calculate30yr(left);
  const right30yr = calculate30yr(right);

  const leftRentMin = left.propertyRentMin;
  const leftRentMax = left.propertyRentMax;
  const rightRentMin = right.propertyRentMin;
  const rightRentMax = right.propertyRentMax;

  const hasAnyRent =
    (typeof leftRentMin === "number" && typeof leftRentMax === "number") ||
    (typeof rightRentMin === "number" && typeof rightRentMax === "number");

  return (
    <section
      id="costs"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-brand-base/15 pb-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            02 · Financials
          </span>
          <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
            Cost of Living & 30-Year Projection
          </h2>
        </div>
        <span className="font-roboto-mono text-[11px] text-brand-text-light">
          Displayed in {currency.code.toUpperCase()}
        </span>
      </div>

      {/* Visual Cost Comparison Bars */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        <CostBarCard
          title="Monthly · Single"
          leftName={left.name}
          rightName={right.name}
          leftAmount={left.expenditure.single}
          rightAmount={right.expenditure.single}
          leftDisplay={formatFromUsd(left.expenditure.single, currency, "Exact")}
          rightDisplay={formatFromUsd(
            right.expenditure.single,
            currency,
            "Exact",
          )}
        />
        <CostBarCard
          title="Monthly · Couple"
          leftName={left.name}
          rightName={right.name}
          leftAmount={left.expenditure.couple}
          rightAmount={right.expenditure.couple}
          leftDisplay={formatFromUsd(left.expenditure.couple, currency, "Exact")}
          rightDisplay={formatFromUsd(
            right.expenditure.couple,
            currency,
            "Exact",
          )}
        />
        <CostBarCard
          title="30-Year Inflated · Couple"
          leftName={left.name}
          rightName={right.name}
          leftAmount={left30yr.couple.inflated}
          rightAmount={right30yr.couple.inflated}
          leftDisplay={formatFromUsd(
            left30yr.couple.inflated,
            currency,
            "Compact",
          )}
          rightDisplay={formatFromUsd(
            right30yr.couple.inflated,
            currency,
            "Compact",
          )}
        />
      </div>

      {/* Detailed Financial Specs Dashed Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {[
          {
            country: left,
            cost30: left30yr,
            accentClass: "text-brand-primary",
            dotClass: "bg-brand-primary",
            rentMin: leftRentMin,
            rentMax: leftRentMax,
          },
          {
            country: right,
            cost30: right30yr,
            accentClass: "text-brand-accent",
            dotClass: "bg-brand-accent",
            rentMin: rightRentMin,
            rentMax: rightRentMax,
          },
        ].map(({ country, cost30, accentClass, dotClass, rentMin, rentMax }) => (
          <div
            key={country.id}
            className="border border-brand-base/20 bg-brand-surface-light"
          >
            <div className="flex items-center justify-between border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3">
              <span className="flex items-center gap-2 font-roboto-mono text-xs font-medium text-brand-text">
                <span className={`size-2 rounded-full ${dotClass}`} />
                {country.name}
              </span>
              <span className="font-roboto-mono text-[10px] text-brand-text-muted">
                {Number((country.inflationRate * 100).toFixed(1))}% inflation
              </span>
            </div>

            <dl className="divide-y divide-dashed divide-brand-base/25 px-4">
              <SpecRow
                label="Annual cost (single)"
                value={formatFromUsd(
                  country.expenditure.single * 12,
                  currency,
                  "Exact",
                )}
              />
              <SpecRow
                label="Annual cost (couple)"
                value={formatFromUsd(
                  country.expenditure.couple * 12,
                  currency,
                  "Exact",
                )}
              />
              <SpecRow
                label="30-year single (inflated)"
                value={formatFromUsd(
                  cost30.single.inflated,
                  currency,
                  "Compact",
                )}
              />
              <SpecRow
                label="30-year couple (inflated)"
                value={formatFromUsd(
                  cost30.couple.inflated,
                  currency,
                  "Compact",
                )}
              />
              {hasAnyRent && (
                <SpecRow
                  label="Typical monthly rent"
                  value={
                    typeof rentMin === "number" && typeof rentMax === "number"
                      ? `${formatFromUsd(rentMin, currency, "Exact")} – ${formatFromUsd(rentMax, currency, "Exact")}`
                      : "—"
                  }
                />
              )}
            </dl>

            <div className="border-t border-brand-base/15 bg-brand-surface/35 px-4 py-3">
              <Wouter.Link
                href={`/calculator/${country.slug}`}
                className={`inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium underline underline-offset-4 ${accentClass}`}
              >
                <Lucide.Calculator className="size-3.5" />
                Open {country.name} cost calculator
              </Wouter.Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function QualityRatingsSection({ left, right }: PairProps) {
  return (
    <section
      id="ratings"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          03 · Scorecard
        </span>
        <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
          Quality of Life & Ratings
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RatingGroupCard
          title="Livability, Healthcare & Safety"
          metrics={LIVABILITY_METRICS}
          left={left}
          right={right}
        />
        <RatingGroupCard
          title="Value, Visas & Environment"
          metrics={VALUE_ACCESS_METRICS}
          left={left}
          right={right}
        />
      </div>
    </section>
  );
}

export function VisasAndTaxSection({ left, right }: PairProps) {
  return (
    <section
      id="visas-tax"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          04 · Residency & Fiscal Rules
        </span>
        <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
          Visas & Tax Environment
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CountryVisaTaxColumn country={left} dotClass="bg-brand-primary" />
        <CountryVisaTaxColumn country={right} dotClass="bg-brand-accent" />
      </div>
    </section>
  );
}

export function LifestyleSection({ left, right }: PairProps) {
  const rows: ReadonlyArray<{
    readonly label: string;
    readonly leftValue: string;
    readonly rightValue: string;
  }> = [
    {
      label: "Climate",
      leftValue: formatClimate(left),
      rightValue: formatClimate(right),
    },
    {
      label: "English Usage",
      leftValue: left.englishUsage,
      rightValue: right.englishUsage,
    },
    {
      label: "Official Languages",
      leftValue: left.languages?.official.join(", ") ?? "—",
      rightValue: right.languages?.official.join(", ") ?? "—",
    },
    {
      label: "Retirement Community",
      leftValue: left.retirementCommunity,
      rightValue: right.retirementCommunity,
    },
    {
      label: "Population Density",
      leftValue: left.populationDensity,
      rightValue: right.populationDensity,
    },
    {
      label: "Life Expectancy (Overall / 65+)",
      leftValue: `${String(left.lifeExpectancy)} yrs / ${String(left.lifeExpectancyAfter65)} yrs`,
      rightValue: `${String(right.lifeExpectancy)} yrs / ${String(right.lifeExpectancyAfter65)} yrs`,
    },
  ];

  return (
    <section
      id="lifestyle"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          05 · Day-to-Day Life
        </span>
        <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
          Lifestyle, Climate & Demographics
        </h2>
      </div>

      <div className="mt-6 border border-dashed border-brand-base/30 bg-brand-surface-light">
        <div className="hidden grid-cols-[1.2fr_1fr_1fr] border-b border-dashed border-brand-base/25 bg-brand-surface/50 px-4 py-2.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase sm:grid">
          <span>Topic</span>
          <span className="flex items-center gap-1.5 text-brand-text">
            <span className="size-2 rounded-full bg-brand-primary" />
            {left.name}
          </span>
          <span className="flex items-center gap-1.5 text-brand-text">
            <span className="size-2 rounded-full bg-brand-accent" />
            {right.name}
          </span>
        </div>

        <dl className="divide-y divide-dashed divide-brand-base/25">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-2 px-4 py-3.5 sm:grid-cols-[1.2fr_1fr_1fr] sm:items-center sm:gap-4"
            >
              <dt className="font-roboto-mono text-[11px] tracking-wide text-brand-text-light uppercase">
                {row.label}
              </dt>
              <dd className="text-xs text-brand-text sm:text-sm">
                <span className="mr-2 font-roboto-mono text-[10px] text-brand-primary sm:hidden">
                  {left.name}:
                </span>
                {row.leftValue}
              </dd>
              <dd className="text-xs text-brand-text sm:text-sm">
                <span className="mr-2 font-roboto-mono text-[10px] text-brand-accent sm:hidden">
                  {right.name}:
                </span>
                {row.rightValue}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ProsConsSection({ left, right }: PairProps) {
  return (
    <section
      id="pros-cons"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          06 · Trade-offs
        </span>
        <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
          Strengths & Considerations
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {[
          { country: left, dotClass: "bg-brand-primary" },
          { country: right, dotClass: "bg-brand-accent" },
        ].map(({ country, dotClass }) => (
          <div
            key={country.id}
            className="flex flex-col gap-5 border border-brand-base/20 bg-brand-surface-light p-5"
          >
            <div className="flex items-center gap-2 border-b border-brand-base/15 pb-3">
              <span className={`size-2.5 rounded-full ${dotClass}`} />
              <h3 className="text-base font-semibold tracking-tight text-brand-text">
                {country.name}
              </h3>
            </div>

            <div>
              <span className="flex items-center gap-1.5 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-primary uppercase">
                <Lucide.CircleCheck className="size-3.5" />
                Pros
              </span>
              <ul className="mt-3 flex flex-col gap-3">
                {country.pros.map((pro) => (
                  <li key={pro.title}>
                    <p className="text-xs font-semibold text-brand-text sm:text-sm">
                      {pro.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-brand-text-muted">
                      {pro.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-brand-base/15 pt-4">
              <span className="flex items-center gap-1.5 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-accent uppercase">
                <Lucide.AlertCircle className="size-3.5" />
                Cons
              </span>
              <ul className="mt-3 flex flex-col gap-3">
                {country.cons.map((con) => (
                  <li key={con.title}>
                    <p className="text-xs font-semibold text-brand-text sm:text-sm">
                      {con.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-brand-text-muted">
                      {con.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CitiesAndNextStepsSection({ left, right }: PairProps) {
  const session = useSession();

  function getPlanHref(country: CountryT): string {
    return session.tag === "Authenticated"
      ? `/plans?create=${country.slug}`
      : `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`;
  }

  return (
    <section
      id="cities"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          07 · Places & Next Steps
        </span>
        <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
          Popular Cities & Starting a Plan
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {[
          { country: left, dotClass: "bg-brand-primary" },
          { country: right, dotClass: "bg-brand-accent" },
        ].map(({ country, dotClass }) => (
          <div
            key={country.id}
            className="flex flex-col border border-brand-base/20 bg-brand-surface-light p-5"
          >
            <div className="flex items-center gap-2 border-b border-brand-base/15 pb-3">
              <span className={`size-2.5 rounded-full ${dotClass}`} />
              <h3 className="text-base font-semibold tracking-tight text-brand-text">
                Where Retirees Live in {country.name}
              </h3>
            </div>

            <ul className="mt-3 flex-1 divide-y divide-brand-base/15">
              {country.cities.map((city) => (
                <li key={city.name} className="py-3 first:pt-1 last:pb-1">
                  <p className="text-sm font-medium text-brand-text">
                    {city.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                    {city.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-base/15 pt-4">
              <Wouter.Link
                href={`/explore/destinations/${country.slug}`}
                className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
              >
                Full {country.name} guide
              </Wouter.Link>

              <Wouter.Link
                href={getPlanHref(country)}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                <Lucide.Plus className="size-3.5" />
                Start {country.name} plan
              </Wouter.Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CostBarCard({
  title,
  leftName,
  rightName,
  leftAmount,
  rightAmount,
  leftDisplay,
  rightDisplay,
}: {
  readonly title: string;
  readonly leftName: string;
  readonly rightName: string;
  readonly leftAmount: number;
  readonly rightAmount: number;
  readonly leftDisplay: string;
  readonly rightDisplay: string;
}) {
  const maxAmount = Math.max(leftAmount, rightAmount, 1);
  const leftPercent = Math.max(10, Math.round((leftAmount / maxAmount) * 100));
  const rightPercent = Math.max(
    10,
    Math.round((rightAmount / maxAmount) * 100),
  );

  return (
    <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 p-4">
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        {title}
      </span>

      <div className="mt-4 flex flex-col gap-3.5">
        <div>
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="truncate font-medium text-brand-text">
              {leftName}
            </span>
            <span className="shrink-0 font-roboto-mono font-medium text-brand-text">
              {leftDisplay}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full bg-brand-base/10">
            <div
              className="h-full bg-brand-primary"
              style={{ width: `${String(leftPercent)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="truncate font-medium text-brand-text">
              {rightName}
            </span>
            <span className="shrink-0 font-roboto-mono font-medium text-brand-text">
              {rightDisplay}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full bg-brand-base/10">
            <div
              className="h-full bg-brand-accent"
              style={{ width: `${String(rightPercent)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecRow({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2.5">
      <dt className="text-xs text-brand-text-muted">{label}</dt>
      <dd className="shrink-0 font-roboto-mono text-xs font-medium text-brand-text">
        {value}
      </dd>
    </div>
  );
}

function RatingGroupCard({
  title,
  metrics,
  left,
  right,
}: {
  readonly title: string;
  readonly metrics: ReadonlyArray<{
    readonly key: RatingKey;
    readonly label: string;
  }>;
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  return (
    <div className="border border-brand-base/20 bg-brand-surface-light">
      <div className="border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3">
        <h3 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text uppercase">
          {title}
        </h3>
      </div>

      <div className="divide-y divide-dashed divide-brand-base/25">
        {metrics.map((metric) => {
          const leftRating = left.ratings[metric.key];
          const rightRating = right.ratings[metric.key];
          const leftPoints = gradeScore(leftRating?.grade);
          const rightPoints = gradeScore(rightRating?.grade);
          const isLeftHigher = leftPoints > rightPoints;
          const isRightHigher = rightPoints > leftPoints;

          return (
            <div key={metric.key} className="px-4 py-3">
              <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                {metric.label}
              </span>

              <div className="mt-2 grid grid-cols-2 gap-3">
                <div
                  className={`flex items-center justify-between gap-2 border px-2.5 py-2 ${
                    isLeftHigher
                      ? "border-brand-primary/40 bg-brand-primary/5"
                      : "border-brand-base/15 bg-brand-surface/30"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block truncate font-roboto-mono text-[10px] text-brand-text-light">
                      {left.name}
                    </span>
                    <span className="block truncate text-xs text-brand-text-muted">
                      {leftRating?.label ?? "—"}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-roboto-mono text-sm font-semibold ${
                      isLeftHigher ? "text-brand-primary" : "text-brand-text"
                    }`}
                  >
                    {leftRating?.grade ?? "—"}
                  </span>
                </div>

                <div
                  className={`flex items-center justify-between gap-2 border px-2.5 py-2 ${
                    isRightHigher
                      ? "border-brand-accent/40 bg-brand-accent/5"
                      : "border-brand-base/15 bg-brand-surface/30"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block truncate font-roboto-mono text-[10px] text-brand-text-light">
                      {right.name}
                    </span>
                    <span className="block truncate text-xs text-brand-text-muted">
                      {rightRating?.label ?? "—"}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-roboto-mono text-sm font-semibold ${
                      isRightHigher ? "text-brand-accent" : "text-brand-text"
                    }`}
                  >
                    {rightRating?.grade ?? "—"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CountryVisaTaxColumn({
  country,
  dotClass,
}: {
  readonly country: CountryT;
  readonly dotClass: string;
}) {
  const visas = country.visas ?? [];
  const { taxRates } = country;

  return (
    <div className="flex flex-col gap-5 border border-brand-base/20 bg-brand-surface-light p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-base/15 pb-3">
        <div className="flex items-center gap-2">
          <span className={`size-2.5 rounded-full ${dotClass}`} />
          <h3 className="text-base font-semibold tracking-tight text-brand-text">
            {country.name}
          </h3>
        </div>
        <span className="font-roboto-mono text-[11px] text-brand-text-muted">
          Visa {country.ratings.visaEase.grade} · Tax{" "}
          {country.ratings.taxEnvironment.grade}
        </span>
      </div>

      {/* Visas */}
      <div>
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          Residency & Visa Pathways
        </span>
        {visas.length === 0 ? (
          <p className="mt-2 text-xs text-brand-text-muted">
            Visa ease rated {country.ratings.visaEase.label} (
            {country.ratings.visaEase.grade}). See the full destination guide
            for current consular requirements.
          </p>
        ) : (
          <ul className="mt-2.5 flex flex-col gap-3">
            {visas.slice(0, 3).map((visa) => (
              <li
                key={visa.name}
                className="border border-brand-base/15 bg-brand-surface/35 p-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-brand-text">
                    {visa.name}
                  </p>
                  <span className="font-roboto-mono text-[10px] text-brand-primary">
                    {visa.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
                  {visa.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Tax rates */}
      <div className="mt-auto border-t border-brand-base/15 pt-4">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          Tax Snapshot ({country.ratings.taxEnvironment.label})
        </span>
        {taxRates === undefined ? (
          <p className="mt-2 text-xs text-brand-text-muted">
            Tax environment rated {country.ratings.taxEnvironment.label} (
            {country.ratings.taxEnvironment.grade}).
          </p>
        ) : (
          <>
            <dl className="mt-2.5 grid grid-cols-2 border border-dashed border-brand-base/30">
              <div className="border-r border-b border-dashed border-brand-base/25 px-3 py-2">
                <dt className="font-roboto-mono text-[9px] text-brand-text-light uppercase">
                  Income Tax
                </dt>
                <dd className="mt-0.5 font-roboto-mono text-xs text-brand-text">
                  {taxRates.personalIncomeTax ?? "—"}
                </dd>
              </div>
              <div className="border-b border-dashed border-brand-base/25 px-3 py-2">
                <dt className="font-roboto-mono text-[9px] text-brand-text-light uppercase">
                  Capital Gains
                </dt>
                <dd className="mt-0.5 font-roboto-mono text-xs text-brand-text">
                  {taxRates.capitalGainsTax ?? "—"}
                </dd>
              </div>
              <div className="border-r border-dashed border-brand-base/25 px-3 py-2">
                <dt className="font-roboto-mono text-[9px] text-brand-text-light uppercase">
                  Property Tax
                </dt>
                <dd className="mt-0.5 font-roboto-mono text-xs text-brand-text">
                  {taxRates.propertyTax ?? "—"}
                </dd>
              </div>
              <div className="px-3 py-2">
                <dt className="font-roboto-mono text-[9px] text-brand-text-light uppercase">
                  VAT / Sales
                </dt>
                <dd className="mt-0.5 font-roboto-mono text-xs text-brand-text">
                  {taxRates.vat ?? "—"}
                </dd>
              </div>
            </dl>
            {taxRates.description !== undefined && (
              <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted">
                {taxRates.description}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function formatClimate(country: CountryT): string {
  if (
    typeof country.minTemperature === "number" &&
    typeof country.maxTemperature === "number"
  ) {
    return `${country.climate} (${String(country.minTemperature)}°C – ${String(country.maxTemperature)}°C)`;
  }

  if (typeof country.averageTemperature === "number") {
    return `${country.climate} (avg ${String(country.averageTemperature)}°C)`;
  }

  return country.climate;
}
