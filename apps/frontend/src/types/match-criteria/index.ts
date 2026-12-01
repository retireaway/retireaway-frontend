import type { NonEmptyReadonlyArray } from "effect/Array";
import type { Option } from "effect/Option";

type Age = "under_50" | "50_54" | "55_59" | "60_64" | "65_69" | "70_plus";
type Budget =
  | "single-up-to-1800"
  | "single-up-to-2500"
  | "single-up-to-3500"
  | "single-up-to-5000"
  | "couple-up-to-2500"
  | "couple-up-to-3500"
  | "couple-up-to-4500"
  | "couple-up-to-6500";
type Climate =
  | "mediterranean"
  | "tropical"
  | "temperate"
  | "arid"
  | "subtropical"
  | "cold"
  | "mixed";
type Community = "high" | "moderate" | "low";
type Continent =
  "europe" | "americas" | "asia" | "oceania" | "africa-middle-east";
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
type English = "essential" | "moderate" | "flexible";
type Household = "single" | "couple" | "family";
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
type Property = "purchase" | "rent";
type Setting =
  | "city-large"
  | "city-small"
  | "town-small"
  | "coastal"
  | "countryside"
  | "island";
type Tax = "low" | "moderate" | "flexible";
type Timeline = "year-1" | "year-1-3" | "year-3-5" | "undecided";
type Visa = "retirement" | "passive-income" | "savings" | "investment";

export type MatchCriteria = {
  readonly age: Option<Age>;
  readonly budget: Option<Budget>;
  readonly climate: Option<Climate>;
  readonly community: Option<Community>;
  readonly continents: Option<NonEmptyReadonlyArray<Continent>>;
  readonly disqualifiers: Option<NonEmptyReadonlyArray<Disqualifier>>;
  readonly english: Option<English>;
  readonly household: Option<Household>;
  readonly priorities: Option<NonEmptyReadonlyArray<Priority>>;
  readonly priorityHighest: Option<Priority>;
  readonly priorityLowest: Option<Priority>;
  readonly property: Option<Property>;
  readonly purchase: Option<string>;
  readonly rent: Option<string>;
  readonly setting: Option<Setting>;
  readonly tax: Option<Tax>;
  readonly timeline: Option<Timeline>;
  readonly visa: Option<Visa>;
};
