import * as Wouter from "wouter";

const FILTER_KEYS = [
  "affordability",
  "infrastructure",
  "climate",
  "couple",
  "healthcare",
  "region",
  "safety",
  "single",
  "tag",
  "tax",
  "visa",
  "english",
  "budget-type",
  "budget-amount",
] as const;

export type CountryFilterValues = {
  readonly affordability: string | undefined;
  readonly climate: string | undefined;
  readonly english: string | undefined;
  readonly healthcare: string | undefined;
  readonly infrastructure: string | undefined;
  readonly region: string | undefined;
  readonly safety: string | undefined;
  readonly tags: readonly string[];
  readonly tax: string | undefined;
  readonly visa: string | undefined;
  readonly budget: {
    readonly type: string | undefined;
    readonly amount: string | undefined;
  };
};

export function countActiveCountryFilters(parameters: URLSearchParams): number {
  let count = 0;
  if (parameters.has("budget-type") && parameters.has("budget-amount")) {
    count += 1;
  }

  const singleKeys = [
    "affordability",
    "climate",
    "english",
    "healthcare",
    "infrastructure",
    "region",
    "safety",
    "tax",
    "visa",
  ] as const;

  for (const key of singleKeys) {
    if (parameters.has(key)) {
      count += 1;
    }
  }

  return count + parameters.getAll("tag").length;
}

export function useCountryFilters(): readonly [
  CountryFilterValues,
  () => void,
] {
  const [parameters, setParameters] = Wouter.useSearchParams();

  function resetFilters(): void {
    const next = new URLSearchParams(parameters);
    for (const key of FILTER_KEYS) {
      next.delete(key);
    }

    setParameters(next, { replace: true });
  }

  const values: CountryFilterValues = {
    affordability: parameters.get("affordability") ?? undefined,
    climate: parameters.get("climate") ?? undefined,
    english: parameters.get("english") ?? undefined,
    healthcare: parameters.get("healthcare") ?? undefined,
    infrastructure: parameters.get("infrastructure") ?? undefined,
    region: parameters.get("region") ?? undefined,
    safety: parameters.get("safety") ?? undefined,
    tags: parameters.getAll("tag"),
    tax: parameters.get("tax") ?? undefined,
    visa: parameters.get("visa") ?? undefined,
    budget: {
      type: parameters.get("budget-type") ?? undefined,
      amount: parameters.get("budget-amount") ?? undefined,
    },
  };

  return [values, resetFilters] as const;
}
