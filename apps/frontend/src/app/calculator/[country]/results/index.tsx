import { assert } from "chai";
import * as Lucide from "lucide-react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { SummaryCard } from "./components/summary";
import { Breakdown } from "./components/breakdown";
import { RequiredSavingsCard } from "./components/required-savings";
import { Compare } from "./components/compare";
import { Page } from "#/components/page";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import {
  useParametersCalculatorResponses,
  useParametersCountry,
} from "#/hooks";
import { calculateCountryRetirementCost } from "#/utils/calculator";
import { ICONS } from "#/config";
import { MatchmakerCard } from "#/components/matchmaker-card";

export function CalculatorResults() {
  const country = useParametersCountry();

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
    compactDisplay: "short",
  });

  const responses = useParametersCalculatorResponses();

  const total = calculateCountryRetirementCost(
    responses,
    responses.targetCountry,
  );
  const homeTotalCost = calculateCountryRetirementCost(
    responses,
    responses.sourceCountry,
  );

  const similarCosts = responses.targetCountry.similarCountries.map((id) => {
    const similar = COUNTRIES.find((item) => item.slug === id);
    assert.isDefined(similar, "similar country not found");

    return {
      country: similar,
      cost: calculateCountryRetirementCost(responses, similar),
    };
  });

  ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
  );

  return (
    <Page>
      <div className="mx-auto">
        <div className="mt-6 flex flex-wrap items-center gap-x-1 gap-y-0 px-6">
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              #Retirement calculator
            </span>
          </p>
          <Lucide.ChevronRight className="mt-1 size-3.5" />
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              #Country
            </span>
          </p>
          <Lucide.ChevronRight className="mt-1 size-3.5" />
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              #{country.name}
            </span>
          </p>
        </div>

        <div className="my-12 grid max-w-280 grid-cols-1 gap-12 px-6 lg:grid-cols-[40fr_60fr] lg:gap-6">
          <div className="border-r-0 border-neutral-200 lg:sticky lg:top-32 lg:h-172">
            <div className="rounded-md border border-neutral-300 p-3">
              <div className="relative h-60 overflow-hidden rounded-md border border-neutral-100 bg-neutral-50">
                <img
                  src={`/images/countries/${country.slug}/${country.slug}.webp`}
                  className="absolute top-0 left-0 size-full object-cover object-center"
                />
              </div>

              <div className="h-2" />

              <div className="px-1">
                <div className="flex flex-row items-center justify-start gap-2">
                  <header>
                    <h1 className="text-2xl leading-tight font-bold tracking-tight text-neutral-800 lg:text-2xl">
                      {country.name}
                    </h1>
                  </header>

                  <div className="relative size-7 overflow-hidden rounded-full border border-neutral-400">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                      width="40"
                      alt={country.name}
                      className="absolute top-0 left-0 size-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="h-2" />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1 lg:gap-2">
                    <ChipA
                      icon={ICONS.get(country.climate)}
                      text={country.climate}
                    />

                    <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 lg:size-2" />

                    <ChipA icon={Lucide.MapPinned} text={country.subregion} />
                  </div>

                  <div className="flex items-center gap-1 lg:gap-2">
                    <ChipA
                      icon={Lucide.UserRound}
                      text={`Single ${formatter.format(country.expenditure.single)}/month`}
                    />

                    <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 lg:size-2" />

                    <ChipA
                      icon={Lucide.UsersRound}
                      text={`Couple ${formatter.format(country.expenditure.couple)}/month`}
                    />
                  </div>
                </div>

                <div className="h-6" />
              </div>
            </div>

            <div className="h-6" />

            <MatchmakerCard country={country} />
          </div>

          <div className="">
            <SummaryCard
              retirementDuration={responses.retirementDuration}
              targetCountryName={responses.targetCountry.name}
              targetCountryInflationRate={responses.targetCountry.inflationRate}
              total={total}
            />

            <div className="h-6" />

            <Breakdown totalCost={total} />

            <div className="h-6" />

            <RequiredSavingsCard
              totalCost={total}
              retirementAge={responses.retirementAge}
              currentAge={responses.retirementDuration}
              currentSavings={responses.currentSavings}
              targetCountryName={responses.targetCountry.name}
            />

            <div className="h-6" />

            <Compare
              targetTotalCost={total}
              homeTotalCost={homeTotalCost}
              similarCosts={similarCosts}
              sourceCountryName={responses.sourceCountry.name}
              targetCountryName={responses.targetCountry.name}
            />

            <div className="h-10" />
          </div>
        </div>
      </div>
    </Page>
  );
}

function ChipA({
  icon: Icon,
  text,
}: {
  icon?: Lucide.LucideIcon | undefined;
  text: string;
}) {
  return (
    <div className="flex flex-row items-center justify-start gap-1 lg:gap-1.5">
      {Icon && <Icon className="size-4 shrink-0 stroke-neutral-800" />}

      <div className="flex w-min items-center gap-1 border-b border-neutral-800">
        <span className="text-sm font-medium whitespace-nowrap text-neutral-800">
          {text}
        </span>
      </div>
    </div>
  );
}
