import * as Firestore from "firebase/firestore";
import { encodePartial } from "./codec";
import { docRefGet } from "#/lib/api/_firebase/firestore";
import type { MatchCriteria } from "#/types/match-criteria";

export async function update(
  profileId: string,
  criteria: Partial<MatchCriteria>,
): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);
  const entries = Object.entries(encodePartial(criteria)).map(
    ([key, value]) => [`matchmaker.${key}`, value] as const,
  );

  await Firestore.updateDoc(profileRef, {
    ...Object.fromEntries(entries),
    updatedAt: Temporal.Now.instant().toString(),
  });
}
