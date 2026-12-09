import type {
  MatchAge,
  MatchBudget,
  MatchClimate,
  MatchCommunity,
  MatchContinent,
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

export type QuizOption<Slug extends string> = {
  readonly slug: Slug;
  readonly title: string;
  readonly subtitle: string;
};

export type BudgetThresholdOption = QuizOption<MatchBudget> & {
  readonly maxUsdMonthly: number;
};

export type PriceBandOption = QuizOption<string> & {
  readonly minUsd: number;
  readonly maxUsd: number | undefined;
};

export const OPTIONS_HOUSEHOLD: ReadonlyArray<QuizOption<MatchHousehold>> = [
  {
    slug: "single",
    title: "Just me",
    subtitle:
      "Moving independently with complete personal flexibility and streamlined paperwork.",
  },
  {
    slug: "couple",
    title: "With a spouse or partner",
    subtitle:
      "Relocating together; aligning combined finances, joint healthcare, and spousal residency.",
  },
  {
    slug: "family",
    title: "With dependents or family",
    subtitle:
      "Relocating with children, elderly parents, or dependent family members.",
  },
];

export const OPTIONS_AGE: ReadonlyArray<
  QuizOption<MatchAge> & { readonly minYears: number; readonly maxYears: number }
> = [
  {
    slug: "under_50",
    title: "Under 50",
    subtitle:
      "Focuses on passive income visas, digital nomad permits, and investment residency pathways.",
    minYears: 18,
    maxYears: 49,
  },
  {
    slug: "50_54",
    title: "50–54",
    subtitle:
      "Unlocks entry-level retirement and pensionado visa tracks across popular destinations.",
    minYears: 50,
    maxYears: 54,
  },
  {
    slug: "55_59",
    title: "55–59",
    subtitle:
      "Expands qualification to additional senior retirement and long-term residency programs.",
    minYears: 55,
    maxYears: 59,
  },
  {
    slug: "60_64",
    title: "60–64",
    subtitle:
      "Broad eligibility across traditional statutory retirement and senior visa frameworks.",
    minYears: 60,
    maxYears: 64,
  },
  {
    slug: "65_69",
    title: "65–69",
    subtitle:
      "Universal qualification for pension-based visas, social treaties, and senior discounts.",
    minYears: 65,
    maxYears: 69,
  },
  {
    slug: "70_plus",
    title: "70+",
    subtitle:
      "Universal eligibility with a focus on healthcare accessibility and seamless renewals.",
    minYears: 70,
    maxYears: 120,
  },
];

export const OPTIONS_TIMELINE: ReadonlyArray<QuizOption<MatchTimeline>> = [
  {
    slug: "year-1",
    title: "Within 12 months",
    subtitle:
      "Ready to relocate in the near future; focusing on immediate visa processing, active rentals, and logistics.",
  },
  {
    slug: "year-1-3",
    title: "1–3 years",
    subtitle:
      "Active mid-term planning; researching top destinations, planning scouting trips, and organizing finances.",
  },
  {
    slug: "year-3-5",
    title: "3–5 years",
    subtitle:
      "Strategic forward planning; building language skills, tracking long-term trends, and growing retirement funds.",
  },
  {
    slug: "undecided",
    title: "Just exploring",
    subtitle:
      "Gathering inspiration and discovering what’s possible without any fixed departure deadline.",
  },
];

export const OPTIONS_CONTINENTS: ReadonlyArray<QuizOption<MatchContinent>> = [
  {
    slug: "europe",
    title: "Europe",
    subtitle:
      "Rich history, world-class healthcare, walkable cities, and diverse Mediterranean to Nordic lifestyles.",
  },
  {
    slug: "americas",
    title: "The Americas",
    subtitle:
      "Vibrant cultures, tropical coastlines, low living costs, and convenient proximity to North America.",
  },
  {
    slug: "asia",
    title: "Asia",
    subtitle:
      "Unmatched financial value, world-renowned hospitality, tropical islands, and rich ancient traditions.",
  },
  {
    slug: "oceania",
    title: "Oceania",
    subtitle:
      "Breathtaking natural beauty, English-speaking stability, pristine beaches, and relaxed outdoor living.",
  },
  {
    slug: "africa-middle-east",
    title: "Africa & Middle East",
    subtitle:
      "Historic Mediterranean coastlines, desert mountain landscapes, and dynamic modern hubs.",
  },
];

export const OPTIONS_CLIMATE: ReadonlyArray<QuizOption<MatchClimate>> = [
  {
    slug: "mediterranean",
    title: "Mediterranean",
    subtitle:
      "Warm, dry summers and mild, wet winters with abundant year-round sunshine.",
  },
  {
    slug: "tropical",
    title: "Tropical",
    subtitle:
      "Warm and humid year-round with lush green landscapes and seasonal rainfall.",
  },
  {
    slug: "temperate",
    title: "Temperate",
    subtitle:
      "Moderate temperatures with four distinct, balanced seasons and comfortable summers.",
  },
  {
    slug: "arid",
    title: "Arid",
    subtitle:
      "Hot, dry, and sunny year-round with minimal rainfall and low humidity.",
  },
  {
    slug: "subtropical",
    title: "Subtropical",
    subtitle:
      "Warm, humid summers and mild, frost-free winters with lush year-round flora.",
  },
  {
    slug: "cold",
    title: "Cold",
    subtitle:
      "Low temperatures for much of the year; winters are long and snowy with crisp, mild summers.",
  },
  {
    slug: "mixed",
    title: "Mixed",
    subtitle:
      "Diverse regional climates within a single country, from highland spring weather to coastal heat.",
  },
];

export const OPTIONS_SETTING: ReadonlyArray<QuizOption<MatchSetting>> = [
  {
    slug: "city-large",
    title: "Bustling metropolis or big city",
    subtitle:
      "Vibrant metropolitan living with world-class dining, top hospitals, direct transit, and rich arts & culture.",
  },
  {
    slug: "city-small",
    title: "Charming mid-sized city",
    subtitle:
      "A balanced urban feel with full amenities, vibrant culture, and manageable crowds without big-city frenzy.",
  },
  {
    slug: "town-small",
    title: "Picturesque town or historic village",
    subtitle:
      "Charming, tight-knit community living with a peaceful daily pace, historic character, and local markets.",
  },
  {
    slug: "coastal",
    title: "Seaside town or coastal beach haven",
    subtitle:
      "Relaxed seaside living with ocean breezes, beach promenades, fresh seafood, and al fresco dining.",
  },
  {
    slug: "countryside",
    title: "Tranquil countryside or nature retreat",
    subtitle:
      "Tranquil rural landscapes, expansive natural beauty, fresh air, and spacious living away from urban hustle.",
  },
  {
    slug: "island",
    title: "Idyllic island escape",
    subtitle:
      "Laid-back island pace surrounded by the sea, distinct maritime culture, and close-knit communities.",
  },
];

export const OPTIONS_ENGLISH: ReadonlyArray<QuizOption<MatchEnglish>> = [
  {
    slug: "essential",
    title: "English is essential",
    subtitle:
      "I need English widely spoken for healthcare, official bureaucracy, and day-to-day interactions.",
  },
  {
    slug: "moderate",
    title: "Comfortable with basics & learning",
    subtitle:
      "I'm happy to learn conversational local phrases, as long as English is available for healthcare and emergencies.",
  },
  {
    slug: "flexible",
    title: "Open to full local immersion",
    subtitle:
      "I'm eager to learn a new language and embrace living like a local in authentic communities.",
  },
];

export const OPTIONS_COMMUNITY: ReadonlyArray<QuizOption<MatchCommunity>> = [
  {
    slug: "high",
    title: "High — Prefer established expat community",
    subtitle:
      "A vibrant, active international community with instant social connections and English-speaking services.",
  },
  {
    slug: "moderate",
    title: "Moderate — Balanced local and expat mix",
    subtitle:
      "Authentic local neighborhoods with an accessible foreign expat network nearby when needed.",
  },
  {
    slug: "low",
    title: "Low — Prefer full local immersion",
    subtitle:
      "True cultural immersion living primarily among locals away from foreign retiree enclaves.",
  },
];

export const SINGLE_BUDGET_OPTIONS: readonly BudgetThresholdOption[] = [
  {
    slug: "single-up-to-1800",
    maxUsdMonthly: 1800,
    title: "Up to $1,800 / month",
    subtitle:
      "High comfort and active leisure in emerging value havens; modest, thrifty living in regional Europe.",
  },
  {
    slug: "single-up-to-2500",
    maxUsdMonthly: 2500,
    title: "Up to $2,500 / month",
    subtitle:
      "The solo expat sweet spot: relaxed Mediterranean living and upper-tier luxury in emerging destinations.",
  },
  {
    slug: "single-up-to-3500",
    maxUsdMonthly: 3500,
    title: "Up to $3,500 / month",
    subtitle:
      "Generous flexibility: opens premier Mediterranean coastal towns and comfortable living across Western Europe.",
  },
  {
    slug: "single-up-to-5000",
    maxUsdMonthly: 5000,
    title: "Up to $5,000 / month",
    subtitle:
      "Unrestricted global reach: opens premier world capitals and the most sought-after destinations worldwide.",
  },
];

export const COUPLE_BUDGET_OPTIONS: readonly BudgetThresholdOption[] = [
  {
    slug: "couple-up-to-2500",
    maxUsdMonthly: 2500,
    title: "Up to $2,500 / month",
    subtitle:
      "Sensible dual living: excellent lifestyle leverage in value havens, or thrifty living in rural Europe.",
  },
  {
    slug: "couple-up-to-3500",
    maxUsdMonthly: 3500,
    title: "Up to $3,500 / month",
    subtitle:
      "The classic couple's benchmark: relaxed Southern European living and premium comfort in the Americas.",
  },
  {
    slug: "couple-up-to-4500",
    maxUsdMonthly: 4500,
    title: "Up to $4,500 / month",
    subtitle:
      "Generous dual lifestyle: spacious living along prime Mediterranean coastlines and major cultural cities.",
  },
  {
    slug: "couple-up-to-6500",
    maxUsdMonthly: 6500,
    title: "Up to $6,500 / month",
    subtitle:
      "High-capacity dual budget: comfortable living in premier global capitals with zero lifestyle compromises.",
  },
];

export const OPTIONS_PROPERTY: ReadonlyArray<QuizOption<MatchProperty>> = [
  {
    slug: "rent",
    title: "Rent",
    subtitle:
      "Moving independently with complete personal flexibility and streamlined paperwork.",
  },
  {
    slug: "purchase",
    title: "Purchase property",
    subtitle:
      "Acquiring real estate to establish permanent roots, build equity, or access investor visa routes.",
  },
];

export const OPTIONS_BUDGET_RENT: readonly PriceBandOption[] = [
  {
    slug: "rent-budget-500-900",
    minUsd: 500,
    maxUsd: 900,
    title: "$500 – $900 / month",
    subtitle:
      "Modest comfort in Southern Europe; expansive, serviced living in Southeast Asia & Latin America.",
  },
  {
    slug: "rent-budget-900-1500",
    minUsd: 900,
    maxUsd: 1500,
    title: "$900 – $1,500 / month",
    subtitle:
      "The expat sweet spot: quality living across Southern Europe, and full luxury in emerging havens.",
  },
  {
    slug: "rent-budget-1500-2500",
    minUsd: 1500,
    maxUsd: 2500,
    title: "$1,500 – $2,500 / month",
    subtitle:
      "Prime coastal living in Europe; elite luxury with private amenities in emerging markets.",
  },
  {
    slug: "rent-budget-2500-plus",
    minUsd: 2500,
    maxUsd: undefined,
    title: "$2,500+ / month",
    subtitle:
      "Global access: premium residences in top world capitals and bespoke coastal retreats worldwide.",
  },
];

export const OPTIONS_BUDGET_PURCHASE: readonly PriceBandOption[] = [
  {
    slug: "purchase-budget-75000-150000",
    minUsd: 75_000,
    maxUsd: 150_000,
    title: "$75,000 – $150,000",
    subtitle:
      "Outright ownership in emerging value havens; village homes or renovation properties in Southern Europe.",
  },
  {
    slug: "purchase-budget-150000-300000",
    minUsd: 150_000,
    maxUsd: 300_000,
    title: "$150,000 – $300,000",
    subtitle:
      "Solid mid-market capital: detached homes in value hubs or quality coastal condos in Southern Europe.",
  },
  {
    slug: "purchase-budget-300000-500000",
    minUsd: 300_000,
    maxUsd: 500_000,
    title: "$300,000 – $500,000",
    subtitle:
      "Substantial real estate capital: prime Mediterranean villas or luxury estates in emerging markets.",
  },
  {
    slug: "purchase-budget-500000-plus",
    minUsd: 500_000,
    maxUsd: undefined,
    title: "$500,000+",
    subtitle:
      "Unrestricted global reach: prime luxury estates worldwide with effortless residency qualification.",
  },
];

export const OPTIONS_VISAS: ReadonlyArray<QuizOption<MatchVisa>> = [
  {
    slug: "retirement",
    title: "Pension or statutory retirement visa",
    subtitle:
      "Qualifying through a government or private pension, social security, or reaching a country's official retirement age.",
  },
  {
    slug: "passive-income",
    title: "Passive income or independent means",
    subtitle:
      "Proving steady monthly income from investments, dividends, rental properties, royalties, or annuities.",
  },
  {
    slug: "savings",
    title: "Liquid savings or bank deposit",
    subtitle:
      "Depositing a lump sum in a local bank account or government-approved bond to secure residency.",
  },
  {
    slug: "investment",
    title: "Real estate or capital investment",
    subtitle:
      "Purchasing qualifying residential property or making a qualifying capital investment to gain residency.",
  },
];

export const OPTIONS_TAX: ReadonlyArray<QuizOption<MatchTax>> = [
  {
    slug: "low",
    title: "Very important — I strongly prefer low tax",
    subtitle:
      "Prioritize zero-tax countries, territorial tax systems, or destinations with flat expat pensioner tax programs.",
  },
  {
    slug: "moderate",
    title: "Important — Tax should be reasonably favourable",
    subtitle:
      "Comfortable with reasonable taxation, provided there are clear double-tax treaties and sensible rates.",
  },
  {
    slug: "flexible",
    title: "Somewhat important — I’ll balance tax against lifestyle",
    subtitle:
      "Open to standard local taxes in exchange for world-class public healthcare, infrastructure, and culture.",
  },
];

export const OPTIONS_PRIORITIES: ReadonlyArray<QuizOption<MatchPriority>> = [
  {
    slug: "cost",
    title: "Affordable cost of living",
    subtitle:
      "Maximize your purchasing power so your retirement savings, pension, or passive income stretch further.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    subtitle:
      "World-class hospitals, accessible specialists, modern emergency care, and affordable health coverage.",
  },
  {
    slug: "safety",
    title: "Safety",
    subtitle:
      "A peaceful, low-crime environment where you can walk freely day or night without personal security worries.",
  },
  {
    slug: "residency",
    title: "Easy residency / visa",
    subtitle:
      "Straightforward visa requirements, low income thresholds, and clear pathways to long-term residency.",
  },
  {
    slug: "climate",
    title: "Climate",
    subtitle:
      "Pleasant year-round weather, abundant sunshine, and outdoor comfort tailored to your preferences.",
  },
  {
    slug: "tax",
    title: "Favourable taxes",
    subtitle:
      "Favorable tax treaties, low or zero tax on foreign pensions, and attractive expat tax regimes.",
  },
  {
    slug: "housing",
    title: "Housing",
    subtitle:
      "Accessible, high-standard rental housing or transparent foreign property ownership frameworks.",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle and location",
    subtitle:
      "Vibrant cultural scenes, scenic natural landscapes, rich culinary traditions, and active community life.",
  },
  {
    slug: "english",
    title: "Language",
    subtitle:
      "Widespread English proficiency or an easy language environment for effortless day-to-day living.",
  },
  {
    slug: "connectivity",
    title: "International connectivity",
    subtitle:
      "Major international airport hubs, direct flight routes back home, and reliable high-speed fiber internet.",
  },
];

export const OPTIONS_PRIORITY_LOWEST: ReadonlyArray<QuizOption<MatchPriority>> =
  [
    {
      slug: "cost",
      title: "Affordable cost of living",
      subtitle:
        "Financially flexible and comfortable with higher living expenses in exchange for world-class amenities or premier locations.",
    },
    {
      slug: "healthcare",
      title: "Healthcare",
      subtitle:
        "In robust health and comfortable with reliable basic clinics, willing to travel for specialized medical care.",
    },
    {
      slug: "safety",
      title: "Safety",
      subtitle:
        "Comfortable with standard urban awareness; open to vibrant, energetic destinations that may have developing safety ratings.",
    },
    {
      slug: "residency",
      title: "Easy residency / visa",
      subtitle:
        "Willing to navigate complex paperwork, higher financial criteria, or hire immigration legal help to secure residency.",
    },
    {
      slug: "climate",
      title: "Climate",
      subtitle:
        "Adaptable to different seasonal weather patterns, whether hot summers, seasonal rain, or cold, snowy winters.",
    },
    {
      slug: "tax",
      title: "Favourable taxes",
      subtitle:
        "Comfortable paying standard local taxes on pensions or income in exchange for exceptional public services and societal stability.",
    },
    {
      slug: "housing",
      title: "Housing",
      subtitle:
        "Flexible about living space and real estate ownership rules, prioritizing lifestyle and location over spacious properties.",
    },
    {
      slug: "lifestyle",
      title: "Lifestyle and location",
      subtitle:
        "Focused on tranquility, practicality, or financial freedom rather than buzzing cultural scenes, nightlife, or luxury dining.",
    },
    {
      slug: "english",
      title: "Language",
      subtitle:
        "Eager or willing to learn a foreign language and adapt to an authentic local linguistic environment.",
    },
    {
      slug: "connectivity",
      title: "International connectivity",
      subtitle:
        "Content with remote, peaceful living; comfortable with multi-leg travel days or connecting flights to visit home.",
    },
  ];

export const OPTIONS_DISQUALIFIERS: ReadonlyArray<
  QuizOption<MatchDisqualifier>
> = [
  {
    slug: "healthcare-bad",
    title: "Substandard or inaccessible healthcare",
    subtitle:
      "Rule out countries with inadequate hospital facilities, long specialist wait times, or unreliable emergency services.",
  },
  {
    slug: "crime-high",
    title: "High crime or personal safety concerns",
    subtitle:
      "Rule out destinations with elevated violent crime, safety concerns, or neighborhood instability.",
  },
  {
    slug: "visa-hard",
    title: "Complex or restrictive visa hurdles",
    subtitle:
      "Rule out places with prohibitive income barriers, heavy bureaucracy, or uncertain renewal rules.",
  },
  {
    slug: "cost-high",
    title: "High or inflated cost of living",
    subtitle:
      "Rule out expensive destinations where rent, dining, utilities, and daily essentials stretch budgets thin.",
  },
  {
    slug: "tax-high",
    title: "Heavy tax burdens on foreign income",
    subtitle:
      "Rule out jurisdictions with aggressive worldwide taxation, high capital gains, or heavy pension taxes.",
  },
  {
    slug: "climate-hot",
    title: "Extreme heat and humidity",
    subtitle:
      "Rule out places with oppressive summer heat, stifling humidity, or year-round tropical swelter.",
  },
  {
    slug: "climate-cold",
    title: "Harsh, freezing winters",
    subtitle:
      "Rule out destinations with prolonged freezing temperatures, heavy snowfall, or short, dark winter days.",
  },
  {
    slug: "english-low",
    title: "Steep language barrier (little English)",
    subtitle:
      "Rule out locations where navigating healthcare, daily commerce, and bureaucracy in English is difficult.",
  },
  {
    slug: "poor-flights",
    title: "Difficult or remote flight connections",
    subtitle:
      "Rule out isolated regions or destinations lacking convenient, direct flight routes back home.",
  },
  {
    slug: "infrastructure-bad",
    title: "Unreliable infrastructure & transport",
    subtitle:
      "Rule out countries with frequent utility outages, poor road quality, or inadequate public transportation.",
  },
];

export function findOptionTitle<Slug extends string>(
  options: ReadonlyArray<QuizOption<Slug>>,
  slug: Slug,
): string {
  return options.find((item) => item.slug === slug)?.title ?? slug;
}
