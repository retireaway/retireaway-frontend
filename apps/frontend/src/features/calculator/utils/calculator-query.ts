import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import type {
  CalculatorAsset,
  CalculatorHeadCount,
  CalculatorInputs,
  CalculatorLifestyle,
} from "./calculator-math";
import {
  AGE_YEARS_MIN,
  ANNUAL_RETURN_RATE_DEFAULT,
  ASSET_GROWTH_RATE_PERCENT_MAX,
  ASSET_GROWTH_RATE_PERCENT_MIN,
  CALCULATOR_ASSETS_COUNT_MAX,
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

export type CalculatorEncodedAsset = {
  readonly value: string;
  readonly growthRatePercent: string;
};

export type CalculatorEncodedPayload = {
  readonly targetCountry?: string | undefined;
  readonly sourceCountry?: string | undefined;
  readonly currentAge?: string | undefined;
  readonly retirementAge?: string | undefined;
  readonly headCount?: string | undefined;
  readonly lifestyle?: string | undefined;
  readonly expenditure?: string | undefined;
  readonly monthlyContribution?: string | undefined;
  readonly currentSavings?: string | undefined;
  readonly assets?: readonly CalculatorEncodedAsset[] | undefined;
  readonly retirementDuration?: string | undefined;
};

export type CalculatorAssetDraft = {
  readonly id: string;
  readonly value: string;
  readonly annualGrowthRatePercent: string;
};

export type CalculatorFormDraft = {
  readonly sourceCountryId: string;
  readonly currentAge: string;
  readonly retirementAge: string;
  readonly retirementDuration: string;
  readonly headCount: CalculatorHeadCount;
  readonly lifestyle: CalculatorLifestyle;
  readonly expenditure: string;
  readonly monthlyContribution: string;
  readonly assets: readonly CalculatorAssetDraft[];
};

let cachedDraftDecoder:
  | ((input: unknown) => Option.Option<CalculatorEncodedPayload>)
  | undefined;

let cachedPayloadResultDecoder:
  | ((input: unknown) => Result.Result<CalculatorEncodedPayload, unknown>)
  | undefined;

function buildPayloadSchema() {
  const assetSchema = Schema.Struct({
    value: Schema.String,
    growthRatePercent: Schema.String,
  });

  return Schema.Struct({
    targetCountry: Schema.optional(Schema.String),
    sourceCountry: Schema.optional(Schema.String),
    currentAge: Schema.optional(Schema.String),
    retirementAge: Schema.optional(Schema.String),
    headCount: Schema.optional(Schema.String),
    lifestyle: Schema.optional(Schema.String),
    expenditure: Schema.optional(Schema.String),
    monthlyContribution: Schema.optional(Schema.String),
    currentSavings: Schema.optional(Schema.String),
    assets: Schema.optional(Schema.Array(assetSchema)),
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

let cachedLifestyleSet: ReadonlySet<string> | undefined;

export function isCalculatorLifestyle(
  value: string | undefined,
): value is CalculatorLifestyle {
  cachedLifestyleSet ??= new Set(["low", "medium", "high"]);
  return value !== undefined && cachedLifestyleSet.has(value);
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
    lifestyle: inputs.lifestyle,
    expenditure: String(Math.round(inputs.expenditureUsd)),
    monthlyContribution: String(Math.round(inputs.monthlyContributionUsd)),
    currentSavings: String(Math.round(inputs.currentSavingsUsd)),
    assets: inputs.assets.map((asset) => ({
      value: String(Math.round(asset.valueUsd)),
      growthRatePercent: String(Number((asset.annualGrowthRate * 100).toFixed(2))),
    })),
    retirementDuration: String(inputs.retirementDuration),
  });
}

function decodeEncodedAssets(
  encodedAssets: readonly CalculatorEncodedAsset[] | undefined,
  fallbackSavingsUsd: number,
): readonly CalculatorAsset[] {
  if (encodedAssets === undefined) {
    return fallbackSavingsUsd > 0
      ? [
          {
            id: "asset-0",
            valueUsd: fallbackSavingsUsd,
            annualGrowthRate: ANNUAL_RETURN_RATE_DEFAULT,
          },
        ]
      : [];
  }

  return encodedAssets
    .slice(0, CALCULATOR_ASSETS_COUNT_MAX)
    .map((item, index): CalculatorAsset => {
      const valueUsd = Number(item.value);
      const ratePercent = Number(item.growthRatePercent);
      return {
        id: `asset-${String(index)}`,
        valueUsd: Number.isFinite(valueUsd) && valueUsd >= 0 ? valueUsd : 0,
        annualGrowthRate: Number.isFinite(ratePercent)
          ? ratePercent / 100
          : ANNUAL_RETURN_RATE_DEFAULT,
      };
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
  const rawContribution = Number(payload.monthlyContribution ?? 0);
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
  const safeSavingsUsd =
    Number.isFinite(rawSavings) && rawSavings >= 0 ? rawSavings : 0;
  const assets = decodeEncodedAssets(payload.assets, safeSavingsUsd);
  const totalAssetsUsd = assets.reduce((sum, item) => sum + item.valueUsd, 0);

  return Result.succeed({
    expenditureUsd,
    monthlyContributionUsd:
      Number.isFinite(rawContribution) && rawContribution >= 0
        ? rawContribution
        : 0,
    assets,
    currentAge,
    retirementAge,
    retirementDuration,
    sourceCountry,
    targetCountry,
    headCount: payload.headCount === "single" ? "single" : "couple",
    lifestyle: isCalculatorLifestyle(payload.lifestyle)
      ? payload.lifestyle
      : "medium",
    currentSavingsUsd: payload.assets === undefined ? safeSavingsUsd : totalAssetsUsd,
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

function validateAssetsResult(
  assets: readonly CalculatorAssetDraft[],
  currency: CurrencyT,
): Result.Result<readonly CalculatorAsset[], ValidationError> {
  if (assets.length > CALCULATOR_ASSETS_COUNT_MAX) {
    return Result.fail(
      new ValidationError({
        field: "assets",
        message: `You can add up to ${String(CALCULATOR_ASSETS_COUNT_MAX)} assets.`,
      }),
    );
  }

  const validated: CalculatorAsset[] = [];
  for (const [index, asset] of assets.entries()) {
    const parsedValue = Number(asset.value);
    if (!Number.isFinite(parsedValue) || parsedValue < 0) {
      return Result.fail(
        new ValidationError({
          field: `assets.${String(index)}.value`,
          message: `Enter a valid non-negative value for Asset ${String(index + 1)}.`,
        }),
      );
    }

    const parsedGrowthPercent = Number(asset.annualGrowthRatePercent);
    if (
      !Number.isFinite(parsedGrowthPercent) ||
      parsedGrowthPercent < ASSET_GROWTH_RATE_PERCENT_MIN ||
      parsedGrowthPercent > ASSET_GROWTH_RATE_PERCENT_MAX
    ) {
      return Result.fail(
        new ValidationError({
          field: `assets.${String(index)}.annualGrowthRatePercent`,
          message: `Enter an annual growth rate between ${String(ASSET_GROWTH_RATE_PERCENT_MIN)}% and ${String(ASSET_GROWTH_RATE_PERCENT_MAX)}% for Asset ${String(index + 1)}.`,
        }),
      );
    }

    validated.push({
      id: asset.id,
      valueUsd: Math.round(toUsd(parsedValue, currency)),
      annualGrowthRate: parsedGrowthPercent / 100,
    });
  }

  return Result.succeed(validated);
}

function validateCashFlowResult(
  draft: CalculatorFormDraft,
  currency: CurrencyT,
): Result.Result<
  {
    readonly expenditureUsd: number;
    readonly monthlyContributionUsd: number;
  },
  ValidationError
> {
  const parsedExpenditure = Number(draft.expenditure);
  if (!Number.isFinite(parsedExpenditure) || parsedExpenditure <= 0) {
    return Result.fail(
      new ValidationError({
        field: "expenditure",
        message: "Enter a monthly expenditure amount greater than zero.",
      }),
    );
  }

  const parsedContribution = Number(draft.monthlyContribution);
  if (!Number.isFinite(parsedContribution) || parsedContribution < 0) {
    return Result.fail(
      new ValidationError({
        field: "monthlyContribution",
        message: "Enter a valid monthly savings contribution (zero or more).",
      }),
    );
  }

  return Result.succeed({
    expenditureUsd: Math.round(toUsd(parsedExpenditure, currency)),
    monthlyContributionUsd: Math.round(toUsd(parsedContribution, currency)),
  });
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

  return validateCashFlowResult(draft, currency).pipe(
    Result.flatMap((cashFlow) =>
      validateAssetsResult(draft.assets, currency).pipe(
        Result.flatMap((assets) =>
          validateTimelineBoundsResult(draft).pipe(
            Result.map((timeline): CalculatorInputs => ({
              sourceCountry,
              targetCountry,
              currentAge: timeline.currentAge,
              retirementAge: timeline.retirementAge,
              retirementDuration: timeline.retirementDuration,
              headCount: draft.headCount,
              lifestyle: draft.lifestyle,
              expenditureUsd: cashFlow.expenditureUsd,
              monthlyContributionUsd: cashFlow.monthlyContributionUsd,
              assets,
              currentSavingsUsd: assets.reduce(
                (sum, item) => sum + item.valueUsd,
                0,
              ),
            })),
          ),
        ),
      ),
    ),
  );
}
