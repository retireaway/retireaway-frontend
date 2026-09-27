import { assert } from "chai";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Radar } from "react-chartjs-2";
import type { CountryT } from "#/types/country";
import { calculate30yr } from "#/utils/country";

export function Slot2({ country }: { country: CountryT }) {
  const cost30yr = calculate30yr(country);

  const formatters = {
    monthly: new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      style: "currency",
      currency: "USD",
    }),
    yearly: new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      style: "currency",
      currency: "USD",
    }),
    short: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 2,
      compactDisplay: "short",
    }),
  };

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-brand-base/10 px-4 py-6">
      <div className="flex grow min-h-52 sm:min-h-0">
        <Slot2RadarChart country={country} />
      </div>

      <div className="flex flex-col divide-y divide-brand-base/10 border-t border-brand-base/10">
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-1">
            <Lucide.Languages className="size-3.5 text-brand-accent" />

            <p className="text-xs font-medium text-brand-text-muted">English</p>
          </div>

          <div className="flex items-end gap-0.5">
            <p className="text-xs font-semibold text-brand-text">
              {country.englishUsage}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-1">
            <Lucide.HandCoins className="size-3.5 text-brand-accent" />

            <p className="text-xs font-medium text-brand-text-muted">
              Living cost
            </p>
          </div>

          <div className="flex items-end gap-0.5">
            <p className="text-xs font-semibold text-brand-text">
              ~{formatters.monthly.format(country.expenditure.single)}
            </p>

            <p className="text-[10px] font-medium text-brand-text/50">/mo</p>
          </div>
        </div>

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-1">
            <Lucide.PiggyBank className="size-3.5 text-brand-accent" />

            <p className="text-xs font-medium text-brand-text-muted">
              Retirement cost
            </p>
          </div>

          <div className="flex items-end gap-0.5">
            <p className="text-xs font-semibold text-brand-text">
              ~{formatters.short.format(cost30yr.single.inflated)}
            </p>

            <p className="text-[10px] font-medium text-brand-text/50">/30y</p>
          </div>
        </div>

        <div className="pt-2">
          <Wouter.Link
            href={`~/calculator/${country.slug}`}
            className="w-min border-b border-neutral-700 text-xs font-semibold whitespace-nowrap text-brand-text"
          >
            Find your retirement costs
          </Wouter.Link>
        </div>
      </div>
    </div>
  );
}

function Slot2RadarChart({ country }: { country: CountryT }) {
  const gradeFromInt = (value: number): string => {
    const errorMessage = "grade int must be one of 0 1 2 3 4";
    assert.isNotNaN(value, errorMessage);

    switch (value) {
      case 4: {
        return "A";
      }

      case 3: {
        return "B";
      }

      case 2: {
        return "C";
      }

      case 1: {
        return "D";
      }

      case 0: {
        return "";
      }

      default: {
        throw new RangeError(errorMessage);
      }
    }
  };

  const gradeToInt = (grade: unknown): number => {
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

      default: {
        throw new TypeError(`grade must be one of A B C D`);
      }
    }
  };

  return (
    <Radar
      data={{
        labels: ["Cost", "Health", "Safety", "Stability", "Visa", "Tax"],
        datasets: [
          {
            label: country.name,
            data: [
              gradeToInt(country.ratings.affordability.grade),
              gradeToInt(country.ratings.healthcareQuality.grade),
              gradeToInt(country.ratings.personalSafety.grade),
              gradeToInt(country.ratings.politicalStability.grade),
              gradeToInt(country.ratings.visaEase.grade),
              gradeToInt(country.ratings.taxEnvironment.grade),
            ],
            backgroundColor: "rgba(156, 196, 170, 0.2)",
            borderColor: "#1c3b30",
            borderWidth: 1.5,
            pointBackgroundColor: "rgba(156, 196, 170, 1)",
            pointBorderColor: "#1c3b30",
            pointBorderWidth: 1,
            pointRadius: 3,
            pointHoverBackgroundColor: "#fff",
            pointHoverBorderColor: "#1c3b30",
          },
        ],
      }}
      options={{
        animation: false,
        layout: {
          padding: 6,
        },
        scales: {
          r: {
            angleLines: {
              display: true,
              color: "rgba(0, 0, 0, 0.08)",
            },
            grid: {
              color: "rgba(0, 0, 0, 0.06)",
            },
            suggestedMin: 0,
            suggestedMax: 4,
            ticks: {
              stepSize: 1,
              callback(value: number | string) {
                return gradeFromInt(Number(value));
              },
              showLabelBackdrop: true,
              font: {
                size: 10,
                weight: "normal" as const,
              },
              color: "#999",
            },
            pointLabels: {
              font: {
                size: 12,
                weight: "bold" as const,
              },
              color: "#221e18",
              padding: 0,
            },
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label(context: {
                dataset: { label?: string | undefined };
                raw: unknown;
              }) {
                return `${context.dataset.label}: ${gradeFromInt(Number(context.raw))}`;
              },
            },
          },
        },
        maintainAspectRatio: false,
      }}
    />
  );
}
