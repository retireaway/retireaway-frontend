import * as Option from "effect/Option";
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";

type Detail = MatchScore["pass"][number];

export function scoreCountryByCriteria(
  country: CountryT,
  criteria: MatchCriteria,
): MatchScore {
  let earnedScore = 0;
  let maxPossibleScore = 0;
  const pass: Detail[] = [];
  const fail: Detail[] = [];

  // 1. Climate
  if (Option.isSome(criteria.climate)) {
    const climate = criteria.climate.value;
    const climateScore = 15;
    maxPossibleScore += climateScore;
    const messagePass = `Matches your preferred ${climate} climate`;
    const messageFail = `Does not match your preferred ${climate} climate`;

    const countryClimate = country.climate.toLowerCase();
    const preferredClimate = climate.toLowerCase();

    if (countryClimate === preferredClimate) {
      earnedScore += climateScore;
      pass.push({ title: "Climate", description: messagePass });
    } else {
      fail.push({ title: "Climate", description: messageFail });
    }
  }

  // 2. Continents
  if (Option.isSome(criteria.continents)) {
    const continents = criteria.continents.value;
    const continentScore = 20;
    maxPossibleScore += continentScore;
    const messagePass = `Located in your preferred region (${country.region})`;
    const messageFail = `Located in ${country.region}, outside your preferred regions`;

    const doesMatchContinent = continents.some(
      (slug) => getRegionFromContinentSlug(slug) === country.region,
    );

    if (doesMatchContinent) {
      earnedScore += continentScore;
      pass.push({ title: "Region", description: messagePass });
    } else {
      fail.push({ title: "Region", description: messageFail });
    }
  }

  // 3. Expat Community
  if (Option.isSome(criteria.community)) {
    const communityScore = 10;
    maxPossibleScore += communityScore;
    const messagePass = "Matches your preferred expat community level";
    const messageFail = "Does not match your preferred expat community level";

    const allowedCommunities = getCommunityFromLevel(criteria.community.value);
    const doesMatchCommunity = allowedCommunities.includes(
      country.retirementCommunity,
    );

    if (doesMatchCommunity) {
      earnedScore += communityScore;
      pass.push({ title: "Community", description: messagePass });
    } else {
      fail.push({ title: "Community", description: messageFail });
    }
  }

  // 4. English Proficiency
  if (Option.isSome(criteria.english)) {
    const englishScore = 10;
    maxPossibleScore += englishScore;
    const messagePass = "Matches your English language preference";
    const messageFail = "Does not match your English language preference";

    const allowedUsages = getEnglishUsageFromCriteria(criteria.english.value);
    const doesMatchEnglish = allowedUsages.includes(country.englishUsage);

    if (doesMatchEnglish) {
      earnedScore += englishScore;
      pass.push({ title: "Language", description: messagePass });
    } else {
      fail.push({ title: "Language", description: messageFail });
    }
  }

  // 5. Tax Environment
  if (Option.isSome(criteria.tax)) {
    const taxScore = 10;
    maxPossibleScore += taxScore;
    const messagePass = "Matches your tax environment preference";
    const messageFail = "Does not match your tax environment preference";

    const allowedTaxEnvironments = getTaxEnvironmentFromCriteria(
      criteria.tax.value,
    );
    const doesMatchTax = allowedTaxEnvironments.includes(
      country.ratings.taxEnvironment.label,
    );

    if (doesMatchTax) {
      earnedScore += taxScore;
      pass.push({ title: "Tax", description: messagePass });
    } else {
      fail.push({ title: "Tax", description: messageFail });
    }
  }

  // 6. Budget
  if (Option.isSome(criteria.budget)) {
    const budgetScore = 20;
    maxPossibleScore += budgetScore;
    const messagePass = "Fits within your target monthly budget";
    const messageFail = "Exceeds your target monthly budget";

    const maxBudget = getBudgetFromSlug(criteria.budget.value);
    const household = Option.getOrUndefined(criteria.household);
    const isCoupleOrFamily = household === "couple" || household === "family";
    const cost = isCoupleOrFamily
      ? country.expenditure.couple
      : country.expenditure.single;

    if (cost <= maxBudget) {
      earnedScore += budgetScore;
      pass.push({ title: "Budget", description: messagePass });
    } else {
      fail.push({ title: "Budget", description: messageFail });
    }
  }

  const score =
    maxPossibleScore > 0
      ? Math.round((earnedScore / maxPossibleScore) * 100)
      : 0;

  return {
    country,
    score,
    pass,
    fail,
  };
}

function getRegionFromContinentSlug(
  slug: "europe" | "americas" | "asia" | "oceania" | "africa-middle-east",
): string {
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

function getCommunityFromLevel(
  level: "high" | "moderate" | "low",
): readonly string[] {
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

function getEnglishUsageFromCriteria(
  criteriaEnglish: "essential" | "moderate" | "flexible",
): readonly string[] {
  switch (criteriaEnglish) {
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

function getTaxEnvironmentFromCriteria(
  criteriaTax: "low" | "moderate" | "flexible",
): readonly string[] {
  switch (criteriaTax) {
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

function getBudgetFromSlug(slug: string): number {
  switch (slug) {
    case "single-up-to-1800": {
      return 1800;
    }

    case "single-up-to-2500": {
      return 2500;
    }

    case "single-up-to-3500": {
      return 3500;
    }

    case "single-up-to-5000": {
      return 5000;
    }

    case "couple-up-to-2500": {
      return 2500;
    }

    case "couple-up-to-3500": {
      return 3500;
    }

    case "couple-up-to-4500": {
      return 4500;
    }

    case "couple-up-to-6500": {
      return 6500;
    }

    default: {
      const message = `Unknown budget slug: ${slug}`;
      throw new Error(message);
    }
  }
}
