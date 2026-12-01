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
  { key: "affordability", label: "Affordability" },
  { key: "healthcareQuality", label: "Healthcare" },
  { key: "personalSafety", label: "Safety" },
  { key: "politicalStability", label: "Stability" },
  { key: "visaEase", label: "Visa Ease" },
  { key: "taxEnvironment", label: "Tax" },
  { key: "infrastructure", label: "Infrastructure" },
  { key: "weatherComfort", label: "Weather" },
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

type CompareRadarProps = {
  readonly left: CountryT;
  readonly right: CountryT;
};

export function CompareRadar({ left, right }: CompareRadarProps) {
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
        label: left.name,
        data: RADAR_AXES.map((axis) =>
          gradeToValue(left.ratings[axis.key]?.grade ?? ""),
        ),
        backgroundColor: "rgba(28, 59, 48, 0.16)",
        borderColor: "#1c3b30",
        borderWidth: 2,
        pointBackgroundColor: "#1c3b30",
        pointBorderColor: "#fbf7f0",
        pointRadius: 3.5,
      },
      {
        label: right.name,
        data: RADAR_AXES.map((axis) =>
          gradeToValue(right.ratings[axis.key]?.grade ?? ""),
        ),
        backgroundColor: "rgba(180, 68, 46, 0.14)",
        borderColor: "#b4442e",
        borderWidth: 2,
        pointBackgroundColor: "#b4442e",
        pointBorderColor: "#fbf7f0",
        pointRadius: 3.5,
      },
    ],
  };

  const options: ChartOptions<"radar"> = {
    maintainAspectRatio: false,
    layout: {
      padding: 8,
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
          padding: 8,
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
            return `${context.dataset.label ?? ""}: ${valueToGrade(raw)}`;
          },
        },
      },
    },
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="h-72 w-full sm:h-80">
        <Radar data={data} options={options} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 border-t border-brand-base/15 pt-3 font-roboto-mono text-xs">
        <span className="inline-flex items-center gap-2 text-brand-text">
          <span className="size-2.5 rounded-full bg-brand-primary" />
          {left.name}
        </span>
        <span className="inline-flex items-center gap-2 text-brand-text">
          <span className="size-2.5 rounded-full bg-brand-accent" />
          {right.name}
        </span>
      </div>
    </div>
  );
}
