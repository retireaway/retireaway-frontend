import type * as Effect from "effect/Effect";
import * as Result from "effect/Result";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { buildDefaultTasksForCountrySlug } from "#/data/catalog";
import { PlanDetailView } from "#/features/plans/components/plan-detail-view";
import {
  PlanCreateForm,
  PlanEditForm,
} from "#/features/plans/components/plan-forms";
import { PlansListView } from "#/features/plans/components/plans-list-view";
import { StageTasksView } from "#/features/plans/components/stage-tasks-view";
import { TaskDetailView } from "#/features/plans/components/task-detail-view";
import { TaskForm } from "#/features/plans/components/task-form";
import {
  createPlanEffect,
  createTaskEffect,
  removePlanEffect,
  removeTaskEffect,
  updatePlanEffect,
  updateTaskEffect,
} from "#/lib/api/profile-service";
import { type AppServices, runAppEffect } from "#/lib/runtime";
import type { ProfileError } from "#/types/errors";
import type { Profile } from "#/types/profile";
import type { Plan, Task, TaskStage } from "#/types/workspace";
import { getStageMetadata } from "#/utils/plan-stages";

type PlansViewState =
  | { readonly tag: "Plans" }
  | {
      readonly tag: "PlanCreate";
      readonly initialCountrySlug?: string | undefined;
    }
  | { readonly tag: "Plan"; readonly planId: string }
  | { readonly tag: "PlanEdit"; readonly planId: string }
  | { readonly tag: "Stage"; readonly planId: string; readonly stage: TaskStage }
  | { readonly tag: "Task"; readonly planId: string; readonly taskId: string }
  | {
      readonly tag: "TaskCreate";
      readonly planId: string;
      readonly stage: TaskStage;
    }
  | {
      readonly tag: "TaskEdit";
      readonly planId: string;
      readonly taskId: string;
    };

type PlanScopedViewState = Exclude<
  PlansViewState,
  { readonly tag: "Plans" | "PlanCreate" }
>;

function buildTaskScopedBreadcrumbs(
  view: Extract<PlanScopedViewState, { readonly tag: "Task" | "TaskEdit" }>,
  plan: Plan,
  onNavigate: (next: PlansViewState) => void,
): readonly FrameCrumb[] {
  const plansCrumb: FrameCrumb = {
    label: "Plans",
    onClick() {
      onNavigate({ tag: "Plans" });
    },
  };
  const task = plan.tasks[view.taskId];
  if (task === undefined) {
    return [plansCrumb, { label: plan.name }];
  }

  const planCrumb: FrameCrumb = {
    label: plan.name,
    onClick() {
      onNavigate({ tag: "Plan", planId: plan.id });
    },
  };
  const stageCrumb: FrameCrumb = {
    label: getStageMetadata(task.stage).name,
    onClick() {
      onNavigate({ tag: "Stage", planId: plan.id, stage: task.stage });
    },
  };
  if (view.tag === "Task") {
    return [plansCrumb, planCrumb, stageCrumb, { label: task.name }];
  }

  return [
    plansCrumb,
    planCrumb,
    stageCrumb,
    {
      label: task.name,
      onClick() {
        onNavigate({ tag: "Task", planId: plan.id, taskId: task.id });
      },
    },
    { label: "Edit" },
  ];
}

function buildScopedBreadcrumbs(
  view: PlanScopedViewState,
  plan: Plan,
  onNavigate: (next: PlansViewState) => void,
): readonly FrameCrumb[] {
  const plansCrumb: FrameCrumb = {
    label: "Plans",
    onClick() {
      onNavigate({ tag: "Plans" });
    },
  };
  const planCrumb: FrameCrumb = {
    label: plan.name,
    onClick() {
      onNavigate({ tag: "Plan", planId: plan.id });
    },
  };

  switch (view.tag) {
    case "Plan": {
      return [plansCrumb, { label: plan.name }];
    }

    case "PlanEdit": {
      return [plansCrumb, planCrumb, { label: "Edit" }];
    }

    case "Stage": {
      return [
        plansCrumb,
        planCrumb,
        { label: getStageMetadata(view.stage).name },
      ];
    }

    case "TaskCreate": {
      return [
        plansCrumb,
        planCrumb,
        {
          label: getStageMetadata(view.stage).name,
          onClick() {
            onNavigate({ tag: "Stage", planId: plan.id, stage: view.stage });
          },
        },
        { label: "Create" },
      ];
    }

    case "Task":
    case "TaskEdit": {
      return buildTaskScopedBreadcrumbs(view, plan, onNavigate);
    }
  }
}

function buildPlansBreadcrumbs(
  view: PlansViewState,
  profile: Profile,
  onNavigate: (next: PlansViewState) => void,
): readonly FrameCrumb[] {
  if (view.tag === "Plans") {
    return [{ label: "Plans" }];
  }

  if (view.tag === "PlanCreate") {
    return [
      {
        label: "Plans",
        onClick() {
          onNavigate({ tag: "Plans" });
        },
      },
      { label: "Create" },
    ];
  }

  const plan = profile.plans[view.planId];
  return plan === undefined
    ? [{ label: "Plans" }]
    : buildScopedBreadcrumbs(view, plan, onNavigate);
}

type ExecuteMutationFn = <A>(
  program: Effect.Effect<A, ProfileError, AppServices>,
  onSuccess: (value: A) => void,
) => void;

function advanceTaskStatus(
  uid: string,
  planId: string,
  task: Task,
  executeMutation: ExecuteMutationFn,
): void {
  if (task.status === "Done") {
    return;
  }

  const nextStatus = task.status === "Todo" ? "Active" : "Done";
  executeMutation(
    updateTaskEffect(uid, planId, task.id, { status: nextStatus }),
    () => undefined,
  );
}

type ExistingTaskViewProps = {
  readonly uid: string;
  readonly planId: string;
  readonly task: Task;
  readonly mode: "detail" | "edit";
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
};

function ExistingTaskView({
  uid,
  planId,
  task,
  mode,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
}: ExistingTaskViewProps): React.JSX.Element {
  if (mode === "detail") {
    return (
      <TaskDetailView
        task={task}
        isBusy={isBusy}
        errorMessage={errorMessage}
        onEdit={() => {
          onNavigate({ tag: "TaskEdit", planId, taskId: task.id });
        }}
        onDelete={() => {
          executeMutation(removeTaskEffect(uid, planId, task.id), () => {
            onNavigate({ tag: "Stage", planId, stage: task.stage });
          });
        }}
        onAdvanceStatus={() => {
          advanceTaskStatus(uid, planId, task, executeMutation);
        }}
      />
    );
  }

  return (
    <TaskForm
      mode="edit"
      stage={task.stage}
      initialName={task.name}
      initialDescription={task.description}
      initialPriority={task.priority}
      isBusy={isBusy}
      serverErrorMessage={errorMessage}
      onCancel={() => {
        onNavigate({ tag: "Task", planId, taskId: task.id });
      }}
      onSubmit={({ name, description, priority }) => {
        executeMutation(
          updateTaskEffect(uid, planId, task.id, {
            name,
            description,
            priority,
          }),
          () => {
            onNavigate({ tag: "Task", planId, taskId: task.id });
          },
        );
      }}
    />
  );
}

type PlanTaskViewsProps = {
  readonly uid: string;
  readonly plan: Plan;
  readonly view: Extract<
    PlanScopedViewState,
    { readonly tag: "TaskCreate" | "Task" | "TaskEdit" }
  >;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
  readonly fallback: React.JSX.Element;
};

function PlanTaskViews({
  uid,
  plan,
  view,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
  fallback,
}: PlanTaskViewsProps): React.JSX.Element {
  if (view.tag === "TaskCreate") {
    return (
      <TaskForm
        mode="create"
        stage={view.stage}
        isBusy={isBusy}
        serverErrorMessage={errorMessage}
        onCancel={() => {
          onNavigate({ tag: "Stage", planId: plan.id, stage: view.stage });
        }}
        onSubmit={({ name, description, priority }) => {
          executeMutation(
            createTaskEffect(uid, plan.id, {
              name,
              description,
              stage: view.stage,
              priority,
            }),
            (created) => {
              onNavigate({ tag: "Task", planId: plan.id, taskId: created.id });
            },
          );
        }}
      />
    );
  }

  const task = plan.tasks[view.taskId];
  if (task === undefined) {
    return fallback;
  }

  return (
    <ExistingTaskView
      uid={uid}
      planId={plan.id}
      task={task}
      mode={view.tag === "Task" ? "detail" : "edit"}
      isBusy={isBusy}
      errorMessage={errorMessage}
      onNavigate={onNavigate}
      executeMutation={executeMutation}
    />
  );
}

type PlanRecordViewProps = {
  readonly uid: string;
  readonly plan: Plan;
  readonly mode: "detail" | "edit";
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
};

function PlanRecordView({
  uid,
  plan,
  mode,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
}: PlanRecordViewProps): React.JSX.Element {
  if (mode === "detail") {
    return (
      <PlanDetailView
        plan={plan}
        isBusy={isBusy}
        errorMessage={errorMessage}
        onEditPlan={() => {
          onNavigate({ tag: "PlanEdit", planId: plan.id });
        }}
        onDeletePlan={() => {
          executeMutation(removePlanEffect(uid, plan.id), () => {
            onNavigate({ tag: "Plans" });
          });
        }}
        onOpenStage={(stage) => {
          onNavigate({ tag: "Stage", planId: plan.id, stage });
        }}
        onCreateTask={(stage) => {
          onNavigate({ tag: "TaskCreate", planId: plan.id, stage });
        }}
        onOpenTask={(taskId) => {
          onNavigate({ tag: "Task", planId: plan.id, taskId });
        }}
      />
    );
  }

  return (
    <PlanEditForm
      plan={plan}
      isBusy={isBusy}
      serverErrorMessage={errorMessage}
      onCancel={() => {
        onNavigate({ tag: "Plan", planId: plan.id });
      }}
      onSave={(name) => {
        executeMutation(updatePlanEffect(uid, plan.id, { name }), () => {
          onNavigate({ tag: "Plan", planId: plan.id });
        });
      }}
    />
  );
}

type PlanScopedViewsProps = {
  readonly uid: string;
  readonly profile: Profile;
  readonly view: PlanScopedViewState;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
  readonly fallback: React.JSX.Element;
};

function PlanScopedViews({
  uid,
  profile,
  view,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
  fallback,
}: PlanScopedViewsProps): React.JSX.Element {
  const plan = profile.plans[view.planId];
  if (plan === undefined) {
    return fallback;
  }

  switch (view.tag) {
    case "Plan":
    case "PlanEdit": {
      return (
        <PlanRecordView
          uid={uid}
          plan={plan}
          mode={view.tag === "Plan" ? "detail" : "edit"}
          isBusy={isBusy}
          errorMessage={errorMessage}
          onNavigate={onNavigate}
          executeMutation={executeMutation}
        />
      );
    }

    case "Stage": {
      return (
        <StageTasksView
          stage={view.stage}
          tasks={Object.values(plan.tasks)}
          onSelectTask={(taskId) => {
            onNavigate({ tag: "Task", planId: plan.id, taskId });
          }}
          onCreateTask={() => {
            onNavigate({
              tag: "TaskCreate",
              planId: plan.id,
              stage: view.stage,
            });
          }}
        />
      );
    }

    case "TaskCreate":
    case "Task":
    case "TaskEdit": {
      return (
        <PlanTaskViews
          uid={uid}
          plan={plan}
          view={view}
          isBusy={isBusy}
          errorMessage={errorMessage}
          onNavigate={onNavigate}
          executeMutation={executeMutation}
          fallback={fallback}
        />
      );
    }
  }
}

function parseInitialPlansView(parameters: URLSearchParams): PlansViewState {
  const requestedSlug = parameters.get("create") ?? undefined;
  const planId = parameters.get("plan") ?? undefined;
  const taskId = parameters.get("task") ?? undefined;

  if (requestedSlug !== undefined) {
    return requestedSlug.length > 0
      ? { tag: "PlanCreate", initialCountrySlug: requestedSlug }
      : { tag: "PlanCreate" };
  }

  if (planId !== undefined && taskId !== undefined) {
    return { tag: "Task", planId, taskId };
  }

  return planId === undefined ? { tag: "Plans" } : { tag: "Plan", planId };
}

type PlansWorkspaceBodyProps = {
  readonly uid: string;
  readonly profile: Profile;
  readonly view: PlansViewState;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
};

function PlansWorkspaceBody({
  uid,
  profile,
  view,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
}: PlansWorkspaceBodyProps): React.JSX.Element {
  const plansList = (
    <PlansListView
      plans={Object.values(profile.plans)}
      onOpenPlan={(planId) => {
        onNavigate({ tag: "Plan", planId });
      }}
      onCreatePlan={() => {
        onNavigate({ tag: "PlanCreate" });
      }}
    />
  );

  if (view.tag === "Plans") {
    return plansList;
  }

  if (view.tag === "PlanCreate") {
    return (
      <PlanCreateForm
        initialCountrySlug={view.initialCountrySlug}
        isBusy={isBusy}
        serverErrorMessage={errorMessage}
        onCancel={() => {
          onNavigate({ tag: "Plans" });
        }}
        onCreate={({ name, countryId, countrySlug }) => {
          executeMutation(
            createPlanEffect(
              uid,
              { name, country: countryId },
              buildDefaultTasksForCountrySlug(countrySlug),
            ),
            (createdPlan) => {
              onNavigate({ tag: "Plan", planId: createdPlan.id });
            },
          );
        }}
      />
    );
  }

  return (
    <PlanScopedViews
      uid={uid}
      profile={profile}
      view={view}
      isBusy={isBusy}
      errorMessage={errorMessage}
      onNavigate={onNavigate}
      executeMutation={executeMutation}
      fallback={plansList}
    />
  );
}

export function PlansWorkspace({
  uid,
  profile,
}: {
  readonly uid: string;
  readonly profile: Profile;
}) {
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [view, setView] = React.useState<PlansViewState>(() =>
    parseInitialPlansView(parameters),
  );
  const [isBusy, setIsBusy] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  React.useEffect(() => {
    const hasQueryDirectives =
      parameters.has("create") ||
      parameters.has("plan") ||
      parameters.has("task");
    if (hasQueryDirectives) {
      const cleaned = new URLSearchParams(parameters);
      cleaned.delete("create");
      cleaned.delete("plan");
      cleaned.delete("task");
      setParameters(cleaned, { replace: true });
    }
  }, [parameters, setParameters]);

  function navigateToView(nextView: PlansViewState): void {
    setErrorMessage(undefined);
    setView(nextView);
  }

  const executeMutation: ExecuteMutationFn = (program, onSuccess) => {
    setIsBusy(true);
    setErrorMessage(undefined);
    void runAppEffect(program).then((result) => {
      setIsBusy(false);
      Result.match(result, {
        onFailure(error) {
          setErrorMessage(error.message);
        },
        onSuccess(value) {
          onSuccess(value);
        },
      });
    });
  };

  return (
    <AppFrame
      activeSection="Plans"
      crumbs={buildPlansBreadcrumbs(view, profile, navigateToView)}
    >
      <PlansWorkspaceBody
        uid={uid}
        profile={profile}
        view={view}
        isBusy={isBusy}
        errorMessage={errorMessage}
        onNavigate={navigateToView}
        executeMutation={executeMutation}
      />
    </AppFrame>
  );
}
