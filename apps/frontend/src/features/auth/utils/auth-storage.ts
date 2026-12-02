import * as Option from "effect/Option";
import * as Result from "effect/Result";
import { paths } from "#/config/paths";
import {
  readLocalStorage,
  removeLocalStorage,
  writeLocalStorage,
} from "#/lib/browser";
import { isValidEmail } from "#/utils/email";

const AUTH_EMAIL_STORAGE_KEY = "email";

export function readStoredAuthEmail(): string | undefined {
  return readLocalStorage(AUTH_EMAIL_STORAGE_KEY).pipe(
    Result.map((storedOption) => Option.filter(storedOption, isValidEmail)),
    Result.match({
      onFailure: () => undefined,
      onSuccess: Option.getOrUndefined,
    }),
  );
}

export function persistAuthEmail(email: string): void {
  writeLocalStorage(AUTH_EMAIL_STORAGE_KEY, email);
}

export function clearStoredAuthEmail(): void {
  removeLocalStorage(AUTH_EMAIL_STORAGE_KEY);
}

export function sanitizeResumePath(
  rawResume: string | null | undefined,
): string | undefined {
  if (
    rawResume === null ||
    rawResume === undefined ||
    rawResume.length === 0 ||
    rawResume === "undefined" ||
    !rawResume.startsWith("/")
  ) {
    return undefined;
  }

  return rawResume;
}

export function resolvePostSignInDestination(
  isNewUser: boolean,
  resumePath: string | undefined,
): string {
  if (isNewUser) {
    return paths.auth.onboard.getHref(resumePath);
  }

  return resumePath ?? paths.workspace.getHref();
}
