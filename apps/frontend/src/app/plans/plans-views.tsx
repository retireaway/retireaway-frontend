import * as React from "react";
import * as Lucide from "lucide-react";
import { TaskRow } from "./task-views";
import {
  ALL_COUNTRIES,
  STAGES,
  byNewest,
  countryById,
  countryBySlug,
  specialistCountForCountry,
} from "./workspace-data";
import type { Plan } from "#/types/workspace/plan";
import type { TaskStage } from "#/types/workspace/task";

type PlansListViewProps = {
  readonly plans: readonly Plan[];
  readonly onOpenPlan: (planId: string) => void;
  readonly onCreatePlan: () => void;
};

export function PlansListView({
  plans,
  onOpenPlan,
  onCreatePlan,
}: PlansListViewProps) {
  const sorted = plans.toSorted(byNewest);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            My Plans
          </h1>
          <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
            {sorted.length === 0
              ? "Start a destination checklist to organize your move."
              : `${String(sorted.length)} active ${sorted.length === 1 ? "plan" : "plans"}`}
          </p>
        </div>

        <button
          type="button"
          onClick={onCreatePlan}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          <Lucide.Plus className="size-3.5" />
          New Plan
        </button>
      </div>

      <div className="mt-8">
        {sorted.length === 0 ? (
          <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-12 text-center">
            <p className="text-sm font-medium text-brand-text">
              No retirement plans yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
              Pick a destination country to generate a 34-step checklist grouped
              into Define, Prepare, Move, and Settle.
            </p>
            <button
              type="button"
              onClick={onCreatePlan}
              className="mt-5 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <Lucide.Plus className="size-3.5" />
              Create your first plan
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            {sorted.map((plan) => {
              const country = countryById(plan.country);
              const allTasks = Object.values(plan.tasks);
              const done = allTasks.filter(
                (task) => task.status === "Done",
              ).length;
              const left = allTasks.length - done;

              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    onOpenPlan(plan.id);
                  }}
                  className="group flex w-full cursor-pointer items-center gap-4 border-b border-brand-base/20 py-4 text-left transition-colors hover:bg-brand-surface/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                >
                  {country === undefined ? (
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand-base/25 bg-brand-surface font-roboto-mono text-[10px] text-brand-text-muted">
                      --
                    </span>
                  ) : (
                    <img
                      src={`https://flagcdn.com/${country.code}.svg`}
                      alt={`Flag of ${country.name}`}
                      loading="lazy"
                      className="size-7 shrink-0 rounded-full border border-brand-base/25 bg-brand-surface object-cover"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium tracking-tight text-brand-text group-hover:text-brand-primary">
                      {plan.name}
                    </div>
                    {country !== undefined && (
                      <div className="mt-0.5 font-roboto-mono text-[11px] text-brand-text-light">
                        {country.name}
                      </div>
                    )}
                  </div>

                  <span className="shrink-0 font-roboto-mono text-[11px] text-brand-text-muted">
                    {done} done
                    <span className="mx-1.5 text-brand-text-lighter">·</span>
                    {left} left
                  </span>

                  <Lucide.ChevronRight className="size-4 shrink-0 text-brand-text-lighter transition-transform group-hover:translate-x-0.5 group-hover:text-brand-text-muted" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

type CreatePlanViewProps = {
  readonly initialCountrySlug?: string | undefined;
  readonly isBusy: boolean;
  readonly onCancel: () => void;
  readonly onCreate: (values: {
    readonly name: string;
    readonly countryId: string;
    readonly countrySlug: string;
  }) => Promise<void>;
};

export function CreatePlanView({
  initialCountrySlug,
  isBusy,
  onCancel,
  onCreate,
}: CreatePlanViewProps) {
  const initialCountry =
    initialCountrySlug === undefined
      ? ALL_COUNTRIES[0]!
      : (countryBySlug(initialCountrySlug) ?? ALL_COUNTRIES[0]!);

  const [countryId, setCountryId] = React.useState(initialCountry.id);
  const [name, setName] = React.useState(
    initialCountrySlug === undefined
      ? ""
      : `My ${initialCountry.name} Plan`,
  );
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const selectedCountry = countryById(countryId) ?? initialCountry;
  const specialistCount = specialistCountForCountry(selectedCountry.slug);

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      setErrorMessage("Plan name is required.");
      return;
    }

    setErrorMessage(undefined);
    onCreate({
      name: trimmedName,
      countryId: selectedCountry.id,
      countrySlug: selectedCountry.slug,
    }).catch((error: unknown) => {
      console.error("failed to create plan", error);
      setErrorMessage("Could not create plan. Please try again.");
    });
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Create Plan
      </h1>
      <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
        Choose a destination country and name your retirement plan.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col">
        <label
          htmlFor="planCountrySelect"
          className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Destination Country
        </label>

        <div className="mt-2.5 flex items-center gap-3 rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent">
          <img
            src={`https://flagcdn.com/${selectedCountry.code}.svg`}
            alt={`Flag of ${selectedCountry.name}`}
            className="h-4 w-6 shrink-0 border border-brand-base/25 object-cover"
          />
          <select
            id="planCountrySelect"
            value={countryId}
            onChange={(event) => {
              setCountryId(event.target.value);
            }}
            className="w-full cursor-pointer bg-transparent text-sm text-brand-text outline-none"
          >
            {ALL_COUNTRIES.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name} ({country.region})
              </option>
            ))}
          </select>
        </div>

        <label
          htmlFor="planNameInput"
          className="mt-6 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Plan Name
        </label>
        <input
          id="planNameInput"
          type="text"
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
          placeholder={`e.g. My ${selectedCountry.name} Years`}
          className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
        />

        <div className="mt-6 border border-dashed border-brand-base/25 bg-brand-surface/50 px-4 py-3 font-roboto-mono text-[11px] leading-relaxed text-brand-text-muted">
          Seeds 34 default tasks across Define, Prepare, Move, and Settle
          {specialistCount > 0
            ? `, linked with ${String(specialistCount)} verified ${selectedCountry.name} ${specialistCount === 1 ? "specialist" : "specialists"}.`
            : "."}
        </div>

        {errorMessage !== undefined && (
          <p
            role="alert"
            className="mt-5 font-roboto-mono text-xs text-brand-accent"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-10 flex items-center justify-end gap-3 border-t border-dashed border-brand-base/30 pt-6">
          <button
            type="button"
            onClick={onCancel}
            disabled={isBusy}
            className="h-9 cursor-pointer rounded-full border border-brand-base/20 bg-brand-surface-light px-5 text-xs font-medium text-brand-text-muted transition-colors hover:border-brand-base/40 hover:text-brand-text disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isBusy}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isBusy && <Lucide.LoaderCircle className="size-3.5 animate-spin" />}
            Create Plan
          </button>
        </div>
      </form>
    </div>
  );
}

type PlanDetailViewProps = {
  readonly plan: Plan;
  readonly isBusy: boolean;
  readonly onEditPlan: () => void;
  readonly onDeletePlan: () => Promise<void>;
  readonly onOpenStage: (stage: TaskStage) => void;
  readonly onCreateTask: (stage: TaskStage) => void;
  readonly onOpenTask: (taskId: string) => void;
};

export function PlanDetailView({
  plan,
  isBusy,
  onEditPlan,
  onDeletePlan,
  onOpenStage,
  onCreateTask,
  onOpenTask,
}: PlanDetailViewProps) {
  const [confirmingDelete, setConfirmingDelete] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const country = countryById(plan.country);
  const allTasks = Object.values(plan.tasks);

  function handleDelete() {
    setErrorMessage(undefined);
    onDeletePlan().catch((error: unknown) => {
      console.error("failed to delete plan", error);
      setErrorMessage("Could not delete plan. Please try again.");
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        {plan.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3 font-roboto-mono text-xs text-brand-text-muted">
        {country !== undefined && (
          <>
            <span className="inline-flex items-center gap-2">
              <img
                src={`https://flagcdn.com/${country.code}.svg`}
                alt={`Flag of ${country.name}`}
                className="h-3 w-4.5 border border-brand-base/30 object-cover"
              />
              <span>{country.name}</span>
            </span>
            <span aria-hidden="true" className="text-brand-text-lighter">
              ·
            </span>
          </>
        )}

        <button
          type="button"
          onClick={onEditPlan}
          disabled={isBusy}
          className="inline-flex cursor-pointer items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-brand-text disabled:opacity-50"
        >
          <Lucide.FilePenLine className="size-3.5" />
          Edit
        </button>

        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>

        {confirmingDelete ? (
          <span className="inline-flex items-center gap-2">
            <span className="text-brand-accent">Delete plan?</span>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isBusy}
              className="cursor-pointer font-semibold text-brand-accent underline underline-offset-4 disabled:opacity-50"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmingDelete(false);
              }}
              disabled={isBusy}
              className="cursor-pointer text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
            >
              Cancel
            </button>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => {
              setConfirmingDelete(true);
            }}
            disabled={isBusy}
            className="inline-flex cursor-pointer items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-brand-accent disabled:opacity-50"
          >
            <Lucide.Trash2 className="size-3.5" />
            Delete
          </button>
        )}
      </div>

      {errorMessage !== undefined && (
        <p role="alert" className="mt-4 font-roboto-mono text-xs text-brand-accent">
          {errorMessage}
        </p>
      )}

      <div className="mt-10 flex flex-col gap-12">
        {STAGES.map((stage) => {
          const groupTasks = allTasks
            .filter((task) => task.stage === stage.id)
            .toSorted(byNewest);
          const preview = groupTasks.slice(0, 3);
          const hasMore = groupTasks.length > 3;

          return (
            <section key={stage.id}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-0.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
                    {stage.name}
                  </h2>
                  <span className="font-roboto-mono text-[10px] text-brand-text-light">
                    ({groupTasks.length})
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

                  {hasMore && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-brand-text-lighter"
                      >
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

              {preview.length === 0 ? (
                <div className="border-t border-b border-dashed border-brand-base/20 py-4 font-roboto-mono text-xs text-brand-text-light">
                  No tasks in {stage.name}.
                </div>
              ) : (
                <div className="flex flex-col">
                  {preview.map((task) => (
                    <TaskRow key={task.id} task={task} onSelect={onOpenTask} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

type EditPlanViewProps = {
  readonly plan: Plan;
  readonly isBusy: boolean;
  readonly onCancel: () => void;
  readonly onSave: (name: string) => Promise<void>;
};

export function EditPlanView({
  plan,
  isBusy,
  onCancel,
  onSave,
}: EditPlanViewProps) {
  const [name, setName] = React.useState(plan.name);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length === 0) {
      setErrorMessage("Plan name is required.");
      return;
    }

    setErrorMessage(undefined);
    onSave(trimmed).catch((error: unknown) => {
      console.error("failed to rename plan", error);
      setErrorMessage("Could not update plan name. Please try again.");
    });
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Edit Plan
      </h1>
      <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
        Update the name of this plan.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col">
        <label
          htmlFor="planEditNameInput"
          className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Name
        </label>
        <input
          id="planEditNameInput"
          type="text"
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
          className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
        />

        {errorMessage !== undefined && (
          <p
            role="alert"
            className="mt-5 font-roboto-mono text-xs text-brand-accent"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-10 flex items-center justify-end gap-3 border-t border-dashed border-brand-base/30 pt-6">
          <button
            type="button"
            onClick={onCancel}
            disabled={isBusy}
            className="h-9 cursor-pointer rounded-full border border-brand-base/20 bg-brand-surface-light px-5 text-xs font-medium text-brand-text-muted transition-colors hover:border-brand-base/40 hover:text-brand-text disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isBusy}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isBusy && <Lucide.LoaderCircle className="size-3.5 animate-spin" />}
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
