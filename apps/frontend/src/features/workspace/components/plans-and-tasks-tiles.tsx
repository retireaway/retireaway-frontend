import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { BentoGrid } from "#/components/ui/bento-grid";
import { buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { ProgressBar } from "#/components/ui/progress-bar";
import { Eyebrow } from "#/components/ui/typography";
import {
  WORKSPACE_PLANS_PREVIEW_COUNT_MAX,
  WORKSPACE_TASKS_PREVIEW_COUNT_MAX,
} from "#/config/constants";
import { paths } from "#/config/paths";
import { findCountryById } from "#/data/catalog";
import type { Plan, Task } from "#/types/workspace";
import {
  getActivePlanStage,
  sortByCreatedAtDescending,
} from "#/utils/plan-stages";

function PlanPreviewRow({ plan }: { readonly plan: Plan }) {
  const country = Option.getOrUndefined(findCountryById(plan.country));
  const tasks = Object.values(plan.tasks);
  const doneCount = tasks.filter((item) => item.status === "Done").length;
  const totalCount = tasks.length;
  const completionPercent =
    totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);
  const activeStage = getActivePlanStage(plan);

  return (
    <li>
      <Wouter.Link
        href={paths.plans.getHref({ planId: plan.id })}
        className="group block py-3.5 transition-colors hover:bg-brand-surface/40"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {country !== undefined && (
              <Flag code={country.code} label={country.name} size="sm" />
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-brand-text group-hover:text-brand-primary">
                {plan.name}
              </p>
              <p className="font-roboto-mono text-[10px] text-brand-text-light">
                {country?.name ?? "Destination"} · Stage: {activeStage}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right font-roboto-mono">
            <span className="block text-xs font-medium text-brand-text">
              {completionPercent}%
            </span>
            <span className="block text-[10px] text-brand-text-light">
              {doneCount}/{totalCount}
            </span>
          </div>
        </div>

        <ProgressBar percent={completionPercent} className="mt-2.5" />
      </Wouter.Link>
    </li>
  );
}

export function PlansBentoTile({ plans }: { readonly plans: readonly Plan[] }) {
  const previewPlans = [...plans]
    .toSorted(sortByCreatedAtDescending)
    .slice(0, WORKSPACE_PLANS_PREVIEW_COUNT_MAX);

  return (
    <BentoGrid.Tile>
      <BentoGrid.TileHeader>
        <div>
          <Eyebrow>Plans · {plans.length}</Eyebrow>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Active Retirement Plans
          </h2>
        </div>
        <div className="flex items-center gap-3 font-roboto-mono text-[11px]">
          <Wouter.Link
            href={paths.plans.getHref({ openCreateEmpty: true })}
            className="inline-flex items-center gap-1 text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <Lucide.Plus className="size-3" />
            New
          </Wouter.Link>
          <Wouter.Link
            href={paths.plans.getHref()}
            className="text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
          >
            All plans
          </Wouter.Link>
        </div>
      </BentoGrid.TileHeader>

      {previewPlans.length === 0 ? (
        <div className="mt-5 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            No retirement plans yet. Pick a destination to seed a 4-stage
            checklist covering visas, finances, relocation, and settlement.
          </p>
          <Wouter.Link
            href={paths.plans.getHref({ openCreateEmpty: true })}
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            <Lucide.Plus className="size-3.5" />
            Create first plan
          </Wouter.Link>
        </div>
      ) : (
        <ul className="mt-4 flex flex-1 flex-col divide-y divide-brand-base/15 border-t border-brand-base/15">
          {previewPlans.map((plan) => (
            <PlanPreviewRow key={plan.id} plan={plan} />
          ))}
        </ul>
      )}
    </BentoGrid.Tile>
  );
}

function computePriorityRank(priority: Task["priority"]): number {
  switch (priority) {
    case "High": {
      return 3;
    }

    case "Moderate": {
      return 2;
    }

    case "Low": {
      return 1;
    }
  }
}

function computeStatusRank(status: Task["status"]): number {
  switch (status) {
    case "Active": {
      return 3;
    }

    case "Todo": {
      return 2;
    }

    case "Done": {
      return 1;
    }
  }
}

type PlanTaskEntry = {
  readonly plan: Plan;
  readonly task: Task;
};

function compareOpenTaskEntries(
  first: PlanTaskEntry,
  second: PlanTaskEntry,
): number {
  const statusDelta =
    computeStatusRank(second.task.status) -
    computeStatusRank(first.task.status);
  if (statusDelta !== 0) {
    return statusDelta;
  }

  const priorityDelta =
    computePriorityRank(second.task.priority) -
    computePriorityRank(first.task.priority);
  return priorityDelta === 0
    ? first.task.name.localeCompare(second.task.name)
    : priorityDelta;
}

function summarizeWorkspaceTasks(plans: readonly Plan[]): {
  readonly totalCount: number;
  readonly previewEntries: readonly PlanTaskEntry[];
  readonly activeCount: number;
  readonly todoCount: number;
  readonly doneCount: number;
} {
  const allEntries: PlanTaskEntry[] = [];
  for (const plan of plans) {
    for (const task of Object.values(plan.tasks)) {
      allEntries.push({ plan, task });
    }
  }

  const previewEntries = allEntries
    .filter((entry) => entry.task.status !== "Done")
    .toSorted(compareOpenTaskEntries)
    .slice(0, WORKSPACE_TASKS_PREVIEW_COUNT_MAX);

  return {
    totalCount: allEntries.length,
    previewEntries,
    activeCount: allEntries.filter((entry) => entry.task.status === "Active")
      .length,
    todoCount: allEntries.filter((entry) => entry.task.status === "Todo")
      .length,
    doneCount: allEntries.filter((entry) => entry.task.status === "Done")
      .length,
  };
}

function TaskPreviewRow({ plan, task }: PlanTaskEntry) {
  return (
    <li>
      <Wouter.Link
        href={paths.plans.getHref({ planId: plan.id, taskId: task.id })}
        className="group flex items-start justify-between gap-3 py-2.5 transition-colors hover:bg-brand-surface/40"
      >
        <div className="flex min-w-0 items-start gap-2.5">
          <span
            className={`mt-1.5 size-2 shrink-0 rounded-full ${
              task.status === "Active"
                ? "bg-brand-primary"
                : "border border-brand-base/40 bg-transparent"
            }`}
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-brand-text group-hover:text-brand-primary">
              {task.name}
            </p>
            <p className="mt-0.5 truncate font-roboto-mono text-[10px] text-brand-text-light">
              {plan.name} · {task.stage}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 font-roboto-mono text-[10px] ${
            task.priority === "High"
              ? "text-brand-accent"
              : "text-brand-text-light"
          }`}
        >
          {task.status === "Active" ? "Active" : task.priority}
        </span>
      </Wouter.Link>
    </li>
  );
}

export function TasksBentoTile({ plans }: { readonly plans: readonly Plan[] }) {
  const { totalCount, previewEntries, activeCount, todoCount, doneCount } =
    React.useMemo(() => summarizeWorkspaceTasks(plans), [plans]);

  return (
    <BentoGrid.Tile>
      <BentoGrid.TileHeader>
        <div>
          <Eyebrow>Tasks · {activeCount} active</Eyebrow>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Up Next
          </h2>
        </div>
        <Wouter.Link
          href={paths.plans.getHref()}
          className="font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          Open plans
        </Wouter.Link>
      </BentoGrid.TileHeader>

      {previewEntries.length === 0 ? (
        <div className="mt-5 flex flex-1 items-center border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            {totalCount === 0
              ? "Tasks from your retirement plans will surface here by status and priority."
              : "All current tasks are marked done. Add a new task or start another plan."}
          </p>
        </div>
      ) : (
        <ul className="mt-4 flex flex-1 flex-col divide-y divide-brand-base/15 border-t border-brand-base/15">
          {previewEntries.map(({ plan, task }) => (
            <TaskPreviewRow
              key={`${plan.id}-${task.id}`}
              plan={plan}
              task={task}
            />
          ))}
        </ul>
      )}

      <MetricGrid.Root className="mt-4 grid-cols-3 divide-x divide-dashed divide-brand-base/25">
        <MetricGrid.Cell className="px-2.5 py-2">
          <MetricGrid.Label>Active</MetricGrid.Label>
          <MetricGrid.Value className="text-brand-primary">
            {activeCount}
          </MetricGrid.Value>
        </MetricGrid.Cell>
        <MetricGrid.Cell className="px-2.5 py-2">
          <MetricGrid.Label>Todo</MetricGrid.Label>
          <MetricGrid.Value>{todoCount}</MetricGrid.Value>
        </MetricGrid.Cell>
        <MetricGrid.Cell className="px-2.5 py-2">
          <MetricGrid.Label>Done</MetricGrid.Label>
          <MetricGrid.Value className="text-brand-text-muted">
            {doneCount}
          </MetricGrid.Value>
        </MetricGrid.Cell>
      </MetricGrid.Root>
    </BentoGrid.Tile>
  );
}
