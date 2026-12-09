import type { ChartOptions } from "chart.js";
import * as Lucide from "lucide-react";
import { Bar, Doughnut } from "react-chartjs-2";
import * as Wouter from "wouter";
import { Button } from "#/components/ui/button";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import {
  CALCULATOR_LIFESTYLE_LABELS,
  type CalculatorLifestyle,
  calculateSavingsProjection,
  type SavingsProjection,
} from "#/features/calculator/utils/calculator-math";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import { formatCurrency, formatFromUsd, fromUsd } from "#/utils/currency";

const BREAKDOWN_CATEGORIES = [
  { label: "Housing & Utilities", share: 0.4, color: "#1c3b30" },
  { label: "Groceries", share: 0.25, color: "#3b6b59" },
  { label: "Dining & Leisure", share: 0.15, color: "#7c998b" },
  { label: "Transportation", share: 0.1, color: "#b4442e" },
  { label: "Healthcare & Misc", share: 0.1, color: "#c7b6a1" },
] as const;

function SummaryMetricsStrip({
  targetMonthlyAtRetirementUsd,
  projectedRetirementFundUsd,
  shortfallUsd,
  surplusUsd,
  isFullyFunded,
  retirementAge,
  targetCountryName,
  currency,
}: {
  readonly targetMonthlyAtRetirementUsd: number;
  readonly projectedRetirementFundUsd: number;
  readonly shortfallUsd: number;
  readonly surplusUsd: number;
  readonly isFullyFunded: boolean;
  readonly retirementAge: number;
  readonly targetCountryName: string;
  readonly currency: CurrencyT;
}) {
  const surplusDisplay =
    surplusUsd > 0
      ? `+${formatFromUsd(surplusUsd, currency, "Compact")}`
      : formatFromUsd(0, currency, "Exact");

  return (
    <MetricGrid.Root className="grid-cols-1 border-x-0 border-b-0 sm:grid-cols-3">
      <MetricGrid.Cell className="border-b px-4 py-3.5 sm:border-r sm:border-b-0">
        <MetricGrid.Label>
          {targetCountryName} at age {retirementAge}
        </MetricGrid.Label>
        <MetricGrid.Value className="mt-1">
          {formatFromUsd(targetMonthlyAtRetirementUsd, currency, "Exact")}/mo
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-b px-4 py-3.5 sm:border-r sm:border-b-0">
        <MetricGrid.Label>
          Retirement fund at age {retirementAge}
        </MetricGrid.Label>
        <MetricGrid.Value className="mt-1">
          {formatFromUsd(projectedRetirementFundUsd, currency, "Compact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell
        className={
          isFullyFunded
            ? "bg-brand-primary px-4 py-3.5"
            : "bg-brand-accent px-4 py-3.5"
        }
      >
        <MetricGrid.Label className="text-white/80">
          {isFullyFunded ? "Projected surplus" : "Projected deficit"}
        </MetricGrid.Label>
        <MetricGrid.Value className="mt-1 text-white">
          {isFullyFunded
            ? surplusDisplay
            : `-${formatFromUsd(shortfallUsd, currency, "Compact")}`}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

export function SummaryCard({
  totalUsd,
  targetMonthlyAtRetirementUsd,
  projectedRetirementFundUsd,
  shortfallUsd,
  surplusUsd,
  isFullyFunded,
  retirementAge,
  retirementDuration,
  lifestyle,
  targetCountryName,
  targetCountryInflationRate,
}: {
  readonly totalUsd: number;
  readonly targetMonthlyAtRetirementUsd: number;
  readonly projectedRetirementFundUsd: number;
  readonly shortfallUsd: number;
  readonly surplusUsd: number;
  readonly isFullyFunded: boolean;
  readonly retirementAge: number;
  readonly retirementDuration: number;
  readonly lifestyle: CalculatorLifestyle;
  readonly targetCountryName: string;
  readonly targetCountryInflationRate: number;
}) {
  const [currency] = useCurrency();
  const inflationPercent = Number(
    (targetCountryInflationRate * 100).toFixed(1),
  );
  const lifestyleLabel = CALCULATOR_LIFESTYLE_LABELS[lifestyle].toLowerCase();

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="p-6 text-center sm:p-8">
        <Eyebrow className="text-brand-primary">
          Estimated Retirement Total · {retirementDuration} Years
        </Eyebrow>
        <p className="mt-2 text-sm text-brand-text-muted">
          To retire in{" "}
          <strong className="font-medium text-brand-text">
            {targetCountryName}
          </strong>{" "}
          with a {lifestyleLabel} lifestyle, you will need approximately
        </p>

        <p className="mt-5 font-roboto-mono text-4xl font-medium tracking-tight text-brand-text sm:text-6xl">
          {formatFromUsd(totalUsd, currency, "Compact")}
        </p>

        <p className="mt-2 font-roboto-mono text-xs text-brand-text-light">
          {formatFromUsd(totalUsd, currency, "Exact")} total across{" "}
          {retirementDuration} years ({inflationPercent}% annual inflation)
        </p>
      </div>

      <SummaryMetricsStrip
        targetMonthlyAtRetirementUsd={targetMonthlyAtRetirementUsd}
        projectedRetirementFundUsd={projectedRetirementFundUsd}
        shortfallUsd={shortfallUsd}
        surplusUsd={surplusUsd}
        isFullyFunded={isFullyFunded}
        retirementAge={retirementAge}
        targetCountryName={targetCountryName}
        currency={currency}
      />
    </section>
  );
}

function FundedSavingsBanner({
  targetCountryName,
  currentSavingsUsd,
  projection,
  currency,
}: {
  readonly targetCountryName: string;
  readonly currentSavingsUsd: number;
  readonly projection: SavingsProjection;
  readonly currency: CurrencyT;
}) {
  const { yearsToRetire, futureRetirementFundUsd, surplusUsd } = projection;

  return (
    <section className="border border-brand-primary bg-brand-primary p-6 text-brand-surface sm:p-8">
      <div className="flex items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-primary-light uppercase">
        <Lucide.CircleCheck className="size-3.5" />
        <span>Savings Goal Met</span>
      </div>

      <h2 className="mt-2 text-xl font-normal tracking-tight text-brand-surface sm:text-2xl">
        Your current savings are on track for {targetCountryName}
      </h2>

      <p className="mt-2.5 text-xs leading-relaxed text-brand-surface/80 sm:text-sm">
        With{" "}
        <strong className="font-medium text-white">
          {formatFromUsd(currentSavingsUsd, currency, "Exact")}
        </strong>{" "}
        saved today growing at an assumed 6% annual return over {yearsToRetire}{" "}
        {yearsToRetire === 1 ? "year" : "years"}, your projected retirement fund
        reaches{" "}
        <strong className="font-medium text-white">
          {formatFromUsd(futureRetirementFundUsd, currency, "Compact")}
        </strong>
        —leaving a projected buffer of{" "}
        <strong className="font-medium text-white">
          {formatFromUsd(surplusUsd, currency, "Compact")}
        </strong>
        .
      </p>
    </section>
  );
}

function SavingsDeficitStrip({
  currentSavingsUsd,
  retirementAge,
  projection,
  currency,
}: {
  readonly currentSavingsUsd: number;
  readonly retirementAge: number;
  readonly projection: SavingsProjection;
  readonly currency: CurrencyT;
}) {
  return (
    <MetricGrid.Root className="grid-cols-1 border-x-0 border-b-0 sm:grid-cols-3">
      <MetricGrid.Cell className="border-b px-4 py-3 sm:border-r sm:border-b-0">
        <MetricGrid.Label>Current Savings</MetricGrid.Label>
        <MetricGrid.Value className="mt-1 text-xs">
          {formatFromUsd(currentSavingsUsd, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-b px-4 py-3 sm:border-r sm:border-b-0">
        <MetricGrid.Label>Projected at Age {retirementAge}</MetricGrid.Label>
        <MetricGrid.Value className="mt-1 text-xs">
          {formatFromUsd(
            projection.futureRetirementFundUsd,
            currency,
            "Compact",
          )}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="px-4 py-3">
        <MetricGrid.Label>Remaining Gap</MetricGrid.Label>
        <MetricGrid.Value className="mt-1 text-xs text-brand-accent">
          {formatFromUsd(projection.deficitUsd, currency, "Compact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

export function RequiredSavingsCard({
  totalCostUsd,
  retirementAge,
  currentAge,
  currentSavingsUsd,
  targetCountryName,
}: {
  readonly totalCostUsd: number;
  readonly retirementAge: number;
  readonly currentAge: number;
  readonly currentSavingsUsd: number;
  readonly targetCountryName: string;
}) {
  const [currency] = useCurrency();
  const projection = calculateSavingsProjection({
    totalCostUsd,
    currentAge,
    retirementAge,
    currentSavingsUsd,
  });

  if (projection.isFullyFunded) {
    return (
      <FundedSavingsBanner
        targetCountryName={targetCountryName}
        currentSavingsUsd={currentSavingsUsd}
        projection={projection}
        currency={currency}
      />
    );
  }

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="p-6 text-center sm:p-8">
        <Eyebrow className="text-brand-accent">Savings Target</Eyebrow>
        <p className="mt-2 text-sm text-brand-text-muted">
          {projection.yearsToRetire > 0
            ? `To reach your ${targetCountryName} goal in ${String(projection.yearsToRetire)} ${projection.yearsToRetire === 1 ? "year" : "years"}, plan to save approximately`
            : `Based on retiring today in ${targetCountryName}, your estimated funding gap is`}
        </p>

        <p className="mt-5 flex items-baseline justify-center gap-2">
          <span className="font-roboto-mono text-4xl font-medium tracking-tight text-brand-text sm:text-5xl">
            {formatFromUsd(projection.monthlySavingsUsd, currency, "Exact")}
          </span>
          {projection.yearsToRetire > 0 && (
            <span className="font-roboto-mono text-xs text-brand-text-muted uppercase">
              / month
            </span>
          )}
        </p>

        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-brand-text-muted">
          Assumes your current savings of{" "}
          <strong className="font-medium text-brand-text">
            {formatFromUsd(currentSavingsUsd, currency, "Exact")}
          </strong>{" "}
          and future contributions compound at 6% annually before retirement.
        </p>
      </div>

      <SavingsDeficitStrip
        currentSavingsUsd={currentSavingsUsd}
        retirementAge={retirementAge}
        projection={projection}
        currency={currency}
      />
    </section>
  );
}

function BreakdownDoughnutFigure({
  totalCostUsd,
  currency,
}: {
  readonly totalCostUsd: number;
  readonly currency: CurrencyT;
}) {
  const data = {
    labels: BREAKDOWN_CATEGORIES.map((item) => item.label),
    datasets: [
      {
        data: BREAKDOWN_CATEGORIES.map((item) =>
          fromUsd(totalCostUsd * item.share, currency),
        ),
        backgroundColor: BREAKDOWN_CATEGORIES.map((item) => item.color),
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="relative size-44 shrink-0">
      <Doughnut
        data={data}
        options={{
          cutout: "74%",
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label(context) {
                  const entry = BREAKDOWN_CATEGORIES[context.dataIndex];
                  return entry === undefined
                    ? context.label
                    : `${entry.label}: ${formatFromUsd(totalCostUsd * entry.share, currency, "Compact")}`;
                },
              },
            },
          },
        }}
      />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
          Total
        </span>
        <span className="mt-0.5 font-roboto-mono text-base font-semibold text-brand-text">
          {formatFromUsd(totalCostUsd, currency, "Compact")}
        </span>
      </div>
    </div>
  );
}

export function BreakdownCard({
  totalCostUsd,
}: {
  readonly totalCostUsd: number;
}) {
  const [currency] = useCurrency();

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light p-6">
      <Eyebrow>Budget Distribution</Eyebrow>
      <SectionTitle className="mt-1 sm:text-lg">
        Estimated Cost Breakdown
      </SectionTitle>
      <p className="mt-1 text-xs text-brand-text-muted">
        Typical allocation across your{" "}
        <span className="font-roboto-mono font-medium text-brand-text">
          {formatFromUsd(totalCostUsd, currency, "Compact")}
        </span>{" "}
        retirement total.
      </p>

      <div className="mt-6 flex flex-col items-center gap-8 md:flex-row">
        <BreakdownDoughnutFigure
          totalCostUsd={totalCostUsd}
          currency={currency}
        />

        <ul className="w-full flex-1 divide-y divide-dashed divide-brand-base/25 border-y border-dashed border-brand-base/25">
          {BREAKDOWN_CATEGORIES.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-xs font-medium text-brand-text">
                  {item.label}
                </span>
                <span className="font-roboto-mono text-[10px] text-brand-text-light">
                  {Math.round(item.share * 100)}%
                </span>
              </div>
              <span className="shrink-0 font-roboto-mono text-xs font-medium text-brand-text">
                {formatFromUsd(totalCostUsd * item.share, currency, "Exact")}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function buildCompareBarOptions(currency: CurrencyT): ChartOptions<"bar"> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label(context) {
            const amount = context.parsed.y;
            return amount === null
              ? (context.dataset.label ?? "")
              : formatCurrency(amount, currency, "Exact");
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(92, 74, 56, 0.12)" },
        ticks: {
          color: "#7a6d5e",
          font: { family: "Roboto Mono, monospace", size: 10 },
          callback(value) {
            return formatCurrency(Number(value), currency, "Compact");
          },
        },
      },
      x: {
        grid: { display: false },
        ticks: {
          color: "#3f362c",
          font: { family: "Roboto Mono, monospace", size: 11 },
        },
      },
    },
  };
}

function HomeVsTargetTakeaway({
  savingsUsd,
  sourceCountryName,
  targetCountryName,
  currency,
}: {
  readonly savingsUsd: number;
  readonly sourceCountryName: string;
  readonly targetCountryName: string;
  readonly currency: CurrencyT;
}) {
  if (savingsUsd > 0) {
    return (
      <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
        Retiring in{" "}
        <strong className="font-medium text-brand-text">
          {targetCountryName}
        </strong>{" "}
        instead of {sourceCountryName} projects to save approximately{" "}
        <span className="font-roboto-mono font-medium text-brand-primary">
          {formatFromUsd(savingsUsd, currency, "Exact")}
        </span>{" "}
        over your retirement while maintaining a comparable lifestyle.
      </p>
    );
  }

  return (
    <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
      Retiring in{" "}
      <strong className="font-medium text-brand-text">
        {targetCountryName}
      </strong>{" "}
      instead of {sourceCountryName} projects to require approximately{" "}
      <span className="font-roboto-mono font-medium text-brand-accent">
        {formatFromUsd(Math.abs(savingsUsd), currency, "Exact")}
      </span>{" "}
      more over your retirement.
    </p>
  );
}

export function CompareHomeVsTargetCard({
  targetTotalCostUsd,
  homeTotalCostUsd,
  sourceCountry,
  targetCountry,
}: {
  readonly targetTotalCostUsd: number;
  readonly homeTotalCostUsd: number;
  readonly sourceCountry: CountryT;
  readonly targetCountry: CountryT;
}) {
  const [currency] = useCurrency();
  const compare = useCompare();
  const [, setLocation] = Wouter.useLocation();

  const chartData = {
    labels: [sourceCountry.name, targetCountry.name],
    datasets: [
      {
        label: "Total Retirement Cost",
        data: [
          fromUsd(homeTotalCostUsd, currency),
          fromUsd(targetTotalCostUsd, currency),
        ],
        backgroundColor: ["#8c7a66", "#1c3b30"],
        borderRadius: 2,
        maxBarThickness: 56,
      },
    ],
  };

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Home vs Destination</Eyebrow>
          <SectionTitle className="mt-1 sm:text-lg">
            {targetCountry.name} vs {sourceCountry.name}
          </SectionTitle>
        </div>

        {sourceCountry.id !== targetCountry.id && (
          <Button
            variant="inlinePrimary"
            size="inline"
            onClick={() => {
              compare.setCountryAtSlot(0, sourceCountry);
              compare.setCountryAtSlot(1, targetCountry);
              setLocation(paths.compare.getHref());
            }}
          >
            <Lucide.GitCompareArrows className="size-3.5" />
            <span>Full side-by-side comparison</span>
          </Button>
        )}
      </div>

      <div className="mt-6 h-64 w-full">
        <Bar data={chartData} options={buildCompareBarOptions(currency)} />
      </div>

      <div className="mt-6 border-t border-dashed border-brand-base/25 pt-4">
        <HomeVsTargetTakeaway
          savingsUsd={homeTotalCostUsd - targetTotalCostUsd}
          sourceCountryName={sourceCountry.name}
          targetCountryName={targetCountry.name}
          currency={currency}
        />
      </div>
    </section>
  );
}
