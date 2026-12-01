import * as Firestore from "firebase/firestore";
import { encode } from "./codec";
import { decode as matchmakerDecode } from "./matchmaker/codec";
import { docRefGet } from "#/lib/api/_firebase/firestore";
import type { Profile } from "#/types/profile";

type ProfileMetadata =
  "name" | "age" | "country" | "married" | "expenditure" | "savings";

export async function create(
  profileId: string,
  data: Pick<Profile, ProfileMetadata>,
): Promise<Profile> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();
  const { name, age, country, married, expenditure, savings } = data;

  const profile: Profile = {
    name,
    age,
    country,
    married,
    expenditure,
    savings,
    plans: {},
    saved: {},
    matchmaker: matchmakerDecode({}),
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  await Firestore.setDoc(profileRef, encode(profile));

  return profile;
}

type ProfileUpdateData = Partial<Pick<Profile, ProfileMetadata>>;

export async function update(
  profileId: string,
  data: ProfileUpdateData,
): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);
  const { name, age, country, married, expenditure, savings } = data;

  await Firestore.updateDoc(profileRef, {
    name,
    age,
    country,
    married,
    expenditure,
    savings,
    updatedAt: Temporal.Now.instant().toString(),
  });
}
