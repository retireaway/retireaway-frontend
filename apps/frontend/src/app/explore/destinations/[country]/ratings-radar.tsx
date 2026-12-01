import {
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import type { CountryT, RatingKey } from "#/types/country";

const RADAR_AXES: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "affordability", label: "Cost" },
  { key: "healthcareQuality", label: "Health" },
  { key: "personalSafety", label: "Safety" },
  { key: "politicalStability", label: "Stability" },
  { key: "visaEase", label: "Visa" },
  { key: "taxEnvironment", label: "Tax" },
];

function gradeToValue(grade: string): number {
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
}

function valueToGrade(value: number): string {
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
}

export function DestinationRatingsRadar({
  country,
}: {
  readonly country: CountryT;
}) {
  ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
  );

  const data = {
    labels: RADAR_AXES.map((axis) => axis.label),
    datasets: [
      {
        label: country.name,
        data: RADAR_AXES.map((axis) =>
          gradeToValue(country.ratings[axis.key]?.grade ?? ""),
        ),
        backgroundColor: "rgba(28, 59, 48, 0.16)",
        borderColor: "#1c3b30",
        borderWidth: 1.5,
        pointBackgroundColor: "#1c3b30",
        pointBorderColor: "#fbf7f0",
        pointHoverBackgroundColor: "#b4442e",
        pointHoverBorderColor: "#fbf7f0",
      },
    ],
  };

  const options: ChartOptions<"radar"> = {
    maintainAspectRatio: false,
    layout: {
      padding: 4,
    },
    scales: {
      r: {
        angleLines: {
          display: true,
          color: "rgba(92, 74, 56, 0.16)",
        },
        grid: {
          color: "rgba(92, 74, 56, 0.16)",
        },
        suggestedMin: 0,
        suggestedMax: 4,
        ticks: {
          stepSize: 1,
          callback(value) {
            return valueToGrade(Number(value));
          },
          showLabelBackdrop: false,
          color: "#7a6d5e",
          font: {
            size: 10,
            family: "Roboto Mono, monospace",
            weight: 500,
          },
        },
        pointLabels: {
          color: "#3f362c",
          padding: 6,
          font: {
            size: 11,
            family: "Roboto Mono, monospace",
            weight: 500,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label(context) {
            const raw = typeof context.raw === "number" ? context.raw : 0;
            return `${context.dataset.label ?? country.name}: ${valueToGrade(raw)}`;
          },
        },
      },
    },
  };

  return (
    <div className="h-64 w-full sm:h-72">
      <Radar data={data} options={options} />
    </div>
  );
}
