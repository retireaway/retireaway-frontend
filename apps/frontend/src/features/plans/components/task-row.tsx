import * as Lucide from "lucide-react";
import { Badge, type BadgeProps } from "#/components/ui/badge";
import type { Task } from "#/types/workspace";

export function TaskRow({
  task,
  onSelect,
}: {
  readonly task: Task;
  readonly onSelect: (taskId: string) => void;
}) {
  const isDone = task.status === "Done";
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

      <Badge variant={badgeVariant} className="shrink-0">
        {task.status}
      </Badge>

      <Lucide.ChevronRight className="size-4 shrink-0 text-brand-text-lighter transition-transform group-hover:translate-x-0.5 group-hover:text-brand-text-muted" />
    </button>
  );
}
