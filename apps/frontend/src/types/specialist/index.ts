export type SpecialistT = {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly country: string;
  readonly description: string;
  readonly coverImage: string;
  readonly url: string;
  readonly telephone: string;
  readonly location: string;
  readonly logo: string;
  readonly partnered: boolean;
  readonly languages: readonly string[];
  readonly tags: readonly string[];
  readonly overview: {
    readonly contents: Readonly<
      Array<{
        readonly title: string;
        readonly body: string;
      }>
    >;
  };
};
