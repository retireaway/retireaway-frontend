import Fuse from "fuse.js";
import { RETIREMENT_DURATION_YEARS_DEFAULT } from "#/config/constants";
import type { CountryT } from "#/types/country";
import { assertFiniteNumber, assertNonNegativeFinite } from "#/utils/assert";

export type NumericRange = Readonly<{ min: number; max: number }>;

const REGION_DISPLAY_ORDER = [
  "Asia",
  "Europe",
  "Americas",
  "Oceania",
  "Middle East & North Africa",
] as const;

export function preferentialSort<T, U>(
  items: readonly T[],
  ordering: readonly U[],
  areEqual: (item: T, orderingItem: U) => boolean,
): readonly T[] {
  return [...items].toSorted((first, second) => {
    const indexFirst = ordering.findIndex((entry) => areEqual(first, entry));
    const indexSecond = ordering.findIndex((entry) => areEqual(second, entry));
    const areBothAbsent = Math.max(indexFirst, indexSecond) < 0;
    const areBothPresent = Math.min(indexFirst, indexSecond) > -1;
    return areBothPresent || areBothAbsent
      ? indexFirst - indexSecond
      : indexSecond - indexFirst;
  });
}

function project30YearCost(
  monthlyUsd: number,
  annualInflationRate: number,
): { readonly base: number; readonly inflated: number } {
  assertNonNegativeFinite(monthlyUsd, "monthlyUsd");
  assertFiniteNumber(annualInflationRate, "annualInflationRate");

  const yearlyUsd = monthlyUsd * 12;
  const base = yearlyUsd * RETIREMENT_DURATION_YEARS_DEFAULT;
  const inflated =
    annualInflationRate === 0
      ? base
      : yearlyUsd *
        (((1 + annualInflationRate) ** RETIREMENT_DURATION_YEARS_DEFAULT - 1) /
          annualInflationRate);

  return { base, inflated };
}

export function calculate30yr(
  country: CountryT,
): Record<"single" | "couple", { readonly base: number; readonly inflated: number }> {
  return {
    single: project30YearCost(
      country.expenditure.single,
      country.inflationRate,
    ),
    couple: project30YearCost(
      country.expenditure.couple,
      country.inflationRate,
    ),
  };
}

export const countryPredicates = {
  budget(
    country: CountryT,
    filter: {
      readonly type: string | undefined;
      readonly amount: string | undefined;
    },
  ): boolean {
    if (filter.type === undefined || filter.amount === undefined) {
      return true;
    }

    const ceilingUsd = Number(filter.amount);
    if (!Number.isFinite(ceilingUsd)) {
      return true;
    }

    if (filter.type === "Couple") {
      return country.expenditure.couple <= ceilingUsd;
    }

    return country.expenditure.single <= ceilingUsd;
  },
  single(country: CountryT, range: NumericRange | undefined): boolean {
    if (range === undefined) {
      return true;
    }

    return (
      range.min <= country.expenditure.single &&
      country.expenditure.single < range.max
    );
  },
  couple(country: CountryT, range: NumericRange | undefined): boolean {
    if (range === undefined) {
      return true;
    }

    return (
      range.min <= country.expenditure.couple &&
      country.expenditure.couple < range.max
    );
  },
  affordability(country: CountryT, value: string | undefined): boolean {
    return value === undefined || value === country.ratings.affordability.label;
  },
  climate(country: CountryT, value: string | undefined): boolean {
    return value === undefined || value === country.climate;
  },
  english(country: CountryT, value: string | undefined): boolean {
    return value === undefined || value === country.englishUsage;
  },
  healthcare(country: CountryT, value: string | undefined): boolean {
    return (
      value === undefined || value === country.ratings.healthcareQuality.label
    );
  },
  infrastructure(country: CountryT, value: string | undefined): boolean {
    return (
      value === undefined || value === country.ratings.infrastructure.label
    );
  },
  region(country: CountryT, value: string | undefined): boolean {
    return value === undefined || value === country.region;
  },
  safety(country: CountryT, value: string | undefined): boolean {
    return (
      value === undefined || value === country.ratings.personalSafety.label
    );
  },
  tags(country: CountryT, requiredTags: readonly string[]): boolean {
    if (requiredTags.length === 0) {
      return true;
    }

    return requiredTags.every((tag) => country.tags.includes(tag));
  },
  tax(country: CountryT, value: string | undefined): boolean {
    return (
      value === undefined || value === country.ratings.taxEnvironment.label
    );
  },
  visa(country: CountryT, value: string | undefined): boolean {
    return value === undefined || value === country.ratings.visaEase.label;
  },
};

export function getUniqueRegions(
  countries: readonly CountryT[],
): readonly string[] {
  const unique = [...new Set(countries.map((item) => item.region))];
  return preferentialSort(
    unique,
    REGION_DISPLAY_ORDER,
    (first, second) => first === second,
  );
}

export function getUniqueClimates(
  countries: readonly CountryT[],
): readonly string[] {
  return [...new Set(countries.map((item) => item.climate))];
}

export function getUniqueTags(
  countries: readonly CountryT[],
): readonly string[] {
  return [...new Set(countries.flatMap((item) => item.tags))];
}

export function getUniqueRatingLabels(
  countries: readonly CountryT[],
  selector: (country: CountryT) => string,
): readonly string[] {
  return [...new Set(countries.map((item) => selector(item)))];
}

export function searchCountries(
  countries: readonly CountryT[],
  searchTerm: string,
): readonly CountryT[] {
  const trimmed = searchTerm.trim();
  if (trimmed.length === 0) {
    return countries;
  }

  const fuse = new Fuse(countries, {
    keys: ["name"],
    threshold: 0.2,
    ignoreLocation: true,
  });

  return fuse.search(trimmed).map((entry) => entry.item);
}
