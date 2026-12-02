export type TaskStage = "Define" | "Prepare" | "Move" | "Settle";

export type TaskStatus = "Todo" | "Active" | "Done";

export type TaskPriority = "Low" | "Moderate" | "High";

export type Task = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly stage: TaskStage;
  readonly status: TaskStatus;
  readonly priority: TaskPriority;
  readonly specialists: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
};

export type TaskDefault = Omit<
  Task,
  "id" | "status" | "createdAt" | "updatedAt"
>;

export type Plan = {
  readonly id: string;
  readonly country: string;
  readonly name: string;
  readonly tasks: Readonly<Record<string, Task>>;
  readonly createdAt: string;
  readonly updatedAt: string;
};
