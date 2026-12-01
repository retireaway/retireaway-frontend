import type { MatchCriteria } from "#/types/match-criteria";
import type { Plan } from "#/types/workspace/plan";

export type SavedKind = "Country" | "Specialist" | "Resource";

export type SavedMetadata = {
  readonly createdAt: string;
  readonly kind: SavedKind;
};

export type Profile = {
  readonly name: string;
  readonly age: number;
  readonly country: string;
  readonly married: boolean;
  readonly expenditure: number;
  readonly savings: number;
  readonly saved: Readonly<Record<string, SavedMetadata>>;
  readonly matchmaker: MatchCriteria;
  readonly plans: Readonly<Record<string, Plan>>;
  readonly updatedAt: string;
  readonly createdAt: string;
};
