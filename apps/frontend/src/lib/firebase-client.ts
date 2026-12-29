import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Firebase from "firebase/app";
import * as Auth from "firebase/auth";
import * as Firestore from "firebase/firestore";
import { assert, assertNonEmptyString } from "#/utils/assert";

export type FirebaseClientShape = {
  readonly app: Firebase.FirebaseApp;
  readonly auth: Auth.Auth;
  readonly firestore: Firestore.Firestore;
  readonly googleProvider: Auth.GoogleAuthProvider;
  readonly profileDocRef: (uid: string) => Firestore.DocumentReference;
};

export class FirebaseClient extends Context.Service<
  FirebaseClient,
  FirebaseClientShape
>()("retireaway/lib/FirebaseClient") {}

async function initializeFirebaseBundle(): Promise<FirebaseClientShape> {
  const response = await fetch("/__/firebase/init.json");
  assert(response.ok, "failed to fetch /__/firebase/init.json");

  const config = (await response.json()) as Record<string, string>;
  const app = Firebase.initializeApp(config);

  const auth = Auth.getAuth(app);
  if (import.meta.env.DEV) {
    Auth.connectAuthEmulator(auth, "http://127.0.0.1:9099", {
      disableWarnings: true,
    });
  }

  await auth.authStateReady();

  const firestore = Firestore.initializeFirestore(app, {
    ignoreUndefinedProperties: true,
  });
  if (import.meta.env.DEV) {
    Firestore.connectFirestoreEmulator(firestore, "127.0.0.1", 8080);
  }

  const googleProvider = new Auth.GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: "select_account" });

  return FirebaseClient.of({
    app,
    auth,
    firestore,
    googleProvider,
    profileDocRef(uid: string) {
      assertNonEmptyString(uid, "profile document uid");
      return Firestore.doc(firestore, "profiles", uid);
    },
  });
}

export function makeFirebaseClientLayer(): Layer.Layer<FirebaseClient> {
  return Layer.effect(
    FirebaseClient,
    Effect.promise(async () => initializeFirebaseBundle()),
  );
}
