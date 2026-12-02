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
  readonly grade?: string | undefined;
  readonly crowds?: string | undefined;
  readonly internationalLiving?: boolean | undefined;
  readonly ratings: Readonly<Record<RatingKey, RatingValue>>;
  readonly pros: ReadonlyArray<{
    readonly title: string;
    readonly description: string;
  }>;
  readonly cons: ReadonlyArray<{
    readonly title: string;
    readonly description: string;
  }>;
  readonly cities: ReadonlyArray<{
    readonly name: string;
    readonly description: string;
  }>;
  readonly costOfLivingIndex?: number | undefined;
  readonly groceriesIndex?: number | undefined;
  readonly restaurantIndex?: number | undefined;
  readonly safetyIndex?: number | undefined;
  readonly crimeIndex?: number | undefined;
  readonly healthcareIndex?: number | undefined;
  readonly lifeExpectancyAt65?: number | undefined;
  readonly healthExpenditurePerCapita?: number | undefined;
  readonly fragileStatesIndex?: number | undefined;
  readonly corruptionPerceptionsIndex?: number | undefined;
  readonly englishProficiencyIndex?: number | null | undefined;
  readonly expatCommunitySize?: number | undefined;
  readonly population?: number | undefined;
  readonly averageTemperature?: number | undefined;
  readonly maxTemperature?: number | undefined;
  readonly minTemperature?: number | undefined;
  readonly monthlyCostExcludingRent?:
    | {
        readonly single: number;
        readonly familyOfFour: number;
      }
    | undefined;
  readonly propertyRentMin?: number | null | undefined;
  readonly propertyRentMax?: number | null | undefined;
  readonly propertyPurchaseMin?: number | null | undefined;
  readonly propertyPurchaseMax?: number | null | undefined;
  readonly visaEasinessCategory?: string | undefined;
  readonly visas?:
    | ReadonlyArray<{
        readonly name: string;
        readonly duration: string;
        readonly requirements?: readonly string[] | undefined;
        readonly description: string;
      }>
    | undefined;
  readonly languages?:
    | Readonly<{
        readonly official: readonly string[];
        readonly demographics?: Readonly<Record<string, number>> | undefined;
        readonly description?: string | undefined;
      }>
    | undefined;
  readonly religion?: Readonly<Record<string, number>> | undefined;
  readonly taxRates?:
    | Readonly<{
        readonly personalIncomeTax?: string | undefined;
        readonly propertyTax?: string | undefined;
        readonly propertyTransferTax?: string | undefined;
        readonly vat?: string | undefined;
        readonly capitalGainsTax?: string | undefined;
        readonly description?: string | undefined;
      }>
    | undefined;
};

export type Country = CountryT;
