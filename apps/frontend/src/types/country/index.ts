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
  readonly similarCountries: readonly string[];
  readonly inflationRate: number;
  readonly lifeExpectancy: number;
  readonly lifeExpectancyAfter65: number;
  readonly populationDensity: string;
  readonly retirementCommunity: string;
  readonly englishUsage: string;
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
