import * as Option from "effect/Option";
import type { CountryT } from "#/types/country";
import type {
  MatchBudget,
  MatchClimate,
  MatchCommunity,
  MatchContinent,
  MatchCriteria,
  MatchEnglish,
  MatchTax,
} from "#/types/match-criteria";
import type { MatchScore, MatchScoreDetail } from "#/types/match-score";
import { assert } from "#/utils/assert";

type CriterionEvaluation = {
  readonly weight: number;
  readonly isMatched: boolean;
  readonly passDetail: MatchScoreDetail;
  readonly failDetail: MatchScoreDetail;
};

function mapContinentSlugToRegion(slug: MatchContinent): string {
  switch (slug) {
    case "europe": {
      return "Europe";
    }

    case "americas": {
      return "Americas";
    }

    case "asia": {
      return "Asia";
    }

    case "oceania": {
      return "Oceania";
    }

    case "africa-middle-east": {
      return "Middle East & North Africa";
    }
  }
}

function mapCommunityLevel(level: MatchCommunity): readonly string[] {
  switch (level) {
    case "high": {
      return ["Established", "Thriving Hub"];
    }

    case "moderate": {
      return ["Growing Scene"];
    }

    case "low": {
      return ["Limited"];
    }
  }
}

function mapEnglishPreference(level: MatchEnglish): readonly string[] {
  switch (level) {
    case "essential": {
      return ["Widely Spoken"];
    }

    case "moderate": {
      return ["Widely Spoken", "Commonly Used", "Basic Available"];
    }

    case "flexible": {
      return ["Widely Spoken", "Commonly Used", "Basic Available", "Minimal"];
    }
  }
}

function mapTaxPreference(level: MatchTax): readonly string[] {
  switch (level) {
    case "low": {
      return ["Very Tax-Friendly", "Tax-Friendly"];
    }

    case "moderate": {
      return ["Very Tax-Friendly", "Tax-Friendly", "Moderate Tax"];
    }

    case "flexible": {
      return ["Very Tax-Friendly", "Tax-Friendly", "Moderate Tax", "High Tax"];
    }
  }
}

function mapBudgetCeilingUsd(slug: MatchBudget): number {
  switch (slug) {
    case "single-up-to-1800": {
      return 1800;
    }

    case "single-up-to-2500":
    case "couple-up-to-2500": {
      return 2500;
    }

    case "single-up-to-3500":
    case "couple-up-to-3500": {
      return 3500;
    }

    case "couple-up-to-4500": {
      return 4500;
    }

    case "single-up-to-5000": {
      return 5000;
    }

    case "couple-up-to-6500": {
      return 6500;
    }
  }
}

function evaluateClimate(
  country: CountryT,
  preferred: MatchClimate,
): CriterionEvaluation {
  return {
    weight: 15,
    isMatched: country.climate.toLowerCase() === preferred.toLowerCase(),
    passDetail: {
      title: "Climate",
      description: `Matches your preferred ${preferred} climate`,
    },
    failDetail: {
      title: "Climate",
      description: `Does not match your preferred ${preferred} climate`,
    },
  };
}

function evaluateRegions(
  country: CountryT,
  continents: readonly MatchContinent[],
): CriterionEvaluation {
  const isRegionMatched = continents.some(
    (slug) => mapContinentSlugToRegion(slug) === country.region,
  );
  return {
    weight: 20,
    isMatched: isRegionMatched,
    passDetail: {
      title: "Region",
      description: `Located in your preferred region (${country.region})`,
    },
    failDetail: {
      title: "Region",
      description: `Located in ${country.region}, outside your preferred regions`,
    },
  };
}

function evaluateCommunity(
  country: CountryT,
  community: MatchCommunity,
): CriterionEvaluation {
  return {
    weight: 10,
    isMatched: mapCommunityLevel(community).includes(
      country.retirementCommunity,
    ),
    passDetail: {
      title: "Community",
      description: "Matches your preferred expat community level",
    },
    failDetail: {
      title: "Community",
      description: "Does not match your preferred expat community level",
    },
  };
}

function evaluateEnglish(
  country: CountryT,
  english: MatchEnglish,
): CriterionEvaluation {
  return {
    weight: 10,
    isMatched: mapEnglishPreference(english).includes(country.englishUsage),
    passDetail: {
      title: "Language",
      description: "Matches your English language preference",
    },
    failDetail: {
      title: "Language",
      description: "Does not match your English language preference",
    },
  };
}

function evaluateTax(country: CountryT, tax: MatchTax): CriterionEvaluation {
  return {
    weight: 10,
    isMatched: mapTaxPreference(tax).includes(
      country.ratings.taxEnvironment.label,
    ),
    passDetail: {
      title: "Tax",
      description: "Matches your tax environment preference",
    },
    failDetail: {
      title: "Tax",
      description: "Does not match your tax environment preference",
    },
  };
}

function evaluateBudget(
  country: CountryT,
  budget: MatchBudget,
  householdOption: MatchCriteria["household"],
): CriterionEvaluation {
  const ceilingUsd = mapBudgetCeilingUsd(budget);
  const household = Option.getOrUndefined(householdOption);
  const isDualOrFamily = household === "couple" || household === "family";
  const monthlyCostUsd = isDualOrFamily
    ? country.expenditure.couple
    : country.expenditure.single;

  return {
    weight: 20,
    isMatched: monthlyCostUsd <= ceilingUsd,
    passDetail: {
      title: "Budget",
      description: "Fits within your target monthly budget",
    },
    failDetail: {
      title: "Budget",
      description: "Exceeds your target monthly budget",
    },
  };
}

function collectEvaluations(
  country: CountryT,
  criteria: MatchCriteria,
): readonly CriterionEvaluation[] {
  const evaluations: CriterionEvaluation[] = [];

  if (Option.isSome(criteria.climate)) {
    evaluations.push(evaluateClimate(country, criteria.climate.value));
  }

  if (Option.isSome(criteria.continents)) {
    evaluations.push(evaluateRegions(country, criteria.continents.value));
  }

  if (Option.isSome(criteria.community)) {
    evaluations.push(evaluateCommunity(country, criteria.community.value));
  }

  if (Option.isSome(criteria.english)) {
    evaluations.push(evaluateEnglish(country, criteria.english.value));
  }

  if (Option.isSome(criteria.tax)) {
    evaluations.push(evaluateTax(country, criteria.tax.value));
  }

  if (Option.isSome(criteria.budget)) {
    evaluations.push(
      evaluateBudget(country, criteria.budget.value, criteria.household),
    );
  }

  return evaluations;
}

export function scoreCountryByCriteria(
  country: CountryT,
  criteria: MatchCriteria,
): MatchScore {
  const evaluations = collectEvaluations(country, criteria);
  let earnedWeight = 0;
  let totalWeight = 0;
  const pass: MatchScoreDetail[] = [];
  const fail: MatchScoreDetail[] = [];

  for (const item of evaluations) {
    totalWeight += item.weight;
    if (item.isMatched) {
      earnedWeight += item.weight;
      pass.push(item.passDetail);
    } else {
      fail.push(item.failDetail);
    }
  }

  const scorePercent =
    totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;

  assert(scorePercent >= 0, "match score must be >= 0");
  assert(scorePercent <= 100, "match score must be <= 100");

  return { country, score: scorePercent, pass, fail };
}

export function hasAnyMatchCriteria(criteria: MatchCriteria): boolean {
  const fields = Object.values(criteria) as ReadonlyArray<
    Option.Option<unknown>
  >;
  return fields.some((field) => Option.isSome(field));
}

export function rankCountriesByCriteria(
  countries: readonly CountryT[],
  criteria: MatchCriteria,
): readonly MatchScore[] {
  return countries
    .map((country) => scoreCountryByCriteria(country, criteria))
    .toSorted((first, second) => second.score - first.score);
}
