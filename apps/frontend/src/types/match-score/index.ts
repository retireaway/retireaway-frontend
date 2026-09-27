import type { CountryT } from "#/types/country";

type Detail = {
  readonly title: string;
  readonly description: string;
};

export type MatchScore = {
  readonly country: CountryT;
  readonly score: number;
  readonly pass: readonly Detail[];
  readonly fail: readonly Detail[];
};
