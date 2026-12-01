import { assert } from "chai";
import * as Auth from "firebase/auth";
import * as Firestore from "firebase/firestore";
import { auth } from "#/lib/api/_firebase";
import { docRefGet } from "#/lib/api/_firebase/firestore";
import {
  decode as profileDecode,
  type ProfileEncoded,
} from "#/lib/api/profile/codec";
import type { Profile } from "#/types/profile";

type NotAuthenticated = {
  readonly tag: "NotAuthenticated";
};

type Loading = {
  readonly tag: "Loading";
};

type Authenticated = {
  readonly tag: "Authenticated";
  readonly uid: string;
  readonly email: string;
  readonly profile: undefined | Profile;
};

export type Session = NotAuthenticated | Loading | Authenticated;

type Observer = (session: Session) => void;

export function subscribe(observer: Observer): () => void {
  let unsubscribeProfile: Firestore.Unsubscribe | undefined;

  function profileUnsubscribe(): void {
    unsubscribeProfile?.();
    unsubscribeProfile = undefined;
  }

  const unsubscribeAuth = Auth.onAuthStateChanged(auth, (user) => {
    profileUnsubscribe();

    if (user === null) {
      observer({ tag: "NotAuthenticated" });
      return;
    }

    observer({ tag: "Loading" });

    const profileRef = docRefGet("profiles", user.uid);

    unsubscribeProfile = Firestore.onSnapshot(
      profileRef,
      (snapshot) => {
        const { uid, email } = user;
        {
          const message = "missing authenticated user email";
          assert.isNotNull(email, message);
        }

        const profile = snapshot.exists()
          ? profileDecode(snapshot.data() as ProfileEncoded)
          : undefined;

        observer({ tag: "Authenticated", uid, email, profile });
      },
      () => {
        profileUnsubscribe();
        observer({ tag: "NotAuthenticated" });
      },
    );
  });

  return () => {
    unsubscribeAuth();
    profileUnsubscribe();
  };
}
