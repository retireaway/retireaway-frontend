import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Auth from "firebase/auth";
import {
  FirebaseClient,
  type FirebaseClientShape,
} from "#/lib/firebase-client";
import { AuthError } from "#/types/errors";
import { assertDefined, assertNonEmptyString } from "#/utils/assert";

export type SignInResult = {
  readonly uid: string;
  readonly email: string;
  readonly isNewUser: boolean;
};

export type AuthServiceShape = {
  readonly signInGoogle: () => Effect.Effect<SignInResult, AuthError>;
  readonly sendEmailLink: (
    email: string,
    redirectUrl: string,
  ) => Effect.Effect<void, AuthError>;
  readonly verifyEmailLink: (
    email: string,
    verificationUrl: string,
  ) => Effect.Effect<SignInResult, AuthError>;
  readonly signOut: () => Effect.Effect<void, AuthError>;
};

export class AuthService extends Context.Service<
  AuthService,
  AuthServiceShape
>()("retireaway/lib/AuthService") {}

function extractSignInResult(credential: Auth.UserCredential): SignInResult {
  const { uid, email } = credential.user;
  assertDefined(email, "authenticated user email must be present");
  assertNonEmptyString(uid, "authenticated user uid");
  const additionalInfo = Auth.getAdditionalUserInfo(credential);
  return {
    uid,
    email,
    isNewUser: additionalInfo?.isNewUser ?? false,
  };
}

function makeSignInGoogle(
  firebase: FirebaseClientShape,
): Effect.Effect<SignInResult, AuthError> {
  return Effect.tryPromise({
    try: async () =>
      Auth.signInWithPopup(firebase.auth, firebase.googleProvider),
    catch: (cause) =>
      new AuthError({
        operation: "SignInGoogle",
        message: "Google sign-in could not be completed.",
        cause,
      }),
  }).pipe(Effect.map(extractSignInResult));
}

function makeSendEmailLink(
  firebase: FirebaseClientShape,
  email: string,
  redirectUrl: string,
): Effect.Effect<void, AuthError> {
  assertNonEmptyString(email, "email");
  assertNonEmptyString(redirectUrl, "redirectUrl");
  return Effect.tryPromise({
    try: async () =>
      Auth.sendSignInLinkToEmail(firebase.auth, email, {
        url: redirectUrl,
        handleCodeInApp: true,
      }),
    catch: (cause) =>
      new AuthError({
        operation: "EmailLinkSend",
        message: "Unable to send verification link to that email.",
        cause,
      }),
  });
}

function makeVerifyEmailLink(
  firebase: FirebaseClientShape,
  email: string,
  verificationUrl: string,
): Effect.Effect<SignInResult, AuthError> {
  assertNonEmptyString(email, "email");
  assertNonEmptyString(verificationUrl, "verificationUrl");
  const isValidSignInLink = Auth.isSignInWithEmailLink(
    firebase.auth,
    verificationUrl,
  );
  if (!isValidSignInLink) {
    return Effect.fail(
      new AuthError({
        operation: "EmailLinkVerify",
        message: "This sign-in link is invalid or has already expired.",
      }),
    );
  }

  return Effect.tryPromise({
    try: async () =>
      Auth.signInWithEmailLink(firebase.auth, email, verificationUrl),
    catch: (cause) =>
      new AuthError({
        operation: "EmailLinkVerify",
        message:
          "Verification failed. Request a fresh sign-in link and try again.",
        cause,
      }),
  }).pipe(Effect.map(extractSignInResult));
}

function makeSignOut(
  firebase: FirebaseClientShape,
): Effect.Effect<void, AuthError> {
  return Effect.tryPromise({
    try: async () => Auth.signOut(firebase.auth),
    catch: (cause) =>
      new AuthError({
        operation: "SignOut",
        message: "Unable to sign out right now.",
        cause,
      }),
  });
}

function buildAuthService(firebase: FirebaseClientShape): AuthServiceShape {
  return AuthService.of({
    signInGoogle: () => makeSignInGoogle(firebase),
    sendEmailLink: (email, redirectUrl) =>
      makeSendEmailLink(firebase, email, redirectUrl),
    verifyEmailLink: (email, verificationUrl) =>
      makeVerifyEmailLink(firebase, email, verificationUrl),
    signOut: () => makeSignOut(firebase),
  });
}

export function makeAuthServiceLayer(): Layer.Layer<
  AuthService,
  never,
  FirebaseClient
> {
  return Layer.effect(
    AuthService,
    Effect.service(FirebaseClient).pipe(Effect.map(buildAuthService)),
  );
}

export function signInGoogleEffect(): Effect.Effect<
  SignInResult,
  AuthError,
  AuthService
> {
  return Effect.service(AuthService).pipe(
    Effect.flatMap((service) => service.signInGoogle()),
  );
}

export function sendEmailLinkEffect(
  email: string,
  redirectUrl: string,
): Effect.Effect<void, AuthError, AuthService> {
  return Effect.service(AuthService).pipe(
    Effect.flatMap((service) => service.sendEmailLink(email, redirectUrl)),
  );
}

export function verifyEmailLinkEffect(
  email: string,
  verificationUrl: string,
): Effect.Effect<SignInResult, AuthError, AuthService> {
  return Effect.service(AuthService).pipe(
    Effect.flatMap((service) =>
      service.verifyEmailLink(email, verificationUrl),
    ),
  );
}

export function signOutEffect(): Effect.Effect<void, AuthError, AuthService> {
  return Effect.service(AuthService).pipe(
    Effect.flatMap((service) => service.signOut()),
  );
}
