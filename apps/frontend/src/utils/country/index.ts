import Fuse from "fuse.js";
import type { CountryT } from "#/types/country";
import { preferentialSort } from "#/utils";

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

export type Range = Readonly<{ min: number; max: number }>;

export const predicates = {
  budget(
    d: CountryT,
    value: { type: string | undefined; amount: string | undefined },
  ): boolean {
    if (value.type === undefined || value.amount === undefined) return true;

    const amount = Number(value.amount);

    if (value.type === "Single") {
      return d.expenditure.single < amount;
    }

    if (value.type === "Couple") {
      return d.expenditure.couple < amount;
    }

    throw new Error("invalid budget filter type");
  },
  single(d: CountryT, value: Range | undefined): boolean {
    if (value === undefined) return true;

    return (
      value.min <= d.expenditure.single && d.expenditure.single < value.max
    );
  },
  couple(d: CountryT, value: Range | undefined): boolean {
    if (value === undefined) return true;

    return (
      value.min <= d.expenditure.couple && d.expenditure.couple < value.max
    );
  },
  affordability(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.ratings.affordability.label;
  },
  climate(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.climate;
  },
  english(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.englishUsage;
  },
  healthcare(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.ratings.healthcareQuality.label;
  },
  infrastructure(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.ratings.infrastructure.label;
  },
  region(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.region;
  },
  safety(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.ratings.personalSafety.label;
  },
  tags(d: CountryT, value: readonly string[]): boolean {
    if (value.length === 0) return true;
    return value.every((tag) => d.tags.includes(tag));
  },
  tax(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.ratings.taxEnvironment.label;
  },
  visa(d: CountryT, value: string | undefined): boolean {
    if (value === undefined) return true;
    return value === d.ratings.visaEase.label;
  },
};

export function getTags(countries: readonly CountryT[]): readonly string[] {
  const tags = countries.flatMap((d) => d.tags);
  return [...new Set(tags)];
}

export function getRegions(countries: readonly CountryT[]): readonly string[] {
  const regions = countries.map((d) => d.region);
  const unique = [...new Set(regions)];
  const sorted = preferentialSort(
    unique,
    ["Asia", "Europe", "Americas", "Oceania", "Middle East & North Africa"],
    (a, b) => a === b,
  );
  return sorted;
}

export function getClimates(countries: readonly CountryT[]): readonly string[] {
  const climates = countries.map((d) => d.climate);
  return [...new Set(climates)];
}

export function getVisaRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.visaEase.label);
  const unique = [...new Set(items)];
  return unique;
}

export function getTaxRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.taxEnvironment.label);
  const unique = [...new Set(items)];
  return unique;
}

export function getEnglishUsageRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.englishUsage);
  const unique = [...new Set(items)];
  return unique;
}

export function getWeatherComfortRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.weatherComfort);
  const unique = [...new Set(items)];
  return unique;
}

export function getHealthcareRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.healthcareQuality.label);
  const unique = [...new Set(items)];
  return unique;
}

export function getSafetyRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.personalSafety.label);
  const unique = [...new Set(items)];
  return unique;
}

export function getAffordabilityRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.affordability.label);
  const unique = [...new Set(items)];
  return unique;
}

export function getInfrastructureRatings(countries: readonly CountryT[]) {
  const items = countries.map((d) => d.ratings.infrastructure.label);
  const unique = [...new Set(items)];
  return unique;
}

export function searchCountries(
  countries: readonly CountryT[],
  searchTerm: string,
): readonly CountryT[] {
  if (searchTerm === "") {
    return countries;
  }

  const fuse = new Fuse(countries, {
    keys: ["name"],
    threshold: 0.2,
    ignoreLocation: true,
  });

  return fuse.search(searchTerm).map((result) => result.item);
}
