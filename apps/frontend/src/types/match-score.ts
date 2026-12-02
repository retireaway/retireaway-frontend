import type { CountryT } from "#/types/country";

export type MatchScoreDetail = {
  readonly title: string;
  readonly description: string;
};

export type MatchScore = {
  readonly country: CountryT;
  readonly score: number;
  readonly pass: readonly MatchScoreDetail[];
  readonly fail: readonly MatchScoreDetail[];
};
