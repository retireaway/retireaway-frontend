import {
  isReadonlyArrayNonEmpty,
  type NonEmptyReadonlyArray,
} from "effect/Array";
import * as Option from "effect/Option";
import type {
  MatchAge,
  MatchBudget,
  MatchClimate,
  MatchCommunity,
  MatchContinent,
  MatchCriteria,
  MatchDisqualifier,
  MatchEnglish,
  MatchHousehold,
  MatchPriority,
  MatchProperty,
  MatchSetting,
  MatchTax,
  MatchTimeline,
  MatchVisa,
} from "#/types/match-criteria";

export type MatchCriteriaEncoded = {
  readonly age: MatchAge | null;
  readonly budget: MatchBudget | null;
  readonly climate: MatchClimate | null;
  readonly community: MatchCommunity | null;
  readonly continents: readonly MatchContinent[] | null;
  readonly disqualifiers: readonly MatchDisqualifier[] | null;
  readonly english: MatchEnglish | null;
  readonly household: MatchHousehold | null;
  readonly priorities: readonly MatchPriority[] | null;
  readonly priorityHighest: MatchPriority | null;
  readonly priorityLowest: MatchPriority | null;
  readonly property: MatchProperty | null;
  readonly purchase: string | null;
  readonly rent: string | null;
  readonly setting: MatchSetting | null;
  readonly tax: MatchTax | null;
  readonly timeline: MatchTimeline | null;
  readonly visa: MatchVisa | null;
};

export type MatchCriteriaEncodedPartial = {
  readonly [K in keyof MatchCriteriaEncoded]:
    | MatchCriteriaEncoded[K]
    | undefined;
};

function encodeOptionalField<T>(
  field: Option.Option<T> | undefined,
): T | null | undefined {
  return field === undefined ? undefined : Option.getOrNull(field);
}

function decodeNonEmptyArray<T>(
  items: readonly T[] | null | undefined,
): Option.Option<NonEmptyReadonlyArray<T>> {
  return Option.fromNullishOr(items).pipe(
    Option.filter(isReadonlyArrayNonEmpty),
  );
}

export function encodeMatchCriteria(
  criteria: MatchCriteria,
): MatchCriteriaEncoded {
  return {
    age: Option.getOrNull(criteria.age),
    budget: Option.getOrNull(criteria.budget),
    climate: Option.getOrNull(criteria.climate),
    community: Option.getOrNull(criteria.community),
    continents: Option.getOrNull(criteria.continents),
    disqualifiers: Option.getOrNull(criteria.disqualifiers),
    english: Option.getOrNull(criteria.english),
    household: Option.getOrNull(criteria.household),
    priorities: Option.getOrNull(criteria.priorities),
    priorityHighest: Option.getOrNull(criteria.priorityHighest),
    priorityLowest: Option.getOrNull(criteria.priorityLowest),
    property: Option.getOrNull(criteria.property),
    purchase: Option.getOrNull(criteria.purchase),
    rent: Option.getOrNull(criteria.rent),
    setting: Option.getOrNull(criteria.setting),
    tax: Option.getOrNull(criteria.tax),
    timeline: Option.getOrNull(criteria.timeline),
    visa: Option.getOrNull(criteria.visa),
  };
}

export function encodeMatchCriteriaPartial(
  criteria: Partial<MatchCriteria>,
): MatchCriteriaEncodedPartial {
  return {
    age: encodeOptionalField(criteria.age),
    budget: encodeOptionalField(criteria.budget),
    climate: encodeOptionalField(criteria.climate),
    community: encodeOptionalField(criteria.community),
    continents: encodeOptionalField(criteria.continents),
    disqualifiers: encodeOptionalField(criteria.disqualifiers),
    english: encodeOptionalField(criteria.english),
    household: encodeOptionalField(criteria.household),
    priorities: encodeOptionalField(criteria.priorities),
    priorityHighest: encodeOptionalField(criteria.priorityHighest),
    priorityLowest: encodeOptionalField(criteria.priorityLowest),
    property: encodeOptionalField(criteria.property),
    purchase: encodeOptionalField(criteria.purchase),
    rent: encodeOptionalField(criteria.rent),
    setting: encodeOptionalField(criteria.setting),
    tax: encodeOptionalField(criteria.tax),
    timeline: encodeOptionalField(criteria.timeline),
    visa: encodeOptionalField(criteria.visa),
  };
}

export function decodeMatchCriteria(
  encoded: Partial<MatchCriteriaEncoded>,
): MatchCriteria {
  return {
    age: Option.fromNullishOr(encoded.age),
    budget: Option.fromNullishOr(encoded.budget),
    climate: Option.fromNullishOr(encoded.climate),
    community: Option.fromNullishOr(encoded.community),
    continents: decodeNonEmptyArray(encoded.continents),
    disqualifiers: decodeNonEmptyArray(encoded.disqualifiers),
    english: Option.fromNullishOr(encoded.english),
    household: Option.fromNullishOr(encoded.household),
    priorities: decodeNonEmptyArray(encoded.priorities),
    priorityHighest: Option.fromNullishOr(encoded.priorityHighest),
    priorityLowest: Option.fromNullishOr(encoded.priorityLowest),
    property: Option.fromNullishOr(encoded.property),
    purchase: Option.fromNullishOr(encoded.purchase),
    rent: Option.fromNullishOr(encoded.rent),
    setting: Option.fromNullishOr(encoded.setting),
    tax: Option.fromNullishOr(encoded.tax),
    timeline: Option.fromNullishOr(encoded.timeline),
    visa: Option.fromNullishOr(encoded.visa),
  };
}
