import * as Effect from "effect/Effect";
import * as Result from "effect/Result";
import * as Auth from "firebase/auth";
import * as Firestore from "firebase/firestore";
import { decodeProfileResult } from "#/lib/codecs/profile-codec";
import {
  FirebaseClient,
  type FirebaseClientShape,
} from "#/lib/firebase-client";
import { runAppEffect } from "#/lib/runtime";
import type { Session } from "#/types/profile";
import { assertDefined } from "#/utils/assert";

export type SessionObserver = (session: Session) => void;

function attachAuthSubscription(
  firebase: FirebaseClientShape,
  observer: SessionObserver,
): () => void {
  let unsubscribeProfile: Firestore.Unsubscribe | undefined;

  function clearProfileSubscription(): void {
    unsubscribeProfile?.();
    unsubscribeProfile = undefined;
  }

  const unsubscribeAuth = Auth.onAuthStateChanged(firebase.auth, (user) => {
    clearProfileSubscription();

    if (user === null) {
      observer({ tag: "NotAuthenticated" });
      return;
    }

    observer({ tag: "Loading" });

    unsubscribeProfile = Firestore.onSnapshot(
      firebase.profileDocRef(user.uid),
      (snapshot) => {
        assertDefined(user.email, "authenticated user email must be non-null");
        const profile = snapshot.exists()
          ? Result.getOrUndefined(decodeProfileResult(snapshot.data()))
          : undefined;
        observer({
          tag: "Authenticated",
          uid: user.uid,
          email: user.email,
          profile,
        });
      },
      () => {
        clearProfileSubscription();
        observer({ tag: "NotAuthenticated" });
      },
    );
  });

  return () => {
    unsubscribeAuth();
    clearProfileSubscription();
  };
}

export function subscribeSession(observer: SessionObserver): () => void {
  let isDisposed = false;
  let detach: (() => void) | undefined;

  void runAppEffect(Effect.service(FirebaseClient)).then((result) => {
      if (isDisposed) {
        return;
      }

      Result.match(result, {
        onFailure() {
          observer({ tag: "NotAuthenticated" });
        },
        onSuccess(firebase) {
          detach = attachAuthSubscription(firebase, observer);
        },
      });
  });

  return () => {
    isDisposed = true;
    detach?.();
  };
}
