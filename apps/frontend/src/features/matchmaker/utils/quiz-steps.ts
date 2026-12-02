import {
  isReadonlyArrayNonEmpty,
  type NonEmptyReadonlyArray,
} from "effect/Array";
import * as Option from "effect/Option";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import {
  COUPLE_BUDGET_OPTIONS,
  OPTIONS_AGE,
  OPTIONS_BUDGET_PURCHASE,
  OPTIONS_BUDGET_RENT,
  OPTIONS_CLIMATE,
  OPTIONS_COMMUNITY,
  OPTIONS_CONTINENTS,
  OPTIONS_DISQUALIFIERS,
  OPTIONS_ENGLISH,
  OPTIONS_HOUSEHOLD,
  OPTIONS_PRIORITIES,
  OPTIONS_PRIORITY_LOWEST,
  OPTIONS_PROPERTY,
  OPTIONS_SETTING,
  OPTIONS_TAX,
  OPTIONS_TIMELINE,
  OPTIONS_VISAS,
  type PriceBandOption,
  type QuizOption,
  SINGLE_BUDGET_OPTIONS,
} from "#/data/matchmaker-options";
import type { CurrencyT } from "#/types/currency";
import type {
  MatchAge,
  MatchBudget,
  MatchClimate,
  MatchCommunity,
  MatchContinent,
  MatchCriteria,
  MatchDisqualifier,
  MatchEnglish,
  MatchHousehold,
  MatchPriority,
  MatchProperty,
  MatchSetting,
  MatchTax,
  MatchTimeline,
  MatchVisa,
} from "#/types/match-criteria";
import { assert, assertIndexInBounds } from "#/utils/assert";
import { formatCurrency } from "#/utils/currency";

export type QuizStepDescriptor = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly isMultichoice: boolean;
  readonly minSelections: number;
  readonly maxSelections: number | undefined;
  readonly options: ReadonlyArray<QuizOption<string>>;
  readonly initialSelected: readonly string[];
  readonly applySelection: (
    criteria: MatchCriteria,
    selected: readonly string[],
  ) => MatchCriteria;
};

function toNonEmptyOption<Item>(
  values: readonly Item[],
): Option.Option<NonEmptyReadonlyArray<Item>> {
  return Option.some(values).pipe(Option.filter(isReadonlyArrayNonEmpty));
}

function singleToArray<Slug extends string>(
  field: Option.Option<Slug>,
): readonly string[] {
  return field.pipe(
    Option.match({
      onNone: () => [],
      onSome: (value) => [value],
    }),
  );
}

function firstAsOption<Slug extends string>(
  selected: readonly string[],
): Option.Option<Slug> {
  return Option.fromNullishOr(selected[0] as Slug | undefined);
}

function formatPriceBandOptions(
  bands: readonly PriceBandOption[],
  currency: CurrencyT,
  isMonthly: boolean,
): ReadonlyArray<QuizOption<string>> {
  const unitSuffix = isMonthly ? " / month" : "";
  return bands.map((item) => {
    const minLabel = formatCurrency(item.minUsd, currency, "Exact");
    const title =
      item.maxUsd === undefined
        ? `${minLabel} plus${unitSuffix}`
        : `${minLabel} – ${formatCurrency(item.maxUsd, currency, "Exact")}${unitSuffix}`;

    return {
      slug: item.slug,
      title,
      subtitle: item.subtitle,
    };
  });
}

function buildDynamicBudgetStep(
  criteria: MatchCriteria,
  currency: CurrencyT,
): QuizStepDescriptor {
  const isSingleHousehold =
    Option.getOrUndefined(criteria.household) === "single";
  const rawOptions = isSingleHousehold
    ? SINGLE_BUDGET_OPTIONS
    : COUPLE_BUDGET_OPTIONS;

  return {
    id: `budget:${isSingleHousehold ? "single" : "couple"}`,
    title: "What is your target monthly living budget?",
    description:
      "Your estimated monthly spending covers rent, groceries, utilities, healthcare, and daily leisure. We'll prioritize destinations where your money stretches comfortably.",
    isMultichoice: false,
    minSelections: 1,
    maxSelections: 1,
    options: rawOptions.map((item) => ({
      slug: item.slug,
      title: `Up to ${formatCurrency(item.maxUsdMonthly, currency, "Exact")} / month`,
      subtitle: item.subtitle,
    })),
    initialSelected: singleToArray(criteria.budget),
    applySelection: (current, selected) => ({
      ...current,
      budget: firstAsOption<MatchBudget>(selected),
    }),
  };
}

function buildDynamicPropertyBudgetStep(
  criteria: MatchCriteria,
  currency: CurrencyT,
): QuizStepDescriptor {
  const isPurchase = Option.getOrUndefined(criteria.property) === "purchase";
  if (isPurchase) {
    return {
      id: "property-budget:purchase",
      title: "What is your target property purchase budget?",
      description:
        "Property purchasing power varies dramatically worldwide. Specifying your acquisition budget helps us match destinations where your capital delivers the property type, space, and legal protections you want.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: formatPriceBandOptions(OPTIONS_BUDGET_PURCHASE, currency, false),
      initialSelected: singleToArray(criteria.purchase),
      applySelection: (current, selected) => ({
        ...current,
        purchase: firstAsOption<string>(selected),
      }),
    };
  }

  return {
    id: "property-budget:rent",
    title: "What is your target monthly rental budget?",
    description:
      "Rent varies widely across international markets. Indicating your preferred monthly rent helps us match destinations offering the home standard, lifestyle, and purchasing power you desire.",
    isMultichoice: false,
    minSelections: 1,
    maxSelections: 1,
    options: formatPriceBandOptions(OPTIONS_BUDGET_RENT, currency, true),
    initialSelected: singleToArray(criteria.rent),
    applySelection: (current, selected) => ({
      ...current,
      rent: firstAsOption<string>(selected),
    }),
  };
}

function buildTopPrioritiesStep(
  chosenSlugs: readonly MatchPriority[],
): QuizStepDescriptor {
  return {
    id: "priorities",
    title: "What are your top 3 priorities for your relocation?",
    description:
      "Select the 3 factors that matter most to you. Our matching engine will weight these pillars highest when ranking your ideal retirement destinations.",
    isMultichoice: true,
    minSelections: 3,
    maxSelections: 3,
    options: OPTIONS_PRIORITIES,
    initialSelected: chosenSlugs,
    applySelection(current, selected) {
      const typed = selected as readonly MatchPriority[];
      const nextHighest = current.priorityHighest.pipe(
        Option.filter((slug) => typed.includes(slug)),
      );
      const nextLowest = current.priorityLowest.pipe(
        Option.filter((slug) => typed.includes(slug)),
      );
      return {
        ...current,
        priorities: toNonEmptyOption(typed),
        priorityHighest: nextHighest,
        priorityLowest: Option.isNone(nextHighest) ? Option.none() : nextLowest,
      };
    },
  };
}

function buildPriorityRankingSteps(
  criteria: MatchCriteria,
): readonly [QuizStepDescriptor, QuizStepDescriptor, QuizStepDescriptor] {
  const chosenSlugs: readonly MatchPriority[] = Option.getOrElse(
    criteria.priorities,
    () => [],
  );
  const highestSlug = Option.getOrUndefined(criteria.priorityHighest);

  const highestStep: QuizStepDescriptor = {
    id: `priority-highest:${chosenSlugs.join(",")}`,
    title: "Out of your top 3 priorities, which is most important?",
    description:
      "Every relocation involves trade-offs. Selecting your #1 priority tells our matching engine which of your 3 chosen pillars is most essential to your peace of mind.",
    isMultichoice: false,
    minSelections: 1,
    maxSelections: 1,
    options: OPTIONS_PRIORITIES.filter((item) =>
      chosenSlugs.includes(item.slug),
    ),
    initialSelected: singleToArray(criteria.priorityHighest),
    applySelection(current, selected) {
      const nextHighest = firstAsOption<MatchPriority>(selected);
      const isUnchanged =
        Option.getOrUndefined(nextHighest) ===
        Option.getOrUndefined(current.priorityHighest);
      return {
        ...current,
        priorityHighest: nextHighest,
        priorityLowest: isUnchanged ? current.priorityLowest : Option.none(),
      };
    },
  };

  const lowestStep: QuizStepDescriptor = {
    id: `priority-lowest:${highestSlug ?? "none"}`,
    title: "Out of your remaining priorities, which is least critical?",
    description:
      "Understanding where you are most flexible among your chosen priorities allows our matching engine to balance trade-offs and maximize matches for your #1 priority.",
    isMultichoice: false,
    minSelections: 1,
    maxSelections: 1,
    options: OPTIONS_PRIORITY_LOWEST.filter(
      (item) => chosenSlugs.includes(item.slug) && item.slug !== highestSlug,
    ),
    initialSelected: singleToArray(criteria.priorityLowest),
    applySelection: (current, selected) => ({
      ...current,
      priorityLowest: firstAsOption<MatchPriority>(selected),
    }),
  };

  return [buildTopPrioritiesStep(chosenSlugs), highestStep, lowestStep];
}

function buildHouseholdStep(criteria: MatchCriteria): QuizStepDescriptor {
  return {
    id: "household",
    title: "Who are you retiring with?",
    description:
      "Residency visa criteria, statutory income requirements, and living costs depend on your household configuration.",
    isMultichoice: false,
    minSelections: 1,
    maxSelections: 1,
    options: OPTIONS_HOUSEHOLD,
    initialSelected: singleToArray(criteria.household),
    applySelection(current, selected) {
      const nextHousehold = firstAsOption<MatchHousehold>(selected);
      const isUnchanged =
        Option.getOrUndefined(nextHousehold) ===
        Option.getOrUndefined(current.household);
      return {
        ...current,
        household: nextHousehold,
        budget: isUnchanged ? current.budget : Option.none(),
      };
    },
  };
}

function buildProfileSteps(
  criteria: MatchCriteria,
): readonly QuizStepDescriptor[] {
  return [
    buildHouseholdStep(criteria),
    {
      id: "age",
      title: "What age group are you in?",
      description:
        "Retirement visas, senior discounts, and residency tracks often open up at specific age milestones. We'll use your age group to find the destinations and pathways that fit you best.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_AGE,
      initialSelected: singleToArray(criteria.age),
      applySelection: (current, selected) => ({
        ...current,
        age: firstAsOption<MatchAge>(selected),
      }),
    },
    {
      id: "timeline",
      title: "When are you planning to make your move?",
      description:
        "Whether you are ready to relocate in the near future or forward planning for down the road, your timeframe helps us highlight destinations with matching visa processing speeds and readiness.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_TIMELINE,
      initialSelected: singleToArray(criteria.timeline),
      applySelection: (current, selected) => ({
        ...current,
        timeline: firstAsOption<MatchTimeline>(selected),
      }),
    },
    {
      id: "continents",
      title: "Which continents are on your radar for retirement?",
      description:
        "Whether you have specific regions in mind or are drawn to several parts of the world, choosing the continents that appeal to you narrows down your destination search.",
      isMultichoice: true,
      minSelections: 1,
      maxSelections: undefined,
      options: OPTIONS_CONTINENTS,
      initialSelected: Option.getOrElse(criteria.continents, () => []),
      applySelection: (current, selected) => ({
        ...current,
        continents: toNonEmptyOption(selected as readonly MatchContinent[]),
      }),
    },
  ];
}

function buildEnvironmentSteps(
  criteria: MatchCriteria,
): readonly QuizStepDescriptor[] {
  return [
    {
      id: "climate",
      title: "What type of climate and temperature range do you prefer?",
      description:
        "Weather shapes your daily energy, outdoor lifestyle, seasonal rhythm, and heating/cooling costs. Which of these climates best supports your retirement well-being?",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_CLIMATE,
      initialSelected: singleToArray(criteria.climate),
      applySelection: (current, selected) => ({
        ...current,
        climate: firstAsOption<MatchClimate>(selected),
      }),
    },
    {
      id: "setting",
      title: "What type of setting or surroundings do you picture living in?",
      description:
        "Whether you thrive in the energy of a bustling metropolis, the relaxed rhythm of a coastal town, or the quiet beauty of the countryside, your surroundings define your daily retirement lifestyle.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_SETTING,
      initialSelected: singleToArray(criteria.setting),
      applySelection: (current, selected) => ({
        ...current,
        setting: firstAsOption<MatchSetting>(selected),
      }),
    },
    {
      id: "english",
      title:
        "How comfortable are you navigating daily life in a language other than English?",
      description:
        "Communication is fundamental to feeling independent and secure abroad. Tell us your linguistic comfort zone so we can match you with destinations where healthcare, daily shopping, and bureaucracy feel manageable.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_ENGLISH,
      initialSelected: singleToArray(criteria.english),
      applySelection: (current, selected) => ({
        ...current,
        english: firstAsOption<MatchEnglish>(selected),
      }),
    },
    {
      id: "community",
      title:
        "How important is living near an active foreign expat community?",
      description:
        "The presence of fellow international retirees affects how quickly you build a social circle, the availability of English-speaking services, and your day-to-day cultural immersion.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_COMMUNITY,
      initialSelected: singleToArray(criteria.community),
      applySelection: (current, selected) => ({
        ...current,
        community: firstAsOption<MatchCommunity>(selected),
      }),
    },
  ];
}

function buildPropertyAndPolicySteps(
  criteria: MatchCriteria,
  currency: CurrencyT,
): readonly QuizStepDescriptor[] {
  return [
    {
      id: "property",
      title: "Are you planning to rent long-term or purchase property?",
      description:
        "Property ownership rules for foreign nationals vary widely worldwide, impacting both your residency visa pathway and upfront capital commitments.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_PROPERTY,
      initialSelected: singleToArray(criteria.property),
      applySelection(current, selected) {
        const nextProperty = firstAsOption<MatchProperty>(selected);
        const isUnchanged =
          Option.getOrUndefined(nextProperty) ===
          Option.getOrUndefined(current.property);
        return {
          ...current,
          property: nextProperty,
          rent: isUnchanged ? current.rent : Option.none(),
          purchase: isUnchanged ? current.purchase : Option.none(),
        };
      },
    },
    buildDynamicPropertyBudgetStep(criteria, currency),
    {
      id: "visa",
      title: "Which visa or residency pathway best fits your plans?",
      description:
        "Countries offer different legal routes for long-term relocation. Choose the single primary pathway that best matches your financial situation and retirement profile.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_VISAS,
      initialSelected: singleToArray(criteria.visa),
      applySelection: (current, selected) => ({
        ...current,
        visa: firstAsOption<MatchVisa>(selected),
      }),
    },
    {
      id: "tax",
      title: "How important are low taxes to your relocation decision?",
      description:
        "Tax systems vary dramatically across destinations—from zero-tax havens and territorial systems to standard progressive regimes. Tell us how heavily tax considerations should guide your destination matches.",
      isMultichoice: false,
      minSelections: 1,
      maxSelections: 1,
      options: OPTIONS_TAX,
      initialSelected: singleToArray(criteria.tax),
      applySelection: (current, selected) => ({
        ...current,
        tax: firstAsOption<MatchTax>(selected),
      }),
    },
  ];
}

export function resolveQuizStep(
  stepIndex: number,
  criteria: MatchCriteria,
  currency: CurrencyT,
): QuizStepDescriptor {
  assertIndexInBounds(
    stepIndex,
    MATCHMAKER_QUESTION_COUNT,
    "quiz stepIndex",
  );

  const disqualifiersStep: QuizStepDescriptor = {
    id: "disqualifiers",
    title: "Are there any absolute deal-breakers for you?",
    description:
      "Knowing what you want to avoid is just as crucial as knowing what you love. Select any conditions that completely rule a country out for you, even if it scores well on every other front.",
    isMultichoice: true,
    minSelections: 0,
    maxSelections: undefined,
    options: OPTIONS_DISQUALIFIERS,
    initialSelected: Option.getOrElse(criteria.disqualifiers, () => []),
    applySelection: (current, selected) => ({
      ...current,
      disqualifiers: toNonEmptyOption(selected as readonly MatchDisqualifier[]),
    }),
  };

  const steps: readonly QuizStepDescriptor[] = [
    ...buildProfileSteps(criteria),
    ...buildEnvironmentSteps(criteria),
    buildDynamicBudgetStep(criteria, currency),
    ...buildPropertyAndPolicySteps(criteria, currency),
    ...buildPriorityRankingSteps(criteria),
    disqualifiersStep,
  ];

  assert(
    steps.length === MATCHMAKER_QUESTION_COUNT,
    "quiz step descriptor count must match MATCHMAKER_QUESTION_COUNT",
  );

  const activeStep = steps[stepIndex];
  assert(activeStep !== undefined, "resolved quiz step must be defined");
  return activeStep;
}

export function toggleQuizSlug(
  currentSelected: readonly string[],
  slug: string,
  isMultichoice: boolean,
  maxSelections: number | undefined,
): readonly string[] {
  if (isMultichoice) {
    if (currentSelected.includes(slug)) {
      return currentSelected.filter((item) => item !== slug);
    }

    if (
      maxSelections !== undefined &&
      currentSelected.length >= maxSelections
    ) {
      return currentSelected;
    }

    return [...currentSelected, slug];
  }

  return currentSelected[0] === slug ? [] : [slug];
}
