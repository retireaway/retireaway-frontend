export type ResourceT = {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly image: string;
  readonly author: string;
  readonly platform: string;
  readonly date: string;
  readonly tags: readonly string[];
  readonly countries: readonly string[];
  readonly specialists: readonly string[];
};
