import { ANNUAL_RETURN_RATE_DEFAULT } from "#/config/constants";
import type { CountryT } from "#/types/country";
import {
  assertFiniteNumber,
  assertNonNegativeFinite,
  assertPositiveFinite,
} from "#/utils/assert";

export type CalculatorHeadCount = "single" | "couple";

export type CalculatorLifestyle = "low" | "medium" | "high";

export const CALCULATOR_LIFESTYLE_MULTIPLIERS: Readonly<
  Record<CalculatorLifestyle, number>
> = {
  low: 0.8,
  medium: 1,
  high: 1.2,
};

export const CALCULATOR_LIFESTYLE_LABELS: Readonly<
  Record<CalculatorLifestyle, string>
> = {
  low: "Modest",
  medium: "Comfortable",
  high: "Premium",
};

export type CalculatorAsset = {
  readonly id: string;
  readonly valueUsd: number;
  readonly annualGrowthRate: number;
};

export type CalculatorInputs = {
  readonly expenditureUsd: number;
  readonly monthlyContributionUsd: number;
  readonly assets: readonly CalculatorAsset[];
  readonly currentAge: number;
  readonly retirementAge: number;
  readonly retirementDuration: number;
  readonly sourceCountry: CountryT;
  readonly targetCountry: CountryT;
  readonly headCount: CalculatorHeadCount;
  readonly lifestyle: CalculatorLifestyle;
  readonly currentSavingsUsd: number;
};

export type AssetProjection = {
  readonly asset: CalculatorAsset;
  readonly projectedValueUsd: number;
  readonly netGainUsd: number;
};

export type FundingProjection = {
  readonly yearsToRetire: number;
  readonly startingAssetsUsd: number;
  readonly assetProjections: readonly AssetProjection[];
  readonly projectedAssetsTotalUsd: number;
  readonly totalContributionsPaidUsd: number;
  readonly projectedContributionsUsd: number;
  readonly projectedRetirementFundUsd: number;
  readonly coveragePercent: number;
  readonly isFullyFunded: boolean;
  readonly shortfallUsd: number;
  readonly surplusUsd: number;
  readonly additionalMonthlySavingsUsd: number;
  readonly totalMonthlySavingsTargetUsd: number;
};

export type YearlyWealthPoint = {
  readonly year: number;
  readonly age: number;
  readonly totalAssetsUsd: number;
  readonly totalContributionsUsd: number;
  readonly totalRetirementFundUsd: number;
};

export type SavingsProjection = {
  readonly yearsToRetire: number;
  readonly futureRetirementFundUsd: number;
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

export function getPersonalizedExpenditure({
  expenditureUsd,
  headCount,
  sourceCountry,
  targetCountry,
  lifestyle,
}: {
  readonly expenditureUsd: number;
  readonly headCount: CalculatorHeadCount;
  readonly sourceCountry: CountryT;
  readonly targetCountry: CountryT;
  readonly lifestyle?: CalculatorLifestyle | undefined;
}): number {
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

  const lifestyleFactor =
    lifestyle === undefined ? 1 : CALCULATOR_LIFESTYLE_MULTIPLIERS[lifestyle];
  const adjustedUsd =
    expenditureUsd * (targetBaseline / sourceBaseline) * lifestyleFactor;
  assertNonNegativeFinite(adjustedUsd, "adjustedUsd expenditure");
  return adjustedUsd;
}

export function calculateMonthlySpendAtRetirement(
  monthlySpendTodayUsd: number,
  annualInflationRate: number,
  yearsToRetire: number,
): number {
  assertNonNegativeFinite(monthlySpendTodayUsd, "monthlySpendTodayUsd");
  assertFiniteNumber(annualInflationRate, "annualInflationRate");
  assertNonNegativeFinite(yearsToRetire, "yearsToRetire");

  const inflatedUsd = compoundGrowth(
    monthlySpendTodayUsd,
    annualInflationRate,
    yearsToRetire,
  );
  assertNonNegativeFinite(inflatedUsd, "inflatedMonthlySpendUsd");
  return inflatedUsd;
}

export function calculateCountryRetirementCost(
  inputs: CalculatorInputs,
  targetCountry: CountryT,
  options?: { readonly shouldApplyLifestyle?: boolean | undefined },
): number {
  assertPositiveFinite(inputs.retirementDuration, "retirementDuration");
  assertFiniteNumber(targetCountry.inflationRate, "targetCountry inflationRate");

  const personalizedMonthlyUsd = getPersonalizedExpenditure({
    expenditureUsd: inputs.expenditureUsd,
    headCount: inputs.headCount,
    sourceCountry: inputs.sourceCountry,
    targetCountry,
    lifestyle:
      options?.shouldApplyLifestyle === true ? inputs.lifestyle : undefined,
  });
  const yearsUntilRetirement = Math.max(
    0,
    inputs.retirementAge - inputs.currentAge,
  );
  const inflatedMonthlyAtStartUsd = calculateMonthlySpendAtRetirement(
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

export function calculateAverageAssetGrowthRate(
  assets: readonly CalculatorAsset[],
): number | undefined {
  if (assets.length === 0) {
    return undefined;
  }

  let totalRate = 0;
  for (const asset of assets) {
    assertFiniteNumber(asset.annualGrowthRate, "asset annualGrowthRate");
    totalRate += asset.annualGrowthRate;
  }

  return totalRate / assets.length;
}

function projectAssetsAtRetirement(
  assets: readonly CalculatorAsset[],
  yearsToRetire: number,
): {
  readonly startingAssetsUsd: number;
  readonly assetProjections: readonly AssetProjection[];
  readonly projectedAssetsTotalUsd: number;
} {
  let startingAssetsUsd = 0;
  let projectedAssetsTotalUsd = 0;
  const assetProjections: AssetProjection[] = [];

  for (const asset of assets) {
    assertNonNegativeFinite(asset.valueUsd, "asset valueUsd");
    assertFiniteNumber(asset.annualGrowthRate, "asset annualGrowthRate");
    const rawProjected = compoundGrowth(
      asset.valueUsd,
      asset.annualGrowthRate,
      yearsToRetire,
    );
    const projectedValueUsd = Math.max(0, rawProjected);
    startingAssetsUsd += asset.valueUsd;
    projectedAssetsTotalUsd += projectedValueUsd;
    assetProjections.push({
      asset,
      projectedValueUsd,
      netGainUsd: projectedValueUsd - asset.valueUsd,
    });
  }

  return { startingAssetsUsd, assetProjections, projectedAssetsTotalUsd };
}

function projectMonthlyContributionsByMonths(
  monthlyContributionUsd: number,
  months: number,
  annualReturnRate: number,
): number {
  assertNonNegativeFinite(monthlyContributionUsd, "monthlyContributionUsd");
  assertNonNegativeFinite(months, "months");
  if (months === 0 || monthlyContributionUsd === 0) {
    return 0;
  }

  const monthlyRate = annualReturnRate / 12;
  const growthFactor =
    monthlyRate === 0
      ? months
      : ((1 + monthlyRate) ** months - 1) / monthlyRate;

  return monthlyContributionUsd * growthFactor;
}

function projectMonthlyContributions(
  monthlyContributionUsd: number,
  yearsToRetire: number,
  annualReturnRate: number,
): {
  readonly totalContributionsPaidUsd: number;
  readonly projectedContributionsUsd: number;
} {
  assertNonNegativeFinite(monthlyContributionUsd, "monthlyContributionUsd");
  const months = yearsToRetire * 12;
  if (months === 0 || monthlyContributionUsd === 0) {
    return { totalContributionsPaidUsd: 0, projectedContributionsUsd: 0 };
  }

  return {
    totalContributionsPaidUsd: monthlyContributionUsd * months,
    projectedContributionsUsd: projectMonthlyContributionsByMonths(
      monthlyContributionUsd,
      months,
      annualReturnRate,
    ),
  };
}

function computeYearlyContributionUsd({
  monthlyContributionUsd,
  yearOffset,
  yearsToRetire,
  monthsRemainingInCurrentYear,
  annualReturnRate,
}: {
  readonly monthlyContributionUsd: number;
  readonly yearOffset: number;
  readonly yearsToRetire: number;
  readonly monthsRemainingInCurrentYear: number;
  readonly annualReturnRate: number;
}): number {
  if (yearsToRetire === 0 || monthlyContributionUsd === 0) {
    return 0;
  }

  if (yearOffset === 0) {
    return monthlyContributionUsd * monthsRemainingInCurrentYear;
  }

  const totalMonths = yearsToRetire * 12;
  const elapsedMonths =
    yearOffset === yearsToRetire
      ? totalMonths
      : Math.min(totalMonths, monthsRemainingInCurrentYear + yearOffset * 12);

  return projectMonthlyContributionsByMonths(
    monthlyContributionUsd,
    elapsedMonths,
    annualReturnRate,
  );
}

export function buildYearlyWealthSeries(
  inputs: CalculatorInputs,
  options?: {
    readonly annualReturnRate?: number | undefined;
    readonly referenceDate?: Date | undefined;
  },
): readonly YearlyWealthPoint[] {
  const annualReturnRate =
    options?.annualReturnRate ?? ANNUAL_RETURN_RATE_DEFAULT;
  const referenceDate = options?.referenceDate ?? new Date();
  assertPositiveFinite(annualReturnRate, "annualReturnRate");

  const currentYear = referenceDate.getFullYear();
  const monthsRemainingInCurrentYear = 12 - referenceDate.getMonth();
  const yearsToRetire = Math.max(0, inputs.retirementAge - inputs.currentAge);
  const points: YearlyWealthPoint[] = [];

  for (let yearOffset = 0; yearOffset <= yearsToRetire; yearOffset += 1) {
    const { projectedAssetsTotalUsd } = projectAssetsAtRetirement(
      inputs.assets,
      yearOffset,
    );
    const totalContributionsUsd = computeYearlyContributionUsd({
      monthlyContributionUsd: inputs.monthlyContributionUsd,
      yearOffset,
      yearsToRetire,
      monthsRemainingInCurrentYear,
      annualReturnRate,
    });
    const totalRetirementFundUsd =
      projectedAssetsTotalUsd + totalContributionsUsd;
    assertNonNegativeFinite(
      totalRetirementFundUsd,
      "yearly totalRetirementFundUsd",
    );

    points.push({
      year: currentYear + yearOffset,
      age: inputs.currentAge + yearOffset,
      totalAssetsUsd: projectedAssetsTotalUsd,
      totalContributionsUsd,
      totalRetirementFundUsd,
    });
  }

  return points;
}

function computeAdditionalMonthlySavings(
  shortfallUsd: number,
  yearsToRetire: number,
  annualReturnRate: number,
): number {
  if (shortfallUsd <= 0) {
    return 0;
  }

  const months = yearsToRetire * 12;
  if (months === 0) {
    return shortfallUsd;
  }

  const monthlyRate = annualReturnRate / 12;
  return monthlyRate === 0
    ? shortfallUsd / months
    : (shortfallUsd * monthlyRate) / ((1 + monthlyRate) ** months - 1);
}

export function calculateFundingProjection(
  inputs: CalculatorInputs,
  totalCostUsd: number,
  annualReturnRate: number = ANNUAL_RETURN_RATE_DEFAULT,
): FundingProjection {
  assertNonNegativeFinite(totalCostUsd, "totalCostUsd");
  assertPositiveFinite(annualReturnRate, "annualReturnRate");

  const yearsToRetire = Math.max(0, inputs.retirementAge - inputs.currentAge);
  const { startingAssetsUsd, assetProjections, projectedAssetsTotalUsd } =
    projectAssetsAtRetirement(inputs.assets, yearsToRetire);
  const { totalContributionsPaidUsd, projectedContributionsUsd } =
    projectMonthlyContributions(
      inputs.monthlyContributionUsd,
      yearsToRetire,
      annualReturnRate,
    );

  const projectedRetirementFundUsd =
    projectedAssetsTotalUsd + projectedContributionsUsd;
  const fundingDeltaUsd = projectedRetirementFundUsd - totalCostUsd;
  const isFullyFunded = fundingDeltaUsd >= 0;
  const shortfallUsd = isFullyFunded ? 0 : Math.abs(fundingDeltaUsd);
  const surplusUsd = isFullyFunded ? fundingDeltaUsd : 0;
  const coveragePercent =
    totalCostUsd > 0 ? (projectedRetirementFundUsd / totalCostUsd) * 100 : 100;
  const additionalMonthlySavingsUsd = computeAdditionalMonthlySavings(
    shortfallUsd,
    yearsToRetire,
    annualReturnRate,
  );

  assertNonNegativeFinite(
    projectedRetirementFundUsd,
    "projectedRetirementFundUsd",
  );
  assertNonNegativeFinite(
    additionalMonthlySavingsUsd,
    "additionalMonthlySavingsUsd",
  );

  return {
    yearsToRetire,
    startingAssetsUsd,
    assetProjections,
    projectedAssetsTotalUsd,
    totalContributionsPaidUsd,
    projectedContributionsUsd,
    projectedRetirementFundUsd,
    coveragePercent,
    isFullyFunded,
    shortfallUsd,
    surplusUsd,
    additionalMonthlySavingsUsd,
    totalMonthlySavingsTargetUsd:
      inputs.monthlyContributionUsd + additionalMonthlySavingsUsd,
  };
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
  const futureRetirementFundUsd = compoundGrowth(
    currentSavingsUsd,
    annualReturnRate,
    yearsToRetire,
  );
  const deficitUsd = totalCostUsd - futureRetirementFundUsd;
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

  assertNonNegativeFinite(futureRetirementFundUsd, "futureRetirementFundUsd");
  assertNonNegativeFinite(monthlySavingsUsd, "monthlySavingsUsd");

  return {
    yearsToRetire,
    futureRetirementFundUsd,
    deficitUsd,
    isFullyFunded,
    surplusUsd: isFullyFunded ? Math.abs(deficitUsd) : 0,
    monthlySavingsUsd,
  };
}
