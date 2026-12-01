import * as Firestore from "firebase/firestore";
import { app } from "#/lib/api/_firebase/app";

function firestoreInit(): Firestore.Firestore {
  const instance = Firestore.initializeFirestore(app, {
    ignoreUndefinedProperties: true,
  });

  if (import.meta.env.DEV) {
    Firestore.connectFirestoreEmulator(instance, "127.0.0.1", 8080);
  }

  return instance;
}

export const firestore = firestoreInit();

export function docRefGet(
  collection: "profiles",
  id: string,
): Firestore.DocumentReference {
  return Firestore.doc(firestore, collection, id);
}
