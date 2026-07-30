import { Bar } from "react-chartjs-2";
import type { CountryT } from "#/types/country";

type Props = {
  targetTotalCost: number;
  homeTotalCost: number;
  similarCosts: Array<{ country: CountryT; cost: number }>;
  sourceCountryName: string;
  targetCountryName: string;
};

export function Compare({
  targetTotalCost,
  homeTotalCost,
  similarCosts,
  sourceCountryName,
  targetCountryName,
}: Props) {
  const savings = homeTotalCost - targetTotalCost;
  const isSaving = savings > 0;

  const allLabels = [
    sourceCountryName,
    targetCountryName,
    ...similarCosts.map((item) => item.country.name),
  ];

  const allData = [
    homeTotalCost,
    targetTotalCost,
    ...similarCosts.map((s) => s.cost),
  ];

  const bgColors = ["#1e293b", "#10b981", ...similarCosts.map(() => "#94a3b8")];

  const desktopData = {
    labels: allLabels,
    datasets: [
      {
        label: "Total Retirement Cost",
        data: allData,
        backgroundColor: bgColors,
        borderRadius: 4,
        maxBarThickness: 60,
      },
    ],
  };

  const mobileData = {
    labels: allLabels,
    datasets: [
      {
        label: "Total Retirement Cost",
        data: allData,
        backgroundColor: bgColors,
        borderRadius: 4,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  const exactFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  const compactFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
    compactDisplay: "short",
  });

  return (
    <div className="rounded-lg border border-neutral-300 bg-white p-6 shadow-none">
      <h3 className="text-lg font-medium text-neutral-800">Compare costs</h3>

      <p className="mt-1 mb-6 text-sm text-neutral-700">
        Find out the cost difference retiring in {targetCountryName} vs{" "}
        {sourceCountryName}, and see how it compares to similar destinations.
      </p>

      {/* Desktop Chart (Vertical Bars) */}
      <div className="hidden h-80 w-full lg:block">
        <Bar
          data={desktopData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                callbacks: {
                  label(context) {
                    if (context.parsed.y === null) {
                      return context.dataset.label ?? "inspection";
                    }

                    return exactFormatter.format(context.parsed.y);
                  },
                },
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) => compactFormatter.format(Number(value)),
                },
              },
              x: {
                grid: {
                  display: false,
                },
              },
            },
          }}
        />
      </div>

      {/* Mobile Chart (Horizontal Bars) */}
      <div className="block h-96 w-full lg:hidden">
        <Bar
          data={mobileData}
          options={{
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                callbacks: {
                  label(context) {
                    if (context.parsed.x === null) {
                      return context.dataset.label ?? "inspection";
                    }

                    return exactFormatter.format(context.parsed.x);
                  },
                },
              },
            },
            scales: {
              x: {
                beginAtZero: true,
                ticks: {
                  callback: (value) => compactFormatter.format(Number(value)),
                },
              },
              y: {
                grid: {
                  display: false,
                },
              },
            },
          }}
        />
      </div>

      <div className="mt-8 border-t border-neutral-200 pt-6">
        {isSaving ? (
          <p className="text-xs leading-relaxed text-neutral-700">
            By moving from {sourceCountryName} to {targetCountryName}, you could
            save approximately{" "}
            <span className="font-semibold text-emerald-600">
              {exactFormatter.format(savings)}
            </span>{" "}
            in retirement costs while maintaining your exact same standard of
            living.
          </p>
        ) : (
          <p className="text-sm leading-relaxed text-neutral-700">
            Moving from {sourceCountryName} to {targetCountryName} will require
            approximately{" "}
            <span className="font-semibold text-neutral-900">
              {exactFormatter.format(Math.abs(savings))}
            </span>{" "}
            in additional retirement savings.
          </p>
        )}
      </div>
    </div>
  );
}
