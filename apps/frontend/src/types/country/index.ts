export type CountryT = {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly region: string;
  readonly subregion: string;
  readonly climate: string;
  readonly expenditure: {
    readonly single: number;
    readonly couple: number;
  };
  readonly inflationRate: number;
  readonly lifeExpectancy: number;
  readonly populationDensity: string;
  readonly retirementCommunity: string;
  readonly englishUsage: string;
  readonly ratings: Record<
    string,
    {
      readonly label: string;
      readonly grade: string;
    }
  >;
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
