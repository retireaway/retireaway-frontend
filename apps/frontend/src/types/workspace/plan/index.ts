import type { Task } from "#/types/workspace/task";

export type Plan = {
  readonly id: string;
  readonly country: string;
  readonly name: string;
  readonly tasks: Readonly<Record<string, Task>>;
  readonly createdAt: string;
  readonly updatedAt: string;
};
