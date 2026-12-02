import { ANNUAL_RETURN_RATE_DEFAULT } from "#/config/constants";
import type { CountryT } from "#/types/country";
import {
  assertFiniteNumber,
  assertNonNegativeFinite,
  assertPositiveFinite,
} from "#/utils/assert";

export type CalculatorHeadCount = "single" | "couple";

export type CalculatorInputs = {
  readonly expenditureUsd: number;
  readonly currentAge: number;
  readonly retirementAge: number;
  readonly retirementDuration: number;
  readonly sourceCountry: CountryT;
  readonly targetCountry: CountryT;
  readonly headCount: CalculatorHeadCount;
  readonly currentSavingsUsd: number;
};

export type SavingsProjection = {
  readonly yearsToRetire: number;
  readonly futureNestEggUsd: number;
  readonly deficitUsd: number;
  readonly isFullyFunded: boolean;
  readonly surplusUsd: number;
  readonly monthlySavingsUsd: number;
};

function compoundGrowth(
  principal: number,
  annualRate: number,
  years: number,
): number {
  return principal * (1 + annualRate) ** years;
}

function futureValueOrdinaryAnnuity(
  annualPayment: number,
  annualRate: number,
  years: number,
): number {
  if (annualRate === 0) {
    return annualPayment * years;
  }

  return annualPayment * (((1 + annualRate) ** years - 1) / annualRate);
}

export function getPersonalizedExpenditure(
  expenditureUsd: number,
  headCount: CalculatorHeadCount,
  sourceCountry: CountryT,
  targetCountry: CountryT,
): number {
  assertNonNegativeFinite(expenditureUsd, "expenditureUsd");

  const sourceBaseline =
    headCount === "single"
      ? sourceCountry.expenditure.single
      : sourceCountry.expenditure.couple;
  const targetBaseline =
    headCount === "single"
      ? targetCountry.expenditure.single
      : targetCountry.expenditure.couple;

  assertPositiveFinite(sourceBaseline, "sourceCountry baseline expenditure");
  assertPositiveFinite(targetBaseline, "targetCountry baseline expenditure");

  const adjustedUsd = expenditureUsd * (targetBaseline / sourceBaseline);
  assertNonNegativeFinite(adjustedUsd, "adjustedUsd expenditure");
  return adjustedUsd;
}

export function calculateCountryRetirementCost(
  inputs: CalculatorInputs,
  targetCountry: CountryT,
): number {
  assertPositiveFinite(inputs.retirementDuration, "retirementDuration");
  assertFiniteNumber(targetCountry.inflationRate, "targetCountry inflationRate");

  const personalizedMonthlyUsd = getPersonalizedExpenditure(
    inputs.expenditureUsd,
    inputs.headCount,
    inputs.sourceCountry,
    targetCountry,
  );
  const yearsUntilRetirement = Math.max(
    0,
    inputs.retirementAge - inputs.currentAge,
  );
  const inflatedMonthlyAtStartUsd = compoundGrowth(
    personalizedMonthlyUsd,
    targetCountry.inflationRate,
    yearsUntilRetirement,
  );
  const totalRetirementCostUsd = futureValueOrdinaryAnnuity(
    inflatedMonthlyAtStartUsd * 12,
    targetCountry.inflationRate,
    inputs.retirementDuration,
  );

  assertNonNegativeFinite(totalRetirementCostUsd, "totalRetirementCostUsd");
  return totalRetirementCostUsd;
}

export function calculateSavingsProjection({
  totalCostUsd,
  currentAge,
  retirementAge,
  currentSavingsUsd,
  annualReturnRate = ANNUAL_RETURN_RATE_DEFAULT,
}: {
  readonly totalCostUsd: number;
  readonly currentAge: number;
  readonly retirementAge: number;
  readonly currentSavingsUsd: number;
  readonly annualReturnRate?: number | undefined;
}): SavingsProjection {
  assertNonNegativeFinite(totalCostUsd, "totalCostUsd");
  assertNonNegativeFinite(currentSavingsUsd, "currentSavingsUsd");
  assertPositiveFinite(annualReturnRate, "annualReturnRate");

  const yearsToRetire = Math.max(0, retirementAge - currentAge);
  const futureNestEggUsd = compoundGrowth(
    currentSavingsUsd,
    annualReturnRate,
    yearsToRetire,
  );
  const deficitUsd = totalCostUsd - futureNestEggUsd;
  const isFullyFunded = deficitUsd <= 0;

  let monthlySavingsUsd = 0;
  if (!isFullyFunded) {
    monthlySavingsUsd =
      yearsToRetire > 0
        ? (deficitUsd * annualReturnRate) /
          ((1 + annualReturnRate) ** yearsToRetire - 1) /
          12
        : deficitUsd;
  }

  assertNonNegativeFinite(futureNestEggUsd, "futureNestEggUsd");
  assertNonNegativeFinite(monthlySavingsUsd, "monthlySavingsUsd");

  return {
    yearsToRetire,
    futureNestEggUsd,
    deficitUsd,
    isFullyFunded,
    surplusUsd: isFullyFunded ? Math.abs(deficitUsd) : 0,
    monthlySavingsUsd,
  };
}
