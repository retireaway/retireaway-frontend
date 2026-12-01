import * as React from "react";
import * as Wouter from "wouter";
import {
  CreatePlanView,
  EditPlanView,
  PlanDetailView,
  PlansListView,
} from "./plans-views";
import { StageView, TaskDetailView, TaskFormView } from "./task-views";
import { defaultTasksForCountry, stageMetaGet } from "./workspace-data";
import { AppFrame, type FrameCrumb } from "#/components/app-frame";
import { RequireProfile } from "#/components/require-profile";
import * as PlanApi from "#/lib/api/profile/workspace/plan";
import * as TaskApi from "#/lib/api/profile/workspace/task";
import type { Profile } from "#/types/profile";
import type { TaskStage } from "#/types/workspace/task";

type PlansView =
  | { readonly tag: "Plans" }
  | { readonly tag: "PlanCreate"; readonly initialCountrySlug?: string }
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

export function PlansPage() {
  return (
    <RequireProfile>
      {({ uid, profile }) => <PlansWorkspace uid={uid} profile={profile} />}
    </RequireProfile>
  );
}

function buildPlanCrumbs(
  view: Extract<
    PlansView,
    {
      readonly tag:
        | "Plan"
        | "PlanEdit"
        | "Stage"
        | "TaskCreate"
        | "Task"
        | "TaskEdit";
    }
  >,
  profile: Profile,
  setView: (next: PlansView) => void,
): readonly FrameCrumb[] {
  const plan = profile.plans[view.planId];
  if (plan === undefined) return [{ label: "Plans" }];

  const plansCrumb: FrameCrumb = {
    label: "Plans",
    onClick() {
      setView({ tag: "Plans" });
    },
  };
  const planCrumb: FrameCrumb = {
    label: plan.name,
    onClick() {
      setView({ tag: "Plan", planId: plan.id });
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
      return [plansCrumb, planCrumb, { label: stageMetaGet(view.stage).name }];
    }

    case "TaskCreate": {
      const stageCrumb: FrameCrumb = {
        label: stageMetaGet(view.stage).name,
        onClick() {
          setView({ tag: "Stage", planId: plan.id, stage: view.stage });
        },
      };
      return [
        plansCrumb,
        planCrumb,
        stageCrumb,
        { label: "Task" },
        { label: "Create" },
      ];
    }

    case "Task":
    case "TaskEdit": {
      const task = plan.tasks[view.taskId];
      if (task === undefined) return [plansCrumb, { label: plan.name }];

      const stageCrumb: FrameCrumb = {
        label: stageMetaGet(task.stage).name,
        onClick() {
          setView({ tag: "Stage", planId: plan.id, stage: task.stage });
        },
      };

      if (view.tag === "Task") {
        return [plansCrumb, planCrumb, stageCrumb, { label: task.name }];
      }

      const taskCrumb: FrameCrumb = {
        label: task.name,
        onClick() {
          setView({ tag: "Task", planId: plan.id, taskId: task.id });
        },
      };
      return [plansCrumb, planCrumb, stageCrumb, taskCrumb, { label: "Edit" }];
    }
  }
}

function buildCrumbs(
  view: PlansView,
  profile: Profile,
  setView: (next: PlansView) => void,
): readonly FrameCrumb[] {
  switch (view.tag) {
    case "Plans": {
      return [{ label: "Plans" }];
    }

    case "PlanCreate": {
      return [
        {
          label: "Plans",
          onClick() {
            setView({ tag: "Plans" });
          },
        },
        { label: "Create" },
      ];
    }

    case "Plan":
    case "PlanEdit":
    case "Stage":
    case "TaskCreate":
    case "Task":
    case "TaskEdit": {
      return buildPlanCrumbs(view, profile, setView);
    }
  }
}

function PlansWorkspace({
  uid,
  profile,
}: {
  readonly uid: string;
  readonly profile: Profile;
}) {
  const [searchParameters, setSearchParameters] = Wouter.useSearchParams();
  const initialCreateSlug = searchParameters.get("create") ?? undefined;
  const initialPlanId = searchParameters.get("plan") ?? undefined;
  const initialTaskId = searchParameters.get("task") ?? undefined;

  const [view, setView] = React.useState<PlansView>(() => {
    if (initialCreateSlug !== undefined) {
      return initialCreateSlug.length > 0
        ? { tag: "PlanCreate", initialCountrySlug: initialCreateSlug }
        : { tag: "PlanCreate" };
    }

    if (initialPlanId !== undefined && initialTaskId !== undefined) {
      return { tag: "Task", planId: initialPlanId, taskId: initialTaskId };
    }

    if (initialPlanId !== undefined) {
      return { tag: "Plan", planId: initialPlanId };
    }

    return { tag: "Plans" };
  });
  const [isBusy, setIsBusy] = React.useState(false);

  React.useEffect(() => {
    if (
      initialCreateSlug === undefined &&
      initialPlanId === undefined &&
      initialTaskId === undefined
    ) {
      return;
    }

    const next = new URLSearchParams(searchParameters);
    next.delete("create");
    next.delete("plan");
    next.delete("task");
    setSearchParameters(next, { replace: true });
  }, [
    initialCreateSlug,
    initialPlanId,
    initialTaskId,
    searchParameters,
    setSearchParameters,
  ]);

  async function runBusy<T>(action: () => Promise<T>): Promise<T> {
    setIsBusy(true);
    try {
      return await action();
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <AppFrame activeSection="Plans" crumbs={buildCrumbs(view, profile, setView)}>
      <PlansContent
        uid={uid}
        profile={profile}
        view={view}
        isBusy={isBusy}
        setView={setView}
        runBusy={runBusy}
      />
    </AppFrame>
  );
}

type PlansContentProps = {
  readonly uid: string;
  readonly profile: Profile;
  readonly view: PlansView;
  readonly isBusy: boolean;
  readonly setView: (next: PlansView) => void;
  readonly runBusy: <T>(action: () => Promise<T>) => Promise<T>;
};

function PlansContent({
  uid,
  profile,
  view,
  isBusy,
  setView,
  runBusy,
}: PlansContentProps): React.JSX.Element {
  const plans = Object.values(profile.plans);
  const plansList = (
    <PlansListView
      plans={plans}
      onOpenPlan={(planId) => {
        setView({ tag: "Plan", planId });
      }}
      onCreatePlan={() => {
        setView({ tag: "PlanCreate" });
      }}
    />
  );

  switch (view.tag) {
    case "Plans": {
      return plansList;
    }

    case "PlanCreate": {
      return (
        <CreatePlanView
          initialCountrySlug={view.initialCountrySlug}
          isBusy={isBusy}
          onCancel={() => {
            setView({ tag: "Plans" });
          }}
          onCreate={async ({ name, countryId, countrySlug }) => {
            const created = await runBusy(async () =>
              PlanApi.create(
                uid,
                { name, country: countryId },
                defaultTasksForCountry(countrySlug),
              ),
            );
            setView({ tag: "Plan", planId: created.id });
          }}
        />
      );
    }

    case "Plan":
    case "PlanEdit":
    case "Stage":
    case "TaskCreate":
    case "Task":
    case "TaskEdit": {
      return (
        <PlanScopedContent
          uid={uid}
          profile={profile}
          view={view}
          isBusy={isBusy}
          setView={setView}
          runBusy={runBusy}
          fallback={plansList}
        />
      );
    }
  }
}

type PlanScopedContentProps = {
  readonly uid: string;
  readonly profile: Profile;
  readonly view: Extract<
    PlansView,
    {
      readonly tag:
        | "Plan"
        | "PlanEdit"
        | "Stage"
        | "TaskCreate"
        | "Task"
        | "TaskEdit";
    }
  >;
  readonly isBusy: boolean;
  readonly setView: (next: PlansView) => void;
  readonly runBusy: <T>(action: () => Promise<T>) => Promise<T>;
  readonly fallback: React.JSX.Element;
};

function PlanScopedContent({
  uid,
  profile,
  view,
  isBusy,
  setView,
  runBusy,
  fallback,
}: PlanScopedContentProps): React.JSX.Element {
  const plan = profile.plans[view.planId];
  if (plan === undefined) return fallback;

  switch (view.tag) {
    case "Plan": {
      return (
        <PlanDetailView
          plan={plan}
          isBusy={isBusy}
          onEditPlan={() => {
            setView({ tag: "PlanEdit", planId: plan.id });
          }}
          onDeletePlan={async () => {
            await runBusy(async () => PlanApi.remove(uid, plan.id));
            setView({ tag: "Plans" });
          }}
          onOpenStage={(stage) => {
            setView({ tag: "Stage", planId: plan.id, stage });
          }}
          onCreateTask={(stage) => {
            setView({ tag: "TaskCreate", planId: plan.id, stage });
          }}
          onOpenTask={(taskId) => {
            setView({ tag: "Task", planId: plan.id, taskId });
          }}
        />
      );
    }

    case "PlanEdit": {
      return (
        <EditPlanView
          plan={plan}
          isBusy={isBusy}
          onCancel={() => {
            setView({ tag: "Plan", planId: plan.id });
          }}
          onSave={async (name) => {
            await runBusy(async () => PlanApi.update(uid, plan.id, { name }));
            setView({ tag: "Plan", planId: plan.id });
          }}
        />
      );
    }

    case "Stage": {
      return (
        <StageView
          stage={view.stage}
          tasks={Object.values(plan.tasks)}
          onSelectTask={(taskId) => {
            setView({ tag: "Task", planId: plan.id, taskId });
          }}
          onCreateTask={() => {
            setView({ tag: "TaskCreate", planId: plan.id, stage: view.stage });
          }}
        />
      );
    }

    case "TaskCreate": {
      return (
        <TaskFormView
          mode="create"
          stage={view.stage}
          isBusy={isBusy}
          onCancel={() => {
            setView({ tag: "Stage", planId: plan.id, stage: view.stage });
          }}
          onSubmit={async ({ name, description, priority }) => {
            const created = await runBusy(async () =>
              TaskApi.create(uid, plan.id, {
                name,
                description,
                stage: view.stage,
                priority,
              }),
            );
            setView({ tag: "Task", planId: plan.id, taskId: created.id });
          }}
        />
      );
    }

    case "Task": {
      const task = plan.tasks[view.taskId];
      if (task === undefined) return fallback;

      return (
        <TaskDetailView
          task={task}
          isBusy={isBusy}
          onEdit={() => {
            setView({ tag: "TaskEdit", planId: plan.id, taskId: task.id });
          }}
          onDelete={async () => {
            await runBusy(async () => TaskApi.remove(uid, plan.id, task.id));
            setView({ tag: "Stage", planId: plan.id, stage: task.stage });
          }}
          onAdvanceStatus={async () => {
            if (task.status === "Done") return;
            const nextStatus = task.status === "Todo" ? "Active" : "Done";
            await runBusy(async () =>
              TaskApi.update(uid, plan.id, task.id, { status: nextStatus }),
            );
          }}
        />
      );
    }

    case "TaskEdit": {
      const task = plan.tasks[view.taskId];
      if (task === undefined) return fallback;

      return (
        <TaskFormView
          mode="edit"
          stage={task.stage}
          initialName={task.name}
          initialDescription={task.description}
          initialPriority={task.priority}
          isBusy={isBusy}
          onCancel={() => {
            setView({ tag: "Task", planId: plan.id, taskId: task.id });
          }}
          onSubmit={async ({ name, description, priority }) => {
            await runBusy(async () =>
              TaskApi.update(uid, plan.id, task.id, {
                name,
                description,
                priority,
              }),
            );
            setView({ tag: "Task", planId: plan.id, taskId: task.id });
          }}
        />
      );
    }
  }
}
