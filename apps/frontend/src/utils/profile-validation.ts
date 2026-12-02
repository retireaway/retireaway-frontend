import * as Result from "effect/Result";
import { AGE_YEARS_MAX, AGE_YEARS_MIN } from "#/config/constants";
import { ValidationError } from "#/types/errors";
import type { ProfileFormFields } from "#/types/profile";

export type RawProfileFormInput = {
  readonly name: string;
  readonly ageText: string;
  readonly countryId: string;
  readonly isMarried: boolean | undefined;
  readonly expenditureText: string;
  readonly savingsText: string;
};

function parseBoundedAge(
  ageText: string,
): Result.Result<number, ValidationError> {
  const parsed = Number(ageText);
  return Result.succeed(parsed).pipe(
    Result.filterOrFail(
      (value) =>
        Number.isFinite(value) &&
        value >= AGE_YEARS_MIN &&
        value <= AGE_YEARS_MAX,
      () =>
        new ValidationError({
          field: "age",
          message: `Enter a valid age between ${String(AGE_YEARS_MIN)} and ${String(AGE_YEARS_MAX)}.`,
        }),
    ),
  );
}

function parseNonNegativeAmount(
  rawText: string,
  field: string,
  label: string,
): Result.Result<number, ValidationError> {
  const trimmed = rawText.trim();
  if (trimmed.length === 0) {
    return Result.fail(
      new ValidationError({ field, message: `Enter a valid ${label}.` }),
    );
  }

  const parsed = Number(trimmed);
  return Result.succeed(parsed).pipe(
    Result.filterOrFail(
      (value) => Number.isFinite(value) && value >= 0,
      () => new ValidationError({ field, message: `Enter a valid ${label}.` }),
    ),
  );
}

export function validateProfileFormInput(
  input: RawProfileFormInput,
): Result.Result<ProfileFormFields, ValidationError> {
  const trimmedName = input.name.trim();
  if (trimmedName.length === 0) {
    return Result.fail(
      new ValidationError({
        field: "name",
        message: "Enter your full name to continue.",
      }),
    );
  }

  if (input.countryId.trim().length === 0) {
    return Result.fail(
      new ValidationError({
        field: "country",
        message: "Select your current country of residence.",
      }),
    );
  }

  if (input.isMarried === undefined) {
    return Result.fail(
      new ValidationError({
        field: "married",
        message: "Select whether you are single or married.",
      }),
    );
  }

  const isMarriedConfirmed = input.isMarried;

  return Result.all({
    age: parseBoundedAge(input.ageText),
    expenditure: parseNonNegativeAmount(
      input.expenditureText,
      "expenditure",
      "monthly expenditure",
    ),
    savings: parseNonNegativeAmount(
      input.savingsText,
      "savings",
      "savings amount",
    ),
  }).pipe(
    Result.map(({ age, expenditure, savings }) => ({
      name: trimmedName,
      age,
      country: input.countryId,
      married: isMarriedConfirmed,
      expenditure,
      savings,
    })),
  );
}
