import type * as Effect from "effect/Effect";
import * as Result from "effect/Result";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import {
  buildDefaultTasksForCountrySlug,
  resolveTaskCategory,
} from "#/data/catalog";
import { AttachmentForm } from "#/features/plans/components/attachment-form";
import { CategoryTasksView } from "#/features/plans/components/category-tasks-view";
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
  createTaskAttachmentEffect,
  createTaskEffect,
  removePlanEffect,
  removeTaskAttachmentEffect,
  removeTaskEffect,
  updatePlanEffect,
  updateTaskAttachmentEffect,
  updateTaskEffect,
} from "#/lib/api/profile-service";
import { type AppServices, runAppEffect } from "#/lib/runtime";
import type { ProfileError } from "#/types/errors";
import type { Profile } from "#/types/profile";
import type { Plan, Task, TaskCategory, TaskStage } from "#/types/workspace";
import { getStageMetadata } from "#/utils/plan-stages";
import { getCategoryMetadata } from "#/utils/task-categories";

type PlansViewState =
  | { readonly tag: "Plans" }
  | {
      readonly tag: "PlanCreate";
      readonly initialCountrySlug?: string | undefined;
    }
  | { readonly tag: "Plan"; readonly planId: string }
  | { readonly tag: "PlanEdit"; readonly planId: string }
  | { readonly tag: "Stage"; readonly planId: string; readonly stage: TaskStage }
  | {
      readonly tag: "Category";
      readonly planId: string;
      readonly category: TaskCategory;
    }
  | { readonly tag: "Task"; readonly planId: string; readonly taskId: string }
  | {
      readonly tag: "TaskCreate";
      readonly planId: string;
      readonly stage: TaskStage;
      readonly initialCategory?: TaskCategory | undefined;
    }
  | {
      readonly tag: "TaskEdit";
      readonly planId: string;
      readonly taskId: string;
    }
  | {
      readonly tag: "AttachmentCreate";
      readonly planId: string;
      readonly taskId: string;
    }
  | {
      readonly tag: "AttachmentEdit";
      readonly planId: string;
      readonly taskId: string;
      readonly attachmentId: string;
    };

type PlanScopedViewState = Exclude<
  PlansViewState,
  { readonly tag: "Plans" | "PlanCreate" }
>;

function buildTaskScopedBreadcrumbs(
  view: Extract<
    PlanScopedViewState,
    { readonly tag: "Task" | "TaskEdit" | "AttachmentCreate" | "AttachmentEdit" }
  >,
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

  const leafLabel =
    view.tag === "TaskEdit"
      ? "Edit"
      : view.tag === "AttachmentCreate"
        ? "New Attachment"
        : "Edit Attachment";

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
    { label: leafLabel },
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

    case "Category": {
      return [
        plansCrumb,
        planCrumb,
        { label: getCategoryMetadata(view.category).name },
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
    case "TaskEdit":
    case "AttachmentCreate":
    case "AttachmentEdit": {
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

function TaskEditFormView({
  uid,
  planId,
  task,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
}: Omit<ExistingTaskViewProps, "mode">): React.JSX.Element {
  return (
    <TaskForm
      mode="edit"
      stage={task.stage}
      initialName={task.name}
      initialDescription={task.description}
      initialPriority={task.priority}
      initialCategory={resolveTaskCategory(task)}
      initialDeadline={task.deadline}
      isBusy={isBusy}
      serverErrorMessage={errorMessage}
      onCancel={() => {
        onNavigate({ tag: "Task", planId, taskId: task.id });
      }}
      onSubmit={({ name, description, priority, category, deadline }) => {
        executeMutation(
          updateTaskEffect(uid, planId, task.id, {
            name,
            description,
            priority,
            category: category ?? null,
            deadline: deadline ?? null,
          }),
          () => {
            onNavigate({ tag: "Task", planId, taskId: task.id });
          },
        );
      }}
    />
  );
}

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
  if (mode === "edit") {
    return (
      <TaskEditFormView
        uid={uid}
        planId={planId}
        task={task}
        isBusy={isBusy}
        errorMessage={errorMessage}
        onNavigate={onNavigate}
        executeMutation={executeMutation}
      />
    );
  }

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
      onAddAttachment={() => {
        onNavigate({ tag: "AttachmentCreate", planId, taskId: task.id });
      }}
      onEditAttachment={(attachmentId) => {
        onNavigate({
          tag: "AttachmentEdit",
          planId,
          taskId: task.id,
          attachmentId,
        });
      }}
      onDeleteAttachment={(attachmentId) => {
        executeMutation(
          removeTaskAttachmentEffect({
            profileId: uid,
            planId,
            taskId: task.id,
            attachmentId,
          }),
          () => undefined,
        );
      }}
    />
  );
}

type TaskAttachmentFormViewProps = {
  readonly uid: string;
  readonly planId: string;
  readonly task: Task;
  readonly view: Extract<
    PlanScopedViewState,
    { readonly tag: "AttachmentCreate" | "AttachmentEdit" }
  >;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
  readonly fallback: React.JSX.Element;
};

function TaskAttachmentFormView({
  uid,
  planId,
  task,
  view,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
  fallback,
}: TaskAttachmentFormViewProps): React.JSX.Element {
  const returnToTask = () => {
    onNavigate({ tag: "Task", planId, taskId: task.id });
  };

  if (view.tag === "AttachmentCreate") {
    return (
      <AttachmentForm
        mode="create"
        taskName={task.name}
        isBusy={isBusy}
        serverErrorMessage={errorMessage}
        onCancel={returnToTask}
        onSubmit={(values) => {
          executeMutation(
            createTaskAttachmentEffect(
              { profileId: uid, planId, taskId: task.id },
              values,
            ),
            returnToTask,
          );
        }}
      />
    );
  }

  const attachment = task.attachments?.[view.attachmentId];
  if (attachment === undefined) {
    return fallback;
  }

  return (
    <AttachmentForm
      mode="edit"
      taskName={task.name}
      initialTitle={attachment.title}
      initialBody={attachment.body}
      initialTags={attachment.tags}
      initialLinks={attachment.links}
      isBusy={isBusy}
      serverErrorMessage={errorMessage}
      onCancel={returnToTask}
      onSubmit={(values) => {
        executeMutation(
          updateTaskAttachmentEffect(
            {
              profileId: uid,
              planId,
              taskId: task.id,
              attachmentId: attachment.id,
            },
            values,
          ),
          returnToTask,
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
    {
      readonly tag:
        | "TaskCreate"
        | "Task"
        | "TaskEdit"
        | "AttachmentCreate"
        | "AttachmentEdit";
    }
  >;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
  readonly fallback: React.JSX.Element;
};

function TaskCreateFormView({
  uid,
  planId,
  view,
  isBusy,
  errorMessage,
  onNavigate,
  executeMutation,
}: {
  readonly uid: string;
  readonly planId: string;
  readonly view: Extract<PlanScopedViewState, { readonly tag: "TaskCreate" }>;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onNavigate: (next: PlansViewState) => void;
  readonly executeMutation: ExecuteMutationFn;
}): React.JSX.Element {
  return (
    <TaskForm
      mode="create"
      stage={view.stage}
      initialCategory={view.initialCategory}
      isBusy={isBusy}
      serverErrorMessage={errorMessage}
      onCancel={() => {
        onNavigate(
          view.initialCategory === undefined
            ? { tag: "Stage", planId, stage: view.stage }
            : { tag: "Category", planId, category: view.initialCategory },
        );
      }}
      onSubmit={({ name, description, priority, category, deadline }) => {
        executeMutation(
          createTaskEffect(uid, planId, {
            name,
            description,
            stage: view.stage,
            priority,
            category,
            deadline,
          }),
          (created) => {
            onNavigate({ tag: "Task", planId, taskId: created.id });
          },
        );
      }}
    />
  );
}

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
      <TaskCreateFormView
        uid={uid}
        planId={plan.id}
        view={view}
        isBusy={isBusy}
        errorMessage={errorMessage}
        onNavigate={onNavigate}
        executeMutation={executeMutation}
      />
    );
  }

  const task = plan.tasks[view.taskId];
  if (task === undefined) {
    return fallback;
  }

  if (view.tag === "AttachmentCreate" || view.tag === "AttachmentEdit") {
    return (
      <TaskAttachmentFormView
        uid={uid}
        planId={plan.id}
        task={task}
        view={view}
        isBusy={isBusy}
        errorMessage={errorMessage}
        onNavigate={onNavigate}
        executeMutation={executeMutation}
        fallback={fallback}
      />
    );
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
        onOpenCategory={(category) => {
          onNavigate({ tag: "Category", planId: plan.id, category });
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

function PlanFilteredTasksView({
  plan,
  view,
  onNavigate,
}: {
  readonly plan: Plan;
  readonly view: Extract<
    PlanScopedViewState,
    { readonly tag: "Stage" | "Category" }
  >;
  readonly onNavigate: (next: PlansViewState) => void;
}): React.JSX.Element {
  const tasks = Object.values(plan.tasks);

  if (view.tag === "Stage") {
    return (
      <StageTasksView
        stage={view.stage}
        tasks={tasks}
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

  return (
    <CategoryTasksView
      category={view.category}
      tasks={tasks}
      onSelectTask={(taskId) => {
        onNavigate({ tag: "Task", planId: plan.id, taskId });
      }}
      onCreateTask={() => {
        onNavigate({
          tag: "TaskCreate",
          planId: plan.id,
          stage: "Prepare",
          initialCategory: view.category,
        });
      }}
    />
  );
}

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

    case "Stage":
    case "Category": {
      return (
        <PlanFilteredTasksView
          plan={plan}
          view={view}
          onNavigate={onNavigate}
        />
      );
    }

    case "TaskCreate":
    case "Task":
    case "TaskEdit":
    case "AttachmentCreate":
    case "AttachmentEdit": {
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
