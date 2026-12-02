import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import type {
  CalculatorHeadCount,
  CalculatorInputs,
} from "./calculator-math";
import {
  AGE_YEARS_MIN,
  RETIREMENT_AGE_YEARS_MAX,
  RETIREMENT_DURATION_YEARS_MAX,
  RETIREMENT_DURATION_YEARS_MIN,
} from "#/config/constants";
import { findCountryById } from "#/data/catalog";
import { decodeBase64Json, encodeBase64Json } from "#/lib/browser";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import { CodecError, ValidationError } from "#/types/errors";
import { toUsd } from "#/utils/currency";

const CURRENT_AGE_YEARS_MAX = 100;

export type CalculatorEncodedPayload = {
  readonly targetCountry?: string | undefined;
  readonly sourceCountry?: string | undefined;
  readonly currentAge?: string | undefined;
  readonly retirementAge?: string | undefined;
  readonly headCount?: string | undefined;
  readonly expenditure?: string | undefined;
  readonly currentSavings?: string | undefined;
  readonly retirementDuration?: string | undefined;
};

export type CalculatorFormDraft = {
  readonly sourceCountryId: string;
  readonly currentAge: string;
  readonly retirementAge: string;
  readonly retirementDuration: string;
  readonly headCount: CalculatorHeadCount;
  readonly expenditure: string;
  readonly currentSavings: string;
};

let cachedDraftDecoder:
  | ((input: unknown) => Option.Option<CalculatorEncodedPayload>)
  | undefined;

let cachedPayloadResultDecoder:
  | ((input: unknown) => Result.Result<CalculatorEncodedPayload, unknown>)
  | undefined;

function buildPayloadSchema() {
  return Schema.Struct({
    targetCountry: Schema.optional(Schema.String),
    sourceCountry: Schema.optional(Schema.String),
    currentAge: Schema.optional(Schema.String),
    retirementAge: Schema.optional(Schema.String),
    headCount: Schema.optional(Schema.String),
    expenditure: Schema.optional(Schema.String),
    currentSavings: Schema.optional(Schema.String),
    retirementDuration: Schema.optional(Schema.String),
  });
}

function getDraftDecoder(): (
  input: unknown,
) => Option.Option<CalculatorEncodedPayload> {
  cachedDraftDecoder ??= Schema.decodeUnknownOption(buildPayloadSchema());
  return cachedDraftDecoder;
}

function getPayloadResultDecoder(): (
  input: unknown,
) => Result.Result<CalculatorEncodedPayload, unknown> {
  cachedPayloadResultDecoder ??= Schema.decodeUnknownResult(
    buildPayloadSchema(),
  );
  return cachedPayloadResultDecoder;
}

export function decodeCalculatorDraftOption(
  rawQuery: string | null,
): Option.Option<CalculatorEncodedPayload> {
  return Option.fromNullishOr(rawQuery).pipe(
    Option.filter((query) => query.length > 0),
    Option.flatMap((query) => Result.getSuccess(decodeBase64Json(query))),
    Option.flatMap((decoded) => getDraftDecoder()(decoded)),
  );
}

export function encodeCalculatorInputsResult(
  inputs: CalculatorInputs,
): Result.Result<string, CodecError> {
  return encodeBase64Json({
    targetCountry: inputs.targetCountry.id,
    sourceCountry: inputs.sourceCountry.id,
    currentAge: String(inputs.currentAge),
    retirementAge: String(inputs.retirementAge),
    headCount: inputs.headCount,
    expenditure: String(Math.round(inputs.expenditureUsd)),
    currentSavings: String(Math.round(inputs.currentSavingsUsd)),
    retirementDuration: String(inputs.retirementDuration),
  });
}

function parseDecodedPayloadToInputs(
  payload: CalculatorEncodedPayload,
  fallbackTarget: CountryT,
): Result.Result<CalculatorInputs, CodecError> {
  const sourceCountry =
    payload.sourceCountry === undefined
      ? undefined
      : Option.getOrUndefined(findCountryById(payload.sourceCountry));
  if (sourceCountry === undefined) {
    return Result.fail(
      new CodecError({
        target: "CalculatorSourceCountry",
        message: "Unknown source country in calculator query.",
      }),
    );
  }

  const expenditureUsd = Number(payload.expenditure);
  const currentAge = Number(payload.currentAge);
  const retirementAge = Number(payload.retirementAge);
  const retirementDuration = Number(payload.retirementDuration);
  const rawSavings = Number(payload.currentSavings ?? 0);

  const areNumbersValid =
    Number.isFinite(expenditureUsd) &&
    expenditureUsd > 0 &&
    Number.isFinite(currentAge) &&
    Number.isFinite(retirementAge) &&
    Number.isFinite(retirementDuration) &&
    retirementDuration > 0;

  if (!areNumbersValid) {
    return Result.fail(
      new CodecError({
        target: "CalculatorNumbers",
        message: "Invalid numeric fields in calculator query.",
      }),
    );
  }

  const targetCountry =
    payload.targetCountry === undefined
      ? fallbackTarget
      : Option.getOrElse(
          findCountryById(payload.targetCountry),
          () => fallbackTarget,
        );

  return Result.succeed({
    expenditureUsd,
    currentAge,
    retirementAge,
    retirementDuration,
    sourceCountry,
    targetCountry,
    headCount: payload.headCount === "single" ? "single" : "couple",
    currentSavingsUsd:
      Number.isFinite(rawSavings) && rawSavings >= 0 ? rawSavings : 0,
  });
}

export function decodeCalculatorResultsResult(
  rawQuery: string | null,
  fallbackTarget: CountryT,
): Result.Result<CalculatorInputs, CodecError> {
  if (rawQuery === null || rawQuery.length === 0) {
    return Result.fail(
      new CodecError({
        target: "CalculatorQueryEmpty",
        message: "Missing calculator query string.",
      }),
    );
  }

  return decodeBase64Json(rawQuery).pipe(
    Result.flatMap((raw) =>
      getPayloadResultDecoder()(raw).pipe(
        Result.mapError(
          (cause) =>
            new CodecError({
              target: "CalculatorSchema",
              message: "Malformed calculator query parameters.",
              cause,
            }),
        ),
      ),
    ),
    Result.flatMap((payload) =>
      parseDecodedPayloadToInputs(payload, fallbackTarget),
    ),
  );
}

function validateTimelineBoundsResult(
  draft: CalculatorFormDraft,
): Result.Result<
  {
    readonly currentAge: number;
    readonly retirementAge: number;
    readonly retirementDuration: number;
  },
  ValidationError
> {
  const currentAge = Number(draft.currentAge);
  if (
    !Number.isFinite(currentAge) ||
    currentAge < AGE_YEARS_MIN ||
    currentAge > CURRENT_AGE_YEARS_MAX
  ) {
    return Result.fail(
      new ValidationError({
        field: "currentAge",
        message: `Enter a current age between ${String(AGE_YEARS_MIN)} and ${String(CURRENT_AGE_YEARS_MAX)}.`,
      }),
    );
  }

  const retirementAge = Number(draft.retirementAge);
  if (
    !Number.isFinite(retirementAge) ||
    retirementAge < currentAge ||
    retirementAge > RETIREMENT_AGE_YEARS_MAX
  ) {
    return Result.fail(
      new ValidationError({
        field: "retirementAge",
        message:
          "Target retirement age must be greater than or equal to your current age.",
      }),
    );
  }

  const retirementDuration = Number(draft.retirementDuration);
  if (
    !Number.isFinite(retirementDuration) ||
    retirementDuration < RETIREMENT_DURATION_YEARS_MIN ||
    retirementDuration > RETIREMENT_DURATION_YEARS_MAX
  ) {
    return Result.fail(
      new ValidationError({
        field: "retirementDuration",
        message: `Enter a retirement duration between ${String(RETIREMENT_DURATION_YEARS_MIN)} and ${String(RETIREMENT_DURATION_YEARS_MAX)} years.`,
      }),
    );
  }

  return Result.succeed({ currentAge, retirementAge, retirementDuration });
}

export function validateCalculatorFormResult(
  draft: CalculatorFormDraft,
  currency: CurrencyT,
  targetCountry: CountryT,
): Result.Result<CalculatorInputs, ValidationError> {
  const sourceCountry = Option.getOrUndefined(
    findCountryById(draft.sourceCountryId),
  );
  if (sourceCountry === undefined) {
    return Result.fail(
      new ValidationError({
        field: "sourceCountry",
        message: "Select your current country of residence.",
      }),
    );
  }

  const parsedExpenditure = Number(draft.expenditure);
  if (!Number.isFinite(parsedExpenditure) || parsedExpenditure <= 0) {
    return Result.fail(
      new ValidationError({
        field: "expenditure",
        message: "Enter a monthly spending amount greater than zero.",
      }),
    );
  }

  const parsedSavings = Number(draft.currentSavings);
  if (!Number.isFinite(parsedSavings) || parsedSavings < 0) {
    return Result.fail(
      new ValidationError({
        field: "currentSavings",
        message: "Enter a valid current savings amount.",
      }),
    );
  }

  return validateTimelineBoundsResult(draft).pipe(
    Result.map((timeline) => ({
      sourceCountry,
      targetCountry,
      currentAge: timeline.currentAge,
      retirementAge: timeline.retirementAge,
      retirementDuration: timeline.retirementDuration,
      headCount: draft.headCount,
      expenditureUsd: Math.round(toUsd(parsedExpenditure, currency)),
      currentSavingsUsd: Math.round(toUsd(parsedSavings, currency)),
    })),
  );
}
