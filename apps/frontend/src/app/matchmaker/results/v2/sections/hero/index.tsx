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
import { type RankingT } from "#/utils/matchmaker";

export function Hero({ ranking }: { ranking: RankingT }) {
  ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
  );

  return (
    <section className="mx-auto max-w-310 px-8">
      <div className="grid min-h-150 grid-cols-[auto_min-content] gap-0">
        <div className="flex flex-col gap-4 pr-2">
          <div className="grid grow grid-cols-2 gap-4">
            <Slot1 country={ranking.country} />

            <Slot2 country={ranking.country} />
          </div>

          <Slot3 ranking={ranking} />
        </div>

        <div className="pl-2">
          <Slot4 country={ranking.country} />
        </div>
      </div>
    </section>
  );
}
