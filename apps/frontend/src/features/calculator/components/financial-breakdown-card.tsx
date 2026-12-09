import type { ChartData, ChartOptions } from "chart.js";
import { Line } from "react-chartjs-2";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import type { YearlyWealthPoint } from "#/features/calculator/utils/calculator-math";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CurrencyT } from "#/types/currency";
import { formatCurrency, fromUsd } from "#/utils/currency";

function buildMutedLineDataset({
  label,
  data,
  color,
  pointRadius,
  order,
}: {
  readonly label: string;
  readonly data: number[];
  readonly color: string;
  readonly pointRadius: number;
  readonly order: number;
}): ChartData<"line">["datasets"][number] {
  return {
    label,
    data,
    borderColor: color,
    backgroundColor: color,
    borderWidth: 1.5,
    borderDash: [4, 4],
    pointRadius,
    pointHoverRadius: 4,
    tension: 0.2,
    fill: false,
    order,
  };
}

function buildTargetCostDataset(
  pointCount: number,
  targetCostDisplay: number,
  isFullyFunded: boolean,
): ChartData<"line">["datasets"][number] {
  return {
    label: "Retirement Cost",
    data: Array.from({ length: pointCount }, () => targetCostDisplay),
    borderColor: isFullyFunded ? "#3b6b59" : "#b4442e",
    backgroundColor: isFullyFunded
      ? "rgba(59, 107, 89, 0)"
      : "rgba(180, 68, 46, 0.08)",
    borderWidth: 1.75,
    borderDash: [6, 4],
    pointRadius: 0,
    pointHoverRadius: 0,
    fill: isFullyFunded ? false : "origin",
    order: 2,
  };
}

function buildWealthChartData({
  series,
  totalCostUsd,
  isFullyFunded,
  currency,
}: {
  readonly series: readonly YearlyWealthPoint[];
  readonly totalCostUsd: number;
  readonly isFullyFunded: boolean;
  readonly currency: CurrencyT;
}): ChartData<"line"> {
  const labels = series.map((point) => String(point.year));
  const targetCostDisplay = fromUsd(totalCostUsd, currency);
  const pointRadius = series.length <= 1 ? 4 : 0;

  return {
    labels,
    datasets: [
      buildMutedLineDataset({
        label: "Assets",
        data: series.map((point) => fromUsd(point.totalAssetsUsd, currency)),
        color: "#7c998b",
        pointRadius,
        order: 3,
      }),
      buildMutedLineDataset({
        label: "Contributions",
        data: series.map((point) =>
          fromUsd(point.totalContributionsUsd, currency),
        ),
        color: "#a89885",
        pointRadius,
        order: 4,
      }),
      {
        label: "Total Retirement Fund",
        data: series.map((point) =>
          fromUsd(point.totalRetirementFundUsd, currency),
        ),
        borderColor: "#1c3b30",
        backgroundColor: "#1c3b30",
        borderWidth: 2.75,
        pointRadius,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: "#1c3b30",
        tension: 0.2,
        fill: isFullyFunded
          ? {
              target: 3,
              above: "rgba(28, 59, 48, 0.1)",
              below: "rgba(0, 0, 0, 0)",
            }
          : false,
        order: 1,
      },
      buildTargetCostDataset(series.length, targetCostDisplay, isFullyFunded),
    ],
  };
}

function buildWealthChartOptions(
  series: readonly YearlyWealthPoint[],
  currency: CurrencyT,
): ChartOptions<"line"> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title(items) {
            const first = items[0];
            const point = first ? series[first.dataIndex] : undefined;
            return point ? `${point.year} · Age ${point.age}` : "";
          },
          label(context) {
            const amount = context.parsed.y;
            const name = context.dataset.label ?? "";
            return amount === null
              ? name
              : `${name}: ${formatCurrency(amount, currency, "Exact")}`;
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
          maxTicksLimit: 8,
          font: { family: "Roboto Mono, monospace", size: 10 },
        },
      },
    },
  };
}

function TrajectoryLegend({
  isFullyFunded,
}: {
  readonly isFullyFunded: boolean;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-roboto-mono text-[10px] tracking-wider text-brand-text-muted uppercase">
      <span className="inline-flex items-center gap-2 text-brand-text">
        <span className="h-[3px] w-4 bg-brand-primary" aria-hidden="true" />
        <span>Total retirement fund</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <span
          className="h-0 w-4 border-t-2 border-dashed border-[#7c998b]"
          aria-hidden="true"
        />
        <span>Assets</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <span
          className="h-0 w-4 border-t-2 border-dashed border-[#a89885]"
          aria-hidden="true"
        />
        <span>Contributions</span>
      </span>
      <span className="inline-flex items-center gap-2">
        <span
          className={
            isFullyFunded
              ? "h-0 w-4 border-t-2 border-dashed border-[#3b6b59]"
              : "h-0 w-4 border-t-2 border-dashed border-brand-accent"
          }
          aria-hidden="true"
        />
        <span>Retirement cost</span>
      </span>
    </div>
  );
}

export function FinancialBreakdownCard({
  series,
  totalCostUsd,
  isFullyFunded,
  retirementAge,
  targetCountryName,
}: {
  readonly series: readonly YearlyWealthPoint[];
  readonly totalCostUsd: number;
  readonly isFullyFunded: boolean;
  readonly retirementAge: number;
  readonly targetCountryName: string;
}) {
  const [currency] = useCurrency();
  const startYear = series[0]?.year;
  const endYear = series.at(-1)?.year;
  const yearRangeLabel =
    startYear !== undefined && endYear !== undefined
      ? ` · ${startYear}–${endYear}`
      : "";

  const chartData = buildWealthChartData({
    series,
    totalCostUsd,
    isFullyFunded,
    currency,
  });
  const chartOptions = buildWealthChartOptions(series, currency);

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light p-6">
      <Eyebrow>Financial Breakdown{yearRangeLabel}</Eyebrow>
      <SectionTitle className="mt-1 sm:text-lg">
        Retirement Fund vs. Retirement Cost
      </SectionTitle>
      <p className="mt-1 text-xs text-brand-text-muted">
        Projected assets and monthly contributions to age {retirementAge}{" "}
        against your total {targetCountryName} target.
      </p>

      <TrajectoryLegend isFullyFunded={isFullyFunded} />

      <div className="mt-5 h-72 sm:h-80">
        <Line data={chartData} options={chartOptions} />
      </div>
    </section>
  );
}
