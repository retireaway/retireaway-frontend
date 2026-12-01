import * as Auth from "firebase/auth";
import { app } from "#/lib/api/_firebase/app";

async function authInit(): Promise<Auth.Auth> {
  const instance = Auth.getAuth(app);

  if (import.meta.env.DEV) {
    Auth.connectAuthEmulator(instance, "http://127.0.0.1:9099");
  }

  await instance.authStateReady();
  return instance;
}

export const auth = await authInit();

export const providers = {
  google: new Auth.GoogleAuthProvider().setCustomParameters({
    prompt: "select_account",
  }),
} as const;
