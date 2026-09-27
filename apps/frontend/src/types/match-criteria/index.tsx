type Priority =
  | "cost"
  | "healthcare"
  | "safety"
  | "residency"
  | "climate"
  | "tax"
  | "housing"
  | "lifestyle"
  | "english"
  | "connectivity";

type Continent =
  "europe" | "americas" | "asia" | "oceania" | "africa-middle-east";

type Climate =
  | "mediterranean"
  | "tropical"
  | "temperate"
  | "arid"
  | "subtropical"
  | "cold"
  | "mixed";

type Setting =
  | "city-large"
  | "city-small"
  | "town-small"
  | "coastal"
  | "countryside"
  | "island";

type Disqualifier =
  | "healthcare-bad"
  | "crime-high"
  | "visa-hard"
  | "cost-high"
  | "tax-high"
  | "climate-hot"
  | "climate-cold"
  | "english-low"
  | "poor-flights"
  | "infrastructure-bad";

type Timeline = "year-1" | "year-1-3" | "year-3-5" | "undecided";

type Visa = "retirement" | "passive-income" | "savings" | "investment";

type Budget =
  | "single-up-to-1800"
  | "single-up-to-2500"
  | "single-up-to-3500"
  | "single-up-to-5000"
  | "couple-up-to-2500"
  | "couple-up-to-3500"
  | "couple-up-to-4500"
  | "couple-up-to-6500";

export type MatchCriteria = {
  readonly age?:
    undefined | "under_50" | "50_54" | "55_59" | "60_64" | "65_69" | "70_plus";
  readonly disqualifiers?: undefined | readonly Disqualifier[];
  readonly household?: undefined | "single" | "couple" | "family";
  readonly budget?: undefined | Budget;
  readonly property?: undefined | "purchase" | "rent";
  readonly rent?: undefined | string;
  readonly purchase?: undefined | string;
  readonly community?: undefined | "high" | "moderate" | "low";
  readonly priorities?: undefined | readonly Priority[];
  readonly priorityLowest?: undefined | Priority;
  readonly priorityHighest?: undefined | Priority;
  readonly climate?: undefined | Climate;
  readonly continents?: undefined | readonly Continent[];
  readonly english?: undefined | "essential" | "moderate" | "flexible";
  readonly setting?: undefined | Setting;
  readonly timeline?: undefined | Timeline;
  readonly tax?: undefined | "low" | "moderate" | "flexible";
  readonly visa?: undefined | Visa;
};
