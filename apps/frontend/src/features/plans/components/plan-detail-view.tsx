import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { Flag } from "#/components/ui/flag";
import { PageTitle } from "#/components/ui/typography";
import { findCountryById, resolveTaskCategory } from "#/data/catalog";
import { TaskRow } from "#/features/plans/components/task-row";
import type { Plan, Task, TaskCategory, TaskStage } from "#/types/workspace";
import { PLAN_STAGES, type StageMetadata } from "#/utils/plan-stages";
import { TASK_CATEGORIES } from "#/utils/task-categories";
import { compareTasksByUrgency } from "#/utils/task-deadline";

function PlanStagePreviewHeader({
  stage,
  taskCount,
  hasMoreTasks,
  onCreateTask,
  onOpenStage,
}: {
  readonly stage: StageMetadata;
  readonly taskCount: number;
  readonly hasMoreTasks: boolean;
  readonly onCreateTask: (stage: TaskStage) => void;
  readonly onOpenStage: (stage: TaskStage) => void;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-0.5">
      <div className="flex items-center gap-2.5">
        <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
          {stage.name}
        </h2>
        <span className="font-roboto-mono text-[10px] text-brand-text-light">
          ({taskCount})
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs font-medium text-brand-text-muted">
        <button
          type="button"
          onClick={() => {
            onCreateTask(stage.id);
          }}
          className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-brand-text"
        >
          <Lucide.Plus className="size-3" />
          Add task
        </button>

        {hasMoreTasks && (
          <>
            <span aria-hidden="true" className="text-brand-text-lighter">
              ·
            </span>
            <button
              type="button"
              onClick={() => {
                onOpenStage(stage.id);
              }}
              className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-brand-text"
            >
              <Lucide.Maximize2 className="size-3" />
              All tasks
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function PlanStagePreviewSection({
  stage,
  tasks,
  onCreateTask,
  onOpenStage,
  onOpenTask,
}: {
  readonly stage: StageMetadata;
  readonly tasks: readonly Task[];
  readonly onCreateTask: (stage: TaskStage) => void;
  readonly onOpenStage: (stage: TaskStage) => void;
  readonly onOpenTask: (taskId: string) => void;
}) {
  const stageTasks = tasks
    .filter((task) => task.stage === stage.id)
    .toSorted(compareTasksByUrgency);
  const previewTasks = stageTasks.slice(0, 3);
  const hasMoreTasks = stageTasks.length > 3;

  return (
    <section>
      <PlanStagePreviewHeader
        stage={stage}
        taskCount={stageTasks.length}
        hasMoreTasks={hasMoreTasks}
        onCreateTask={onCreateTask}
        onOpenStage={onOpenStage}
      />

      {previewTasks.length === 0 ? (
        <div className="border-t border-b border-dashed border-brand-base/20 py-4 font-roboto-mono text-xs text-brand-text-light">
          No tasks in {stage.name}.
        </div>
      ) : (
        <div className="flex flex-col">
          {previewTasks.map((task) => (
            <TaskRow key={task.id} task={task} onSelect={onOpenTask} />
          ))}
        </div>
      )}
    </section>
  );
}

function PlanDeleteControl({
  isBusy,
  onDeletePlan,
}: {
  readonly isBusy: boolean;
  readonly onDeletePlan: () => void;
}) {
  const [isConfirmingDelete, setIsConfirmingDelete] = React.useState(false);

  if (isConfirmingDelete) {
    return (
      <span className="inline-flex items-center gap-2">
        <span className="text-brand-accent">Delete plan?</span>
        <Button
          variant="inlineDanger"
          disabled={isBusy}
          onClick={onDeletePlan}
          className="font-semibold text-brand-accent"
        >
          Confirm
        </Button>
        <Button
          variant="inlineMuted"
          disabled={isBusy}
          onClick={() => {
            setIsConfirmingDelete(false);
          }}
        >
          Cancel
        </Button>
      </span>
    );
  }

  return (
    <Button
      variant="inlineDanger"
      disabled={isBusy}
      onClick={() => {
        setIsConfirmingDelete(true);
      }}
    >
      <Lucide.Trash2 className="size-3.5" />
      Delete
    </Button>
  );
}

function PlanDetailMetaBar({
  countryId,
  isBusy,
  onEditPlan,
  onDeletePlan,
}: {
  readonly countryId: string;
  readonly isBusy: boolean;
  readonly onEditPlan: () => void;
  readonly onDeletePlan: () => void;
}) {
  const country = Option.getOrUndefined(findCountryById(countryId));

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3 font-roboto-mono text-xs text-brand-text-muted">
      {country !== undefined && (
        <>
          <span className="inline-flex items-center gap-2">
            <Flag
              code={country.code}
              label={country.name}
              shape="rect"
              size="sm"
            />
            <span>{country.name}</span>
          </span>
          <span aria-hidden="true" className="text-brand-text-lighter">
            ·
          </span>
        </>
      )}

      <Button variant="inlineMuted" disabled={isBusy} onClick={onEditPlan}>
        <Lucide.FilePenLine className="size-3.5" />
        Edit
      </Button>

      <span aria-hidden="true" className="text-brand-text-lighter">
        ·
      </span>

      <PlanDeleteControl isBusy={isBusy} onDeletePlan={onDeletePlan} />
    </div>
  );
}

function PlanCategoryChips({
  tasks,
  onOpenCategory,
}: {
  readonly tasks: readonly Task[];
  readonly onOpenCategory: (category: TaskCategory) => void;
}) {
  return (
    <div
      aria-label="Filter tasks by category"
      className="mt-5 flex flex-wrap items-center gap-2 border-t border-dashed border-brand-base/25 pt-4"
    >
      {TASK_CATEGORIES.map((category) => {
        const count = tasks.filter(
          (task) => resolveTaskCategory(task) === category.id,
        ).length;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => {
              onOpenCategory(category.id);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3 py-1.5 font-roboto-mono text-[11px] text-brand-text-muted transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <span>{category.name}</span>
            <span className="text-[10px] text-brand-text-light">{count}</span>
          </button>
        );
      })}
    </div>
  );
}

export function PlanDetailView({
  plan,
  isBusy,
  errorMessage,
  onEditPlan,
  onDeletePlan,
  onOpenStage,
  onOpenCategory,
  onCreateTask,
  onOpenTask,
}: {
  readonly plan: Plan;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onEditPlan: () => void;
  readonly onDeletePlan: () => void;
  readonly onOpenStage: (stage: TaskStage) => void;
  readonly onOpenCategory: (category: TaskCategory) => void;
  readonly onCreateTask: (stage: TaskStage) => void;
  readonly onOpenTask: (taskId: string) => void;
}) {
  const allTasks = Object.values(plan.tasks);

  return (
    <div>
      <PageTitle>{plan.name}</PageTitle>

      <PlanDetailMetaBar
        countryId={plan.country}
        isBusy={isBusy}
        onEditPlan={onEditPlan}
        onDeletePlan={onDeletePlan}
      />

      <PlanCategoryChips tasks={allTasks} onOpenCategory={onOpenCategory} />

      {errorMessage !== undefined && (
        <Callout variant="error" className="mt-4">
          {errorMessage}
        </Callout>
      )}

      <div className="mt-10 flex flex-col gap-12">
        {PLAN_STAGES.map((stage) => (
          <PlanStagePreviewSection
            key={stage.id}
            stage={stage}
            tasks={allTasks}
            onCreateTask={onCreateTask}
            onOpenStage={onOpenStage}
            onOpenTask={onOpenTask}
          />
        ))}
      </div>
    </div>
  );
}
