import { assert } from "chai";
import * as Auth from "firebase/auth";
import { auth } from "#/lib/api/_firebase";
import { providers } from "#/lib/api/_firebase/auth";

export type SignInResult = {
  readonly uid: string;
  readonly email: string;
  readonly isNewUser: boolean;
};

export async function emailLinkSend(email: string, url: string): Promise<void> {
  const settings = { url, handleCodeInApp: true } as const;
  await Auth.sendSignInLinkToEmail(auth, email, settings);
}

export async function emailLinkVerify(
  email: string,
  url: string,
): Promise<SignInResult> {
  {
    const isValidLink = Auth.isSignInWithEmailLink(auth, url);
    const message = "unexpected authentication method";
    assert.isOk(isValidLink, message);
  }

  const credential = await Auth.signInWithEmailLink(auth, email, url);
  const info = Auth.getAdditionalUserInfo(credential);

  {
    const message = "missing authenticated user email";
    assert.isNotNull(credential.user.email, message);
  }

  return {
    uid: credential.user.uid,
    email: credential.user.email,
    isNewUser: info?.isNewUser ?? false,
  };
}

export async function signInGoogle(): Promise<SignInResult> {
  const credential = await Auth.signInWithPopup(auth, providers.google);
  const info = Auth.getAdditionalUserInfo(credential);

  {
    const message = "missing authenticated user email";
    assert.isNotNull(credential.user.email, message);
  }

  return {
    uid: credential.user.uid,
    email: credential.user.email,
    isNewUser: info?.isNewUser ?? false,
  };
}

export async function signOut(): Promise<void> {
  return Auth.signOut(auth);
}
