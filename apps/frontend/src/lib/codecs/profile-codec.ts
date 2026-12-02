import * as Predicate from "effect/Predicate";
import * as Result from "effect/Result";
import {
  decodeMatchCriteria,
  encodeMatchCriteria,
  type MatchCriteriaEncoded,
} from "#/lib/codecs/matchmaker-codec";
import { CodecError } from "#/types/errors";
import type { Profile } from "#/types/profile";

export type ProfileEncoded = Omit<Profile, "matchmaker"> & {
  readonly matchmaker: MatchCriteriaEncoded;
};

type ProfileSnapshotShape = Omit<
  ProfileEncoded,
  "plans" | "saved" | "matchmaker"
> & {
  readonly plans?: ProfileEncoded["plans"] | undefined;
  readonly saved?: ProfileEncoded["saved"] | undefined;
  readonly matchmaker?: Partial<MatchCriteriaEncoded> | undefined;
};

export function encodeProfile(profile: Profile): ProfileEncoded {
  return {
    ...profile,
    matchmaker: encodeMatchCriteria(profile.matchmaker),
  };
}

function isProfileRecordShape(
  candidate: unknown,
): candidate is ProfileSnapshotShape {
  if (!Predicate.isObject(candidate)) {
    return false;
  }

  const record = candidate as Record<string, unknown>;
  return (
    Predicate.isString(record["name"]) &&
    Predicate.isNumber(record["age"]) &&
    Predicate.isString(record["country"]) &&
    Predicate.isBoolean(record["married"]) &&
    Predicate.isNumber(record["expenditure"]) &&
    Predicate.isNumber(record["savings"])
  );
}

export function decodeProfileResult(
  rawDocument: unknown,
): Result.Result<Profile, CodecError> {
  return Result.succeed(rawDocument).pipe(
    Result.filterOrFail(
      isProfileRecordShape,
      (cause) =>
        new CodecError({
          target: "Profile",
          message: "Firestore profile document is missing required fields.",
          cause,
        }),
    ),
    Result.map((encoded) => ({
      ...encoded,
      plans: encoded.plans ?? {},
      saved: encoded.saved ?? {},
      matchmaker: decodeMatchCriteria(encoded.matchmaker ?? {}),
    })),
  );
}
