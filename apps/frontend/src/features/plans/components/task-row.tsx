import * as Lucide from "lucide-react";
import { Badge, type BadgeProps } from "#/components/ui/badge";
import type { Task } from "#/types/workspace";
import {
  getTaskDeadlineInfo,
  type TaskDeadlineUrgency,
} from "#/utils/task-deadline";

function getDeadlineToneClass(
  urgency: TaskDeadlineUrgency,
  isDone: boolean,
): string {
  if (isDone) {
    return "text-brand-text-lighter";
  }

  if (urgency === "Overdue") {
    return "text-brand-accent";
  }

  if (urgency === "DueSoon") {
    return "text-brand-primary";
  }

  return "text-brand-text-light";
}

export function TaskRow({
  task,
  onSelect,
}: {
  readonly task: Task;
  readonly onSelect: (taskId: string) => void;
}) {
  const isDone = task.status === "Done";
  const deadlineInfo = getTaskDeadlineInfo(task.deadline, task.status);
  const attachmentCount = Object.keys(task.attachments ?? {}).length;
  const badgeVariant: BadgeProps["variant"] =
    task.status === "Active"
      ? "statusActive"
      : task.status === "Done"
        ? "statusDone"
        : "outlinePill";

  return (
    <button
      type="button"
      onClick={() => {
        onSelect(task.id);
      }}
      className="group flex w-full cursor-pointer items-center gap-4 border-b border-brand-base/20 py-4 text-left transition-colors hover:bg-brand-surface/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
    >
      <span
        aria-hidden="true"
        className={`flex size-4 shrink-0 items-center justify-center rounded-full border-[1.5px] ${
          isDone
            ? "border-brand-accent bg-brand-accent text-white"
            : "border-brand-base/40 bg-brand-surface-light"
        }`}
      >
        {isDone && <Lucide.Check className="size-2.5 stroke-[3]" />}
      </span>

      <span
        className={`min-w-0 flex-1 text-sm font-medium tracking-tight ${
          isDone
            ? "text-brand-text-light line-through"
            : "text-brand-text group-hover:text-brand-primary"
        }`}
      >
        {task.name}
      </span>

      {attachmentCount > 0 && (
        <span className="hidden shrink-0 items-center gap-1 font-roboto-mono text-[11px] text-brand-text-light sm:inline-flex">
          <Lucide.Paperclip className="size-3" />
          <span>{attachmentCount}</span>
        </span>
      )}

      {deadlineInfo !== undefined && (
        <span
          className={`hidden shrink-0 items-center gap-1 font-roboto-mono text-[11px] sm:inline-flex ${getDeadlineToneClass(
            deadlineInfo.urgency,
            isDone,
          )}`}
        >
          <Lucide.Calendar className="size-3" />
          <span>{deadlineInfo.relativeLabel}</span>
        </span>
      )}

      <Badge variant={badgeVariant} className="shrink-0">
        {task.status}
      </Badge>

      <Lucide.ChevronRight className="size-4 shrink-0 text-brand-text-lighter transition-transform group-hover:translate-x-0.5 group-hover:text-brand-text-muted" />
    </button>
  );
}
