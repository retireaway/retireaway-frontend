import type { CountryT } from "#/types/country";
import ANSWERS_TO_CRITERIA from "#/data/answers_to_criterion.json";

// eslint-disable-next-line complexity
export function doesMeetCriterion(country: CountryT, slug: string): boolean {
  switch (slug) {
    case "affordability-high": {
      return ["A", "B"].includes(country.ratings.affordability.grade);
    }

    case "healthcare-cost-low": {
      return ["A", "B"].includes(country.ratings.healthcareCost.grade);
    }

    case "affordability-mid": {
      return ["B", "C"].includes(country.ratings.affordability.grade);
    }

    case "infrastructure-high": {
      return country.ratings.infrastructure.grade === "A";
    }

    case "climate-tropical": {
      return ["Tropical", "Subtropical"].includes(country.climate);
    }

    case "tag-beach-living": {
      return country.tags.includes("Beach Living");
    }

    case "climate-mediterranean": {
      return country.climate === "Mediterranean";
    }

    case "tag-warm-weather": {
      return country.tags.includes("Warm Weather");
    }

    case "climate-temperate": {
      return country.climate === "Temperate";
    }

    case "climate-cold": {
      return country.climate === "Cold";
    }

    case "tag-mountain-living": {
      return country.tags.includes("Mountain Living");
    }

    case "healthcare-quality-high": {
      return country.ratings.healthcareQuality.grade === "A";
    }

    case "healthcare-quality-good": {
      return ["A", "B"].includes(country.ratings.healthcareQuality.grade);
    }

    case "safety-quality-high": {
      return country.ratings.personalSafety.grade === "A";
    }

    case "safety-quality-good": {
      return ["A", "B"].includes(country.ratings.personalSafety.grade);
    }

    case "english-widely-spoken": {
      return country.englishUsage === "Widely Spoken";
    }

    case "english-commonly-used": {
      return country.englishUsage === "Commonly Used";
    }

    case "community-thriving": {
      return country.retirementCommunity === "Thriving Hub";
    }

    case "community-established": {
      return country.retirementCommunity === "Established";
    }

    case "visa-ease-high": {
      return ["A", "B"].includes(country.ratings.visaEase.grade);
    }

    case "region-americas": {
      return country.region === "Americas";
    }

    case "region-europe": {
      return country.region === "Europe";
    }

    case "region-asia": {
      return country.region === "Asia";
    }

    case "region-mena": {
      return country.region === "Middle East & North Africa";
    }

    case "region-oceania": {
      return country.region === "Oceania";
    }

    default: {
      return false;
    }
  }
}

export type RankingT = {
  country: CountryT;
  score: number;
  criteria: {
    pass: readonly string[];
    fail: readonly string[];
  };
};

type AnswerConfig = {
  criteria: string[];
  weight: number;
};

export function rankCountries(
  countries: readonly CountryT[],
  responses: Readonly<Record<string, readonly string[]>>,
): RankingT[] {
  const answerConfigs = Object.values(responses)
    .flat()
    .map((slug) => (ANSWERS_TO_CRITERIA as Record<string, AnswerConfig>)[slug])
    .filter((config): config is AnswerConfig => config !== undefined);

  const totalPossibleWeight = answerConfigs.reduce(
    (sum, config) => sum + config.weight,
    0,
  );

  const results: RankingT[] = countries.map((country) => {
    const pass: string[] = [];
    const fail: string[] = [];

    let matchedWeight = 0;

    for (const config of answerConfigs) {
      const isMatch =
        config.criteria.length > 0 &&
        config.criteria.every((slug) => {
          const doesMeet = doesMeetCriterion(country, slug);

          if (doesMeet) {
            pass.push(slug);
          } else {
            fail.push(slug);
          }

          return doesMeet;
        });

      if (isMatch) {
        matchedWeight += config.weight;
      }
    }

    const score =
      totalPossibleWeight > 0
        ? Math.round((matchedWeight / totalPossibleWeight) * 100)
        : 0;

    return {
      country,
      score,
      criteria: { pass, fail },
    };
  });

  return results.toSorted((a, b) => b.score - a.score);
}

type UserResponses = Record<string, readonly string[]>;

export function responsesToCriteria(responses: UserResponses) {
  return Object.values(responses)
    .flat()
    .flatMap((answer) => {
      type Answer = keyof typeof ANSWERS_TO_CRITERIA;
      return ANSWERS_TO_CRITERIA[answer as Answer] ?? [];
    });
}
