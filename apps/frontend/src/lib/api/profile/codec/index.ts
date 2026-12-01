import * as MatchmakerCodec from "#/lib/api/profile/matchmaker/codec";
import type { MatchCriteriaEncoded } from "#/lib/api/profile/matchmaker/types";
import type { Profile } from "#/types/profile";

export type ProfileEncoded = Omit<Profile, "matchmaker"> & {
  readonly matchmaker: MatchCriteriaEncoded;
};

type ProfileSnapshotData = Omit<
  ProfileEncoded,
  "plans" | "saved" | "matchmaker"
> & {
  readonly plans?: ProfileEncoded["plans"];
  readonly saved?: ProfileEncoded["saved"];
  readonly matchmaker?: Partial<MatchCriteriaEncoded>;
};

export function encode(profile: Profile): ProfileEncoded {
  return {
    ...profile,
    matchmaker: MatchmakerCodec.encode(profile.matchmaker),
  };
}

export function decode(encoded: ProfileSnapshotData): Profile {
  return {
    ...encoded,
    plans: encoded.plans ?? {},
    saved: encoded.saved ?? {},
    matchmaker: MatchmakerCodec.decode(encoded.matchmaker ?? {}),
  };
}
