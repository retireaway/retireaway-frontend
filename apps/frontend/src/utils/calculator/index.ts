import type { CountryT } from "#/types/country";

type UserResponseT = {
  expenditure: number;
  currentAge: number;
  retirementAge: number;
  retirementDuration: number;
  sourceCountry: CountryT;
  targetCountry: CountryT;
  headCount: "single" | "couple";
  currentSavings: number;
};

export function getPersonalizedExpenditure(
  expenditure: number,
  count: "single" | "couple",
  source: CountryT,
  target: CountryT,
): number {
  const sourceExpenditure =
    count === "single" ? source.expenditure.single : source.expenditure.couple;

  const targetExpenditure =
    count === "single" ? target.expenditure.single : target.expenditure.couple;

  const ratio = targetExpenditure / sourceExpenditure;

  return expenditure * ratio;
}

// Compound interest
function ci(a: number, r: number, t: number): number {
  return a * (1 + r) ** t;
}

// Future value of an ordinary annuity
function fva(a: number, r: number, t: number): number {
  if (r === 0) {
    return a * t;
  }

  return a * (((1 + r) ** t - 1) / r);
}

export function calculateCountryRetirementCost(
  responses: UserResponseT,
  target: CountryT,
): number {
  const personalizedExpenditure = getPersonalizedExpenditure(
    responses.expenditure,
    responses.headCount,
    responses.sourceCountry,
    target,
  );

  const yearsUntilRetirement = Math.max(
    0,
    responses.retirementAge - responses.currentAge,
  );

  const inflatedExpenditure = ci(
    personalizedExpenditure,
    target.inflationRate,
    yearsUntilRetirement,
  );

  return fva(
    inflatedExpenditure * 12,
    target.inflationRate,
    responses.retirementDuration,
  );
}
