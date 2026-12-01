import { assert } from "chai";
import * as Firebase from "firebase/app";

async function appInit(): Promise<Firebase.FirebaseApp> {
  const response = await fetch("/__/firebase/init.json");
  assert.isOk(response.ok, "failed to fetch firebase config");
  const json: unknown = await response.json();
  const config = json as Record<string, string>;
  return Firebase.initializeApp(config);
}

export const app = await appInit();
