import type { CountryT } from "#/types/country";

export function calculate30yr(
  country: CountryT,
): Record<"single" | "couple", { base: number; inflated: number }> {
  const calc = (monthly: number, inflation: number) => {
    const yearly = monthly * 12;
    const base = yearly * 30;
    const inflated = yearly * (((1 + inflation) ** 30 - 1) / inflation);
    return { base, inflated };
  };

  const single = calc(country.expenditure.single, country.inflationRate);

  const couple = calc(country.expenditure.couple, country.inflationRate);

  return { single, couple };
}
