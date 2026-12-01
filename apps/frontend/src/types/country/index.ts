export type CountryT = {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly code: string;
  readonly description: string;
  readonly region: string;
  readonly tags: readonly string[];
  readonly subregion: string;
  readonly climate: string;
  readonly expenditure: {
    readonly single: number;
    readonly couple: number;
  };
  readonly inflationRate: number;
  readonly lifeExpectancy: number;
  readonly lifeExpectancyAfter65: number;
  readonly populationDensity: string;
  readonly retirementCommunity: string;
  readonly englishUsage: string;
  readonly grade?: string;
  readonly crowds?: string;
  readonly internationalLiving?: boolean;
  readonly ratings: Readonly<Record<RatingKey, RatingValue>>;
  readonly pros: Readonly<
    Array<{
      readonly title: string;
      readonly description: string;
    }>
  >;
  readonly cons: Readonly<
    Array<{
      readonly title: string;
      readonly description: string;
    }>
  >;
  readonly cities: Readonly<
    Array<{
      readonly name: string;
      readonly description: string;
    }>
  >;

  // Raw dataset metrics (optional for backward compatibility)
  readonly costOfLivingIndex?: number;
  readonly groceriesIndex?: number;
  readonly restaurantIndex?: number;
  readonly safetyIndex?: number;
  readonly crimeIndex?: number;
  readonly healthcareIndex?: number;
  readonly lifeExpectancyAt65?: number;
  readonly healthExpenditurePerCapita?: number;
  readonly fragileStatesIndex?: number;
  readonly corruptionPerceptionsIndex?: number;
  readonly englishProficiencyIndex?: number | null;
  readonly expatCommunitySize?: number;
  readonly population?: number;
  readonly averageTemperature?: number;
  readonly maxTemperature?: number;
  readonly minTemperature?: number;
  readonly monthlyCostExcludingRent?: {
    readonly single: number;
    readonly familyOfFour: number;
  };
  readonly propertyRentMin?: number | null;
  readonly propertyRentMax?: number | null;
  readonly propertyPurchaseMin?: number | null;
  readonly propertyPurchaseMax?: number | null;
  readonly visaEasinessCategory?: string;
  readonly visas?: ReadonlyArray<{
    readonly name: string;
    readonly duration: string;
    readonly requirements?: readonly string[];
    readonly description: string;
  }>;
  readonly languages?: Readonly<{
    readonly official: readonly string[];
    readonly demographics?: Readonly<Record<string, number>>;
    readonly description?: string;
  }>;
  readonly religion?: Readonly<Record<string, number>>;
  readonly taxRates?: Readonly<{
    readonly personalIncomeTax?: string;
    readonly propertyTax?: string;
    readonly propertyTransferTax?: string;
    readonly vat?: string;
    readonly capitalGainsTax?: string;
    readonly description?: string;
  }>;
};

export type RatingValue = Readonly<{
  label: string;
  grade: string;
}>;

export type RatingKey =
  | "affordability"
  | "healthcareQuality"
  | "personalSafety"
  | "politicalStability"
  | "visaEase"
  | "taxEnvironment"
  | "infrastructure"
  | "weatherComfort"
  | "healthcareCost"
  | "economy";
