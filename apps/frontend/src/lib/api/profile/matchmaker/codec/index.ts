import * as Option from "effect/Option";
import {
  isReadonlyArrayNonEmpty,
  type NonEmptyReadonlyArray,
} from "effect/Array";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchCriteriaEncoded } from "#/lib/api/profile/matchmaker/types";

export function encode(criteria: MatchCriteria): MatchCriteriaEncoded {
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

function optionEncode<T>(
  value: undefined | Option.Option<T>,
): undefined | null | T {
  return value === undefined ? undefined : Option.getOrNull(value);
}

type MatchCriteriaEncodedPartial = {
  readonly [K in keyof MatchCriteriaEncoded]:
    | undefined
    | MatchCriteriaEncoded[K];
};

export function encodePartial(
  criteria: Partial<MatchCriteria>,
): MatchCriteriaEncodedPartial {
  return {
    age: optionEncode(criteria.age),
    budget: optionEncode(criteria.budget),
    climate: optionEncode(criteria.climate),
    community: optionEncode(criteria.community),
    continents: optionEncode(criteria.continents),
    disqualifiers: optionEncode(criteria.disqualifiers),
    english: optionEncode(criteria.english),
    household: optionEncode(criteria.household),
    priorities: optionEncode(criteria.priorities),
    priorityHighest: optionEncode(criteria.priorityHighest),
    priorityLowest: optionEncode(criteria.priorityLowest),
    property: optionEncode(criteria.property),
    purchase: optionEncode(criteria.purchase),
    rent: optionEncode(criteria.rent),
    setting: optionEncode(criteria.setting),
    tax: optionEncode(criteria.tax),
    timeline: optionEncode(criteria.timeline),
    visa: optionEncode(criteria.visa),
  };
}

function nonEmptyDecode<T>(
  value: null | undefined | readonly T[],
): Option.Option<NonEmptyReadonlyArray<T>> {
  return Option.filter(Option.fromNullishOr(value), isReadonlyArrayNonEmpty);
}

export function decode(encoded: Partial<MatchCriteriaEncoded>): MatchCriteria {
  return {
    age: Option.fromNullishOr(encoded.age),
    budget: Option.fromNullishOr(encoded.budget),
    climate: Option.fromNullishOr(encoded.climate),
    community: Option.fromNullishOr(encoded.community),
    continents: nonEmptyDecode(encoded.continents),
    disqualifiers: nonEmptyDecode(encoded.disqualifiers),
    english: Option.fromNullishOr(encoded.english),
    household: Option.fromNullishOr(encoded.household),
    priorities: nonEmptyDecode(encoded.priorities),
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
