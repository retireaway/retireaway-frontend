import type { MatchCriteria } from "#/types/match-criteria";
import type { Plan } from "#/types/workspace";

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

export type ProfileFormFields = Pick<
  Profile,
  "name" | "age" | "country" | "married" | "expenditure" | "savings"
>;

export type Session =
  | { readonly tag: "Loading" }
  | { readonly tag: "NotAuthenticated" }
  | {
      readonly tag: "Authenticated";
      readonly uid: string;
      readonly email: string;
      readonly profile: Profile | undefined;
    };
