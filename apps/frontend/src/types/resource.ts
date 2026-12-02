export type ResourceT = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly image: string;
  readonly author: string;
  readonly platform: string;
  readonly date: string;
  readonly tags: readonly string[];
  readonly target: {
    readonly id: string;
    readonly type: "Country" | "Specialist";
  };
};

export type Resource = ResourceT;
