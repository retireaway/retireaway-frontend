import type { Plan, Task, TaskStage } from "#/types/workspace";

export type StageMetadata = {
  readonly id: TaskStage;
  readonly name: string;
  readonly description: string;
};

export const PLAN_STAGES: readonly StageMetadata[] = [
  {
    id: "Define",
    name: "Define",
    description: "Explore your retirement options",
  },
  {
    id: "Prepare",
    name: "Prepare",
    description: "Plan your retirement",
  },
  {
    id: "Move",
    name: "Move",
    description: "Make your retirement happen",
  },
  {
    id: "Settle",
    name: "Settle",
    description: "Build your new life",
  },
];

export function getStageMetadata(stage: TaskStage): StageMetadata {
  const matched = PLAN_STAGES.find((item) => item.id === stage);
  return matched ?? PLAN_STAGES[0]!;
}

export function sortByCreatedAtDescending(
  first: { readonly createdAt: string },
  second: { readonly createdAt: string },
): number {
  return second.createdAt.localeCompare(first.createdAt);
}

export function getActivePlanStage(plan: Plan): TaskStage {
  const tasks = Object.values(plan.tasks);
  for (const stage of PLAN_STAGES) {
    const hasOpenStageTask = tasks.some(
      (task: Task) => task.stage === stage.id && task.status !== "Done",
    );
    if (hasOpenStageTask) {
      return stage.id;
    }
  }

  return "Settle";
}
