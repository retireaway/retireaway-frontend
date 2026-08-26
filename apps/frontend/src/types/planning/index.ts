export type PlanTaskItemT = {
  readonly title: string;
  readonly description: string;
};

export type CountryPlanTasksT = {
  readonly country: {
    readonly id: string;
    readonly slug: string;
    readonly name: string;
  };
  readonly tasks: readonly PlanTaskItemT[];
};
