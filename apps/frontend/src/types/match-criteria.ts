import type { NonEmptyReadonlyArray } from "effect/Array";
import * as Option from "effect/Option";

export type MatchAge =
  | "under_50"
  | "50_54"
  | "55_59"
  | "60_64"
  | "65_69"
  | "70_plus";

export type MatchBudget =
  | "single-up-to-1800"
  | "single-up-to-2500"
  | "single-up-to-3500"
  | "single-up-to-5000"
  | "couple-up-to-2500"
  | "couple-up-to-3500"
  | "couple-up-to-4500"
  | "couple-up-to-6500";

export type MatchClimate =
  | "mediterranean"
  | "tropical"
  | "temperate"
  | "arid"
  | "subtropical"
  | "cold"
  | "mixed";

export type MatchCommunity = "high" | "moderate" | "low";

export type MatchContinent =
  | "europe"
  | "americas"
  | "asia"
  | "oceania"
  | "africa-middle-east";

export type MatchDisqualifier =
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

export type MatchEnglish = "essential" | "moderate" | "flexible";

export type MatchHousehold = "single" | "couple" | "family";

export type MatchPriority =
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

export type MatchProperty = "purchase" | "rent";

export type MatchSetting =
  | "city-large"
  | "city-small"
  | "town-small"
  | "coastal"
  | "countryside"
  | "island";

export type MatchTax = "low" | "moderate" | "flexible";

export type MatchTimeline = "year-1" | "year-1-3" | "year-3-5" | "undecided";

export type MatchVisa =
  | "retirement"
  | "passive-income"
  | "savings"
  | "investment";

export type MatchCriteria = {
  readonly age: Option.Option<MatchAge>;
  readonly budget: Option.Option<MatchBudget>;
  readonly climate: Option.Option<MatchClimate>;
  readonly community: Option.Option<MatchCommunity>;
  readonly continents: Option.Option<NonEmptyReadonlyArray<MatchContinent>>;
  readonly disqualifiers: Option.Option<
    NonEmptyReadonlyArray<MatchDisqualifier>
  >;
  readonly english: Option.Option<MatchEnglish>;
  readonly household: Option.Option<MatchHousehold>;
  readonly priorities: Option.Option<NonEmptyReadonlyArray<MatchPriority>>;
  readonly priorityHighest: Option.Option<MatchPriority>;
  readonly priorityLowest: Option.Option<MatchPriority>;
  readonly property: Option.Option<MatchProperty>;
  readonly purchase: Option.Option<string>;
  readonly rent: Option.Option<string>;
  readonly setting: Option.Option<MatchSetting>;
  readonly tax: Option.Option<MatchTax>;
  readonly timeline: Option.Option<MatchTimeline>;
  readonly visa: Option.Option<MatchVisa>;
};

export function createEmptyMatchCriteria(): MatchCriteria {
  return {
    age: Option.none(),
    budget: Option.none(),
    climate: Option.none(),
    community: Option.none(),
    continents: Option.none(),
    disqualifiers: Option.none(),
    english: Option.none(),
    household: Option.none(),
    priorities: Option.none(),
    priorityHighest: Option.none(),
    priorityLowest: Option.none(),
    property: Option.none(),
    purchase: Option.none(),
    rent: Option.none(),
    setting: Option.none(),
    tax: Option.none(),
    timeline: Option.none(),
    visa: Option.none(),
  };
}
