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
import type { MatchScore } from "#/types/match-score";

export type HeroProps = {
  score: MatchScore;
  isLocked?: boolean;
};

export function Hero({ score, isLocked = true }: HeroProps) {
  ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
  );

  return (
    <section className="mx-auto max-w-310 px-4 sm:px-6 lg:px-8">
      <div className="grid min-h-150 grid-cols-1 gap-6 xl:grid-cols-[auto_min-content] xl:gap-0">
        <div className="flex flex-col gap-4 pr-0 xl:pr-2">
          <div className="grid grow grid-cols-1 gap-4 sm:grid-cols-2">
            <Slot1 country={score.country} />

            <Slot2 country={score.country} />
          </div>

          <Slot3 score={score} />
        </div>

        <div className="pl-0 xl:pl-2">
          <Slot4 country={score.country} isLocked={isLocked} />
        </div>
      </div>
    </section>
  );
}
