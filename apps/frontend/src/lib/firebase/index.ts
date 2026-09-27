import { assert } from "chai";
import * as Auth from "firebase/auth";
import * as Firebase from "firebase/app";
import * as Firestore from "firebase/firestore";
import type { MatchCriteria } from "#/types/match-criteria";

export async function init(): Promise<Firebase.FirebaseApp> {
  const response = await fetch("/__/firebase/init.json");
  assert.isOk(response.ok, "failed to fetch firebase config");
  const json: unknown = await response.json();
  const config = json as Record<string, string>;
  return Firebase.initializeApp(config);
}

export async function initAuth(): Promise<Auth.Auth> {
  const auth = Auth.getAuth();

  if (import.meta.env.DEV) {
    Auth.connectAuthEmulator(auth, "http://127.0.0.1:9099");
  }

  await auth.authStateReady();
  return auth;
}

export function initDb(app: Firebase.FirebaseApp): Firestore.Firestore {
  // const firestore = Firestore.getFirestore();

  const firestore = Firestore.initializeFirestore(app, {
    ignoreUndefinedProperties: true,
  });

  if (import.meta.env.DEV) {
    Firestore.connectFirestoreEmulator(firestore, "127.0.0.1", 8080);
  }

  return firestore;
}

export function initProvider(): Auth.AuthProvider {
  return new Auth.GoogleAuthProvider().setCustomParameters({
    prompt: "select_account",
  });
}

export const app = await init();
export const auth = await initAuth();
export const firestore = initDb(app);
export const provider = initProvider();

export async function sendLink(email: string): Promise<void> {
  const settings: Auth.ActionCodeSettings = {
    url: `${globalThis.location.origin}/auth/verify`,
    handleCodeInApp: true,
  };

  await Auth.sendSignInLinkToEmail(auth, email, settings);
}

export async function verify(
  email: string,
  url: string,
): Promise<Auth.UserCredential> {
  const message = "unexpected authentication method";
  assert.isOk(Auth.isSignInWithEmailLink(auth, url), message);
  return Auth.signInWithEmailLink(auth, email, url);
}

export async function signInWithGoogle() {
  const credential = await Auth.signInWithPopup(auth, provider);
  const info = Auth.getAdditionalUserInfo(credential);
  return { ...credential, ...info };
}

type OnboardData = {
  readonly name: string;
  readonly age: number;
  readonly country: string;
  readonly married: boolean;
  readonly expenditure: number;
  readonly savings: number;
};

export async function onboard(uid: string, data: OnboardData): Promise<void> {
  const documentRef = Firestore.doc(firestore, "profiles", uid);
  return Firestore.setDoc(documentRef, {
    ...data,
    saved: {},
    matchmaker: {},
    updatedAt: Firestore.serverTimestamp(),
    createdAt: Firestore.serverTimestamp(),
  });
}

type UpdateProfileData = {
  readonly name?: string;
  readonly age?: number;
  readonly country?: string;
  readonly married?: boolean;
  readonly expenditure?: number;
  readonly savings?: number;
};

export async function updateProfile(uid: string, data: UpdateProfileData) {
  const documentRef = Firestore.doc(firestore, "profiles", uid);
  return Firestore.updateDoc(documentRef, {
    ...data,
    updatedAt: Firestore.serverTimestamp(),
    createdAt: Firestore.serverTimestamp(),
  });
}

export async function signOut(): Promise<void> {
  return Auth.signOut(auth);
}

type SavedType = "Country" | "Specialist" | "Resource";
type SavedMetadata = {
  readonly createdAt: number;
  readonly type: SavedType;
};

type Profile = {
  readonly name: string;
  readonly age: number;
  readonly country: string;
  readonly married: boolean;
  readonly expenditure: number;
  readonly savings: number;
  readonly saved: Readonly<Record<string, SavedMetadata>>;
  readonly matchmaker: MatchCriteria;
  readonly updatedAt: number;
  readonly createdAt: number;
};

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

type ObserverFn = (session: Session) => void;
export function subscribeSession(observer: ObserverFn): () => void {
  let unsubscribeProfile: Firestore.Unsubscribe | undefined;

  const unsubscribeAuth = Auth.onAuthStateChanged(auth, (user) => {
    if (user === null) {
      observer({ tag: "NotAuthenticated" });
      unsubscribeProfile?.();
      return undefined;
    }

    observer({ tag: "Loading" });

    const profileRef = Firestore.doc(firestore, "profiles", user.uid);

    unsubscribeProfile?.();
    unsubscribeProfile = Firestore.onSnapshot(
      profileRef,
      (snapshot) => {
        const { uid, email } = user;
        assert.isNotNull(email);

        const profile = snapshot.exists()
          ? (snapshot.data() as Profile)
          : undefined;

        observer({
          tag: "Authenticated",
          uid,
          email,
          profile,
        });

        return undefined;
      },
      () => {
        observer({ tag: "NotAuthenticated" });
        unsubscribeProfile?.();
      },
    );
  });

  return () => {
    unsubscribeAuth();
    unsubscribeProfile?.();
  };
}

export async function save(
  uid: string,
  id: string,
  type: SavedType,
): Promise<void> {
  const documentRef = Firestore.doc(firestore, "profiles", uid);
  return Firestore.updateDoc(documentRef, {
    updatedAt: Firestore.serverTimestamp(),
    [`saved.${id}`]: {
      type,
      createdAt: Firestore.serverTimestamp(),
    },
  });
}

export async function remove(uid: string, id: string): Promise<void> {
  const documentRef = Firestore.doc(firestore, "profiles", uid);
  return Firestore.updateDoc(documentRef, {
    updatedAt: Firestore.serverTimestamp(),
    [`saved.${id}`]: Firestore.deleteField(),
  });
}

export async function saveMatchmakerResponses(
  uid: string,
  criteria: MatchCriteria,
): Promise<void> {
  const documentRef = Firestore.doc(firestore, "profiles", uid);
  return Firestore.updateDoc(documentRef, {
    updatedAt: Firestore.serverTimestamp(),
    matchmaker: criteria,
  });
}
