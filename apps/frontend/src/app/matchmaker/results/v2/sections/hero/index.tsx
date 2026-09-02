import * as React from "react";
import * as Wouter from "wouter";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Slot1, Slot2, Slot3, Slot4 } from "./sections";
import { useMatchmaker } from "#/contexts/matchmaker";
import { rankCountries } from "#/utils/matchmaker";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import ANSWERS_TO_CRITERIA from "#/data/answers_to_criterion.json" with { type: "json" };

export function Hero() {
  ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
  );

  const { responses } = useMatchmaker();

  const selectedCriteria = React.useMemo(
    () =>
      Object.values(responses)
        .flat()
        .flatMap(
          (answer) =>
            (
              ANSWERS_TO_CRITERIA as Record<
                string,
                { criteria: string[]; weight: number }
              >
            )[answer] ?? [],
        ),
    [responses],
  );

  const [topMatch] = React.useMemo(
    () => rankCountries(COUNTRIES, responses).filter((_) => _.score > 0),
    [responses],
  );

  if (topMatch === undefined) {
    return <Wouter.Redirect to="/" replace />;
  }

  return (
    <section className="mx-auto max-w-310 p-6 lg:p-8">
      <div className="grid min-h-150 grid-cols-1 gap-2 md:grid-cols-[auto_min-content] lg:gap-0">
        <div className="flex flex-col gap-2 pr-2 lg:gap-4">
          <div className="grid grow grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-4">
            <Slot1 country={topMatch.country} />

            <Slot2 country={topMatch.country} />
          </div>

          <Slot3
            match={topMatch}
            selectedCriteria={selectedCriteria.flatMap((_) => _.criteria)}
          />
        </div>

        <div className="pl-2">
          <Slot4 country={topMatch.country} />
        </div>
      </div>
    </section>
  );
}
