import * as Lucide from "lucide-react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import type { CountryT } from "#/types/country";
import { ICONS } from "#/config";
import { calculate30yr } from "#/utils/country";

export function Overview({ country }: { country: CountryT }) {
  const cost30yr = calculate30yr(country);

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
    compactDisplay: "short",
  });

  return (
    <div className="px-6 lg:p-0">
      <h3 className="w-min text-lg leading-tight font-semibold tracking-tight whitespace-nowrap text-neutral-800 lg:text-xl">
        At a glance
      </h3>

      <div className="h-4" />

      <div className="lg:hidden">
        <p className="text-sm leading-relaxed text-neutral-700">
          A 30-year retirement in {country.name} is estimated to cost{" "}
          <span className="font-semibold text-neutral-900 underline">
            {formatter.format(cost30yr.single.inflated)}
          </span>{" "}
          for singles and{" "}
          <span className="font-semibold text-neutral-900 underline">
            {formatter.format(cost30yr.couple.inflated)}
          </span>{" "}
          for couples assuming a{" "}
          <span className="font-semibold text-neutral-900 underline">
            {country.inflationRate * 100}%
          </span>{" "}
          inflation rate.
        </p>

        <div className="h-6" />

        <RatingsChart country={country} />

        <div className="h-6" />

        <div className="flex flex-wrap items-center gap-4">
          <CountryFactChip
            icon={Lucide.Languages}
            text={country.englishUsage}
          />
          <CountryFactChip
            icon={Lucide.PersonStanding}
            text={country.populationDensity}
          />
          <CountryFactChip
            icon={Lucide.HeartPulse}
            text={`${country.lifeExpectancy} years`}
          />
          <CountryFactChip
            icon={Lucide.UsersRound}
            text={country.retirementCommunity}
          />
        </div>
      </div>

      <div className="hidden lg:block">
        <p className="text-sm leading-relaxed text-neutral-700">
          A 30-year retirement in {country.name} is estimated to cost{" "}
          <span className="font-semibold text-neutral-900 underline">
            {formatter.format(cost30yr.single.inflated)}
          </span>{" "}
          for singles and{" "}
          <span className="font-semibold text-neutral-900 underline">
            {formatter.format(cost30yr.couple.inflated)}
          </span>{" "}
          for couples assuming a{" "}
          <span className="font-semibold text-neutral-900 underline">
            {country.inflationRate * 100}%
          </span>{" "}
          inflation rate.
        </p>

        <div className="h-4" />

        <div className="flex flex-wrap items-center gap-4">
          <CountryFactChip
            icon={Lucide.Languages}
            text={country.englishUsage}
          />
          <CountryFactChip
            icon={Lucide.PersonStanding}
            text={country.populationDensity}
          />
          <CountryFactChip
            icon={Lucide.HeartPulse}
            text={`${country.lifeExpectancy} years`}
          />
          <CountryFactChip
            icon={Lucide.UsersRound}
            text={country.retirementCommunity}
          />
        </div>

        <div className="h-8" />

        <div className="grid grid-cols-[6fr_4fr] gap-4">
          <div>
            <RatingsChart country={country} />
          </div>

          <div className="flex flex-col gap-4 py-2">
            <div className="rounded-md border-0 border-primary bg-[rgba(0,95,85,0.1)] p-2">
              <CountryCard country={country} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CountryFactChip({
  icon: Icon,
  text,
}: {
  icon: Lucide.LucideIcon;
  text: string;
}) {
  return (
    <div className="flex flex-row items-center justify-start gap-2">
      <Icon className="size-5 shrink-0 stroke-neutral-800" />

      <div className="flex w-min items-center gap-1 border-b border-neutral-600">
        <span className="text-sm font-semibold whitespace-nowrap text-neutral-700">
          {text}
        </span>
      </div>
    </div>
  );
}

function RatingsChart({ country }: { country: CountryT }) {
  ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
  );

  const gradeToValue = (grade: string) => {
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
        return 0;
      }
    }
  };

  const toLabel: Record<string, string> = {
    affordability: "Cost",
    healthcareQuality: "Health",
    personalSafety: "Safety",
    politicalStability: "Stability",
    visaEase: "Visa",
    taxEnvironment: "Tax",
  };

  const ratings = Object.fromEntries(
    Object.entries(country.ratings).filter(([key]) =>
      Object.hasOwn(toLabel, key),
    ),
  );

  const labels = Object.keys(ratings).map((key) => toLabel[key] ?? key);

  const datasets = [
    {
      label: country.name,
      data: Object.values(ratings).map((r) => gradeToValue(r.grade)),
      backgroundColor: "rgba(0, 95, 85, 0.2)",
      borderColor: "#005F55",
      borderWidth: 1,
      pointBackgroundColor: "#005F55",
      pointBorderColor: "#fff",
      pointHoverBackgroundColor: "#fff",
      pointHoverBorderColor: "#005F55",
    },
  ];

  const data = {
    labels,
    datasets,
  };

  const options = {
    layout: {
      padding: 0,
    },
    scales: {
      r: {
        angleLines: {
          display: true,
          color: "rgba(0, 0, 0, 0.1)",
        },
        suggestedMin: 0,
        suggestedMax: 4,
        ticks: {
          stepSize: 1,
          callback(value: number) {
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

              default: {
                return "";
              }
            }
          },
          showLabelBackdrop: false,
          font: {
            size: 12,
            weight: "bold" as const,
          },
        },
        pointLabels: {
          font: {
            size: 12,
            weight: "600" as const,
            family: "Poppins",
          },
          color: "#666",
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
          label(context: { dataset: { label: string }; raw: unknown }) {
            const value = context.raw as number;
            const grades = ["", "D", "C", "B", "A"];
            return `${context.dataset.label}: ${grades[value]}`;
          },
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="h-80 w-full">
        {/* @ts-expect-error idek */}
        <Radar data={data} options={options} />
      </div>
    </div>
  );
}

function CountryCard({ country }: { country: CountryT }) {
  return (
    <div className="grid grid-cols-[40px_auto] gap-2">
      <div className="relative aspect-square overflow-hidden rounded-full border border-neutral-800 bg-neutral-50">
        <img
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          alt={country.name}
          className="top-0 left-0 size-full object-cover object-center"
        />
      </div>

      <div className="flex flex-col justify-center gap-0.5 text-left">
        <p className="line-clamp-2 text-sm leading-tight font-semibold tracking-tight text-neutral-800">
          {country.name}
        </p>

        <div className="flex flex-row items-center gap-1">
          <ChartLegendChip
            icon={ICONS.get(country.climate)}
            text={country.climate}
          />

          <Lucide.CircleSmall className="size-2 fill-neutral-700 stroke-neutral-700" />

          <ChartLegendChip icon={Lucide.MapPinned} text={country.region} />
        </div>
      </div>
    </div>
  );
}

function ChartLegendChip({
  icon: Icon,
  text,
}: {
  icon?: undefined | Lucide.LucideIcon;
  text: string;
}) {
  return (
    <div className="flex items-center gap-0.5">
      {Icon && <Icon className="size-3 shrink-0 stroke-neutral-700" />}
      <p className="text-xs leading-none font-medium text-neutral-700">
        {text}
      </p>
    </div>
  );
}
