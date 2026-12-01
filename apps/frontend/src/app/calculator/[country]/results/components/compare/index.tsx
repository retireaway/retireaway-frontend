import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Bar } from "react-chartjs-2";
import { useCompare } from "#/contexts/compare";
import { useCurrency } from "#/contexts/currency";
import type { CountryT } from "#/types/country";
import { formatCurrency, formatFromUsd, fromUsd } from "#/utils/currency";

type CompareProps = {
  readonly targetTotalCost: number;
  readonly homeTotalCost: number;
  readonly sourceCountry: CountryT;
  readonly targetCountry: CountryT;
};

export function Compare({
  targetTotalCost,
  homeTotalCost,
  sourceCountry,
  targetCountry,
}: CompareProps) {
  const [currency] = useCurrency();
  const compare = useCompare();
  const [, setLocation] = Wouter.useLocation();

  const savings = homeTotalCost - targetTotalCost;
  const isSaving = savings > 0;

  const convertedHome = fromUsd(homeTotalCost, currency);
  const convertedTarget = fromUsd(targetTotalCost, currency);

  const chartData = {
    labels: [sourceCountry.name, targetCountry.name],
    datasets: [
      {
        label: "Total Retirement Cost",
        data: [convertedHome, convertedTarget],
        backgroundColor: ["#8c7a66", "#1c3b30"],
        borderRadius: 2,
        maxBarThickness: 56,
      },
    ],
  };

  function handleOpenEditorialCompare() {
    compare.setCountryAtSlot(0, sourceCountry);
    compare.setCountryAtSlot(1, targetCountry);
    setLocation("/compare");
  }

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Home vs Destination
          </span>
          <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text">
            {targetCountry.name} vs {sourceCountry.name}
          </h2>
        </div>

        {sourceCountry.id !== targetCountry.id && (
          <button
            type="button"
            onClick={handleOpenEditorialCompare}
            className="inline-flex cursor-pointer items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <Lucide.GitCompareArrows className="size-3.5" />
            <span>Full side-by-side comparison</span>
          </button>
        )}
      </div>

      <div className="mt-6 h-64 w-full">
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label(context) {
                    const value = context.parsed.y;
                    if (value === null) {
                      return context.dataset.label ?? "";
                    }

                    return formatCurrency(value, currency, "Exact");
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
          }}
        />
      </div>

      <div className="mt-6 border-t border-dashed border-brand-base/25 pt-4">
        {isSaving ? (
          <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Retiring in{" "}
            <strong className="font-medium text-brand-text">
              {targetCountry.name}
            </strong>{" "}
            instead of {sourceCountry.name} projects to save approximately{" "}
            <span className="font-roboto-mono font-medium text-brand-primary">
              {formatFromUsd(savings, currency, "Exact")}
            </span>{" "}
            over your retirement while maintaining a comparable lifestyle.
          </p>
        ) : (
          <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Retiring in{" "}
            <strong className="font-medium text-brand-text">
              {targetCountry.name}
            </strong>{" "}
            instead of {sourceCountry.name} projects to require approximately{" "}
            <span className="font-roboto-mono font-medium text-brand-accent">
              {formatFromUsd(Math.abs(savings), currency, "Exact")}
            </span>{" "}
            more over your retirement.
          </p>
        )}
      </div>
    </section>
  );
}
