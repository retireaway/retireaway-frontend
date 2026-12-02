import * as Result from "effect/Result";
import {
  PLAN_NAME_LENGTH_MAX,
  TASK_DESCRIPTION_LENGTH_MAX,
  TASK_NAME_LENGTH_MAX,
} from "#/config/constants";
import { ValidationError } from "#/types/errors";

export function validatePlanName(
  rawName: string,
): Result.Result<string, ValidationError> {
  return Result.succeed(rawName.trim()).pipe(
    Result.filterOrFail(
      (trimmed) => trimmed.length > 0,
      () =>
        new ValidationError({
          field: "name",
          message: "Plan name is required.",
        }),
    ),
    Result.filterOrFail(
      (trimmed) => trimmed.length <= PLAN_NAME_LENGTH_MAX,
      () =>
        new ValidationError({
          field: "name",
          message: `Plan name must be ${String(PLAN_NAME_LENGTH_MAX)} characters or fewer.`,
        }),
    ),
  );
}

export function validateTaskFields(
  rawName: string,
  rawDescription: string,
): Result.Result<
  { readonly name: string; readonly description: string },
  ValidationError
> {
  const trimmedName = rawName.trim();

  if (trimmedName.length === 0) {
    return Result.fail(
      new ValidationError({
        field: "name",
        message: "Task name is required.",
      }),
    );
  }

  if (trimmedName.length > TASK_NAME_LENGTH_MAX) {
    return Result.fail(
      new ValidationError({
        field: "name",
        message: `Task name must be ${String(TASK_NAME_LENGTH_MAX)} characters or fewer.`,
      }),
    );
  }

  const trimmedDescription = rawDescription.trim();
  if (trimmedDescription.length > TASK_DESCRIPTION_LENGTH_MAX) {
    return Result.fail(
      new ValidationError({
        field: "description",
        message: `Description must be ${String(TASK_DESCRIPTION_LENGTH_MAX)} characters or fewer.`,
      }),
    );
  }

  return Result.succeed({
    name: trimmedName,
    description: trimmedDescription,
  });
}
