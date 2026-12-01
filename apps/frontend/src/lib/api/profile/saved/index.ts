import * as Firestore from "firebase/firestore";
import { docRefGet } from "#/lib/api/_firebase/firestore";
import type { SavedKind, SavedMetadata } from "#/types/profile";

export async function create(
  profileId: string,
  itemId: string,
  kind: SavedKind,
): Promise<SavedMetadata> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();
  const metadata: SavedMetadata = { kind, createdAt: timestamp };

  await Firestore.updateDoc(profileRef, {
    updatedAt: timestamp,
    [`saved.${itemId}`]: metadata,
  });

  return metadata;
}

export async function remove(profileId: string, itemId: string): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);

  await Firestore.updateDoc(profileRef, {
    updatedAt: Temporal.Now.instant().toString(),
    [`saved.${itemId}`]: Firestore.deleteField(),
  });
}
