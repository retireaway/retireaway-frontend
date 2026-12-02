import * as Predicate from "effect/Predicate";
import * as Result from "effect/Result";
import { ValidationError } from "#/types/errors";

const EMAIL_PATTERN =
  /^[\w!#$%\u{26}'*+\-.\/=?^`\{\|\}~]+@[0-9a-z](?:[\-0-9a-z]{0,61}[0-9a-z])?(?:\.[0-9a-z](?:[\-0-9a-z]{0,61}[0-9a-z])?)*$/iv;

export function isValidEmail(candidate: unknown): candidate is string {
  if (!Predicate.isString(candidate)) {
    return false;
  }

  return EMAIL_PATTERN.test(candidate.trim());
}

export function validateEmail(
  rawEmail: string,
): Result.Result<string, ValidationError> {
  return Result.succeed(rawEmail.trim()).pipe(
    Result.filterOrFail(
      (trimmed) => trimmed.length > 0,
      () =>
        new ValidationError({
          field: "email",
          message: "Enter your email address.",
        }),
    ),
    Result.filterOrFail(
      (trimmed) => EMAIL_PATTERN.test(trimmed),
      () =>
        new ValidationError({
          field: "email",
          message: "Enter a valid email address.",
        }),
    ),
  );
}
