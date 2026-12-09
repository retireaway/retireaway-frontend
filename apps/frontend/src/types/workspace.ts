export type TaskStage = "Define" | "Prepare" | "Move" | "Settle";

export type TaskStatus = "Todo" | "Active" | "Done";

export type TaskPriority = "Low" | "Moderate" | "High";

export type TaskCategory =
  | "Finances"
  | "Healthcare"
  | "Immigration & Visa"
  | "Housing"
  | "Relocation"
  | "Lifestyle & Planning";

export type AttachmentLink = {
  readonly label: string;
  readonly url: string;
};

export type TaskAttachment = {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly tags: readonly string[];
  readonly links: readonly AttachmentLink[];
  readonly createdAt: string;
  readonly updatedAt: string;
};

export type Task = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly stage: TaskStage;
  readonly status: TaskStatus;
  readonly priority: TaskPriority;
  readonly category?: TaskCategory | undefined;
  readonly deadline?: string | undefined;
  readonly attachments?: Readonly<Record<string, TaskAttachment>> | undefined;
  readonly specialists: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
};

export type TaskDefault = Omit<
  Task,
  "id" | "status" | "deadline" | "attachments" | "createdAt" | "updatedAt"
>;

export type Plan = {
  readonly id: string;
  readonly country: string;
  readonly name: string;
  readonly tasks: Readonly<Record<string, Task>>;
  readonly createdAt: string;
  readonly updatedAt: string;
};
