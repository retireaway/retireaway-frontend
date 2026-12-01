import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { byNewest, specialistsByIds, stageMetaGet } from "./workspace-data";
import type { Task, TaskPriority, TaskStage } from "#/types/workspace/task";

type TaskRowProps = {
  readonly task: Task;
  readonly onSelect: (taskId: string) => void;
};

export function TaskRow({ task, onSelect }: TaskRowProps) {
  const isDone = task.status === "Done";

  let chipClass =
    "border-brand-base/25 text-brand-text-muted bg-transparent";
  if (task.status === "Active") {
    chipClass =
      "border-brand-primary text-brand-primary bg-brand-primary/[0.07]";
  } else if (task.status === "Done") {
    chipClass =
      "border-brand-primary-light bg-brand-primary-light text-brand-primary-dark";
  }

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

      <span
        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-roboto-mono text-[10px] font-medium ${chipClass}`}
      >
        {task.status}
      </span>

      <Lucide.ChevronRight className="size-4 shrink-0 text-brand-text-lighter transition-transform group-hover:translate-x-0.5 group-hover:text-brand-text-muted" />
    </button>
  );
}

type StageViewProps = {
  readonly stage: TaskStage;
  readonly tasks: readonly Task[];
  readonly onSelectTask: (taskId: string) => void;
  readonly onCreateTask: () => void;
};

export function StageView({
  stage,
  tasks,
  onSelectTask,
  onCreateTask,
}: StageViewProps) {
  const meta = stageMetaGet(stage);
  const stageTasks = tasks
    .filter((task) => task.stage === stage)
    .toSorted(byNewest);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            {meta.name}
          </h1>
          <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
            {meta.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateTask}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          <Lucide.Plus className="size-3.5" />
          New Task
        </button>
      </div>

      <div className="mt-8">
        {stageTasks.length === 0 ? (
          <div className="border border-dashed border-brand-base/30 p-8 text-center">
            <p className="font-roboto-mono text-xs text-brand-text-muted">
              No tasks in {meta.name} yet.
            </p>
            <button
              type="button"
              onClick={onCreateTask}
              className="mt-4 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <Lucide.Plus className="size-3.5" />
              Add first task
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            {stageTasks.map((task) => (
              <TaskRow key={task.id} task={task} onSelect={onSelectTask} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type TaskDetailViewProps = {
  readonly task: Task;
  readonly isBusy: boolean;
  readonly onEdit: () => void;
  readonly onDelete: () => Promise<void>;
  readonly onAdvanceStatus: () => Promise<void>;
};

export function TaskDetailView({
  task,
  isBusy,
  onEdit,
  onDelete,
  onAdvanceStatus,
}: TaskDetailViewProps) {
  const [confirmingDelete, setConfirmingDelete] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const stageMeta = stageMetaGet(task.stage);
  const specialists = specialistsByIds(task.specialists);

  let statusClass = "text-brand-text-muted";
  if (task.status === "Active") {
    statusClass = "text-brand-primary";
  } else if (task.status === "Done") {
    statusClass = "text-brand-primary-dark";
  }

  let priorityClass = "text-brand-text-muted";
  if (task.priority === "Moderate") {
    priorityClass = "text-brand-text-light";
  } else if (task.priority === "High") {
    priorityClass = "text-brand-accent";
  }

  function handleAdvance() {
    setErrorMessage(undefined);
    onAdvanceStatus().catch((error: unknown) => {
      console.error("failed to update task status", error);
      setErrorMessage("Could not update task status. Please try again.");
    });
  }

  function handleDelete() {
    setErrorMessage(undefined);
    onDelete().catch((error: unknown) => {
      console.error("failed to delete task", error);
      setErrorMessage("Could not delete task. Please try again.");
    });
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        {task.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3 font-roboto-mono text-xs text-brand-text-muted">
        <button
          type="button"
          onClick={onEdit}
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
            <span className="text-brand-accent">Delete this task?</span>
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

      {/* Metadata grid */}
      <dl className="mt-6 grid max-w-sm grid-cols-3 border border-dashed border-brand-base/30">
        <div className="border-r border-b border-dashed border-brand-base/30 px-3 py-2">
          <dt className="font-roboto-mono text-[9px] font-medium tracking-wider text-brand-text-light uppercase">
            Status
          </dt>
        </div>
        <div className="border-r border-b border-dashed border-brand-base/30 px-3 py-2">
          <dt className="font-roboto-mono text-[9px] font-medium tracking-wider text-brand-text-light uppercase">
            Priority
          </dt>
        </div>
        <div className="border-b border-dashed border-brand-base/30 px-3 py-2">
          <dt className="font-roboto-mono text-[9px] font-medium tracking-wider text-brand-text-light uppercase">
            Stage
          </dt>
        </div>

        <div className="border-r border-dashed border-brand-base/30 px-3 py-2">
          <dd className={`font-roboto-mono text-[11px] font-medium ${statusClass}`}>
            {task.status}
          </dd>
        </div>
        <div className="border-r border-dashed border-brand-base/30 px-3 py-2">
          <dd
            className={`font-roboto-mono text-[11px] font-medium ${priorityClass}`}
          >
            {task.priority}
          </dd>
        </div>
        <div className="px-3 py-2">
          <dd className="font-roboto-mono text-[11px] font-medium text-brand-text-muted">
            {stageMeta.name}
          </dd>
        </div>
      </dl>

      {task.description.length > 0 && (
        <p className="mt-7 text-sm leading-relaxed text-brand-text-muted">
          {task.description}
        </p>
      )}

      {/* Primary status action */}
      <div className="mt-7 flex items-center gap-3">
        {task.status === "Todo" && (
          <button
            type="button"
            disabled={isBusy}
            onClick={handleAdvance}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-accent px-4 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isBusy ? (
              <Lucide.LoaderCircle className="size-3.5 animate-spin" />
            ) : (
              <Lucide.Play className="size-3.5" />
            )}
            Start task
          </button>
        )}

        {task.status === "Active" && (
          <button
            type="button"
            disabled={isBusy}
            onClick={handleAdvance}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-brand-base/40 bg-brand-surface-light px-4 text-xs font-medium text-brand-text-muted transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-60"
          >
            {isBusy ? (
              <Lucide.LoaderCircle className="size-3.5 animate-spin" />
            ) : (
              <Lucide.Square className="size-3.5" />
            )}
            Mark as Complete
          </button>
        )}

        {task.status === "Done" && (
          <button
            type="button"
            disabled
            className="inline-flex h-9 cursor-default items-center gap-1.5 rounded-full border border-brand-primary-light bg-brand-primary-light/35 px-4 text-xs font-medium text-brand-primary-dark"
          >
            <Lucide.SquareCheck className="size-3.5" />
            Completed
          </button>
        )}
      </div>

      {errorMessage !== undefined && (
        <p role="alert" className="mt-4 font-roboto-mono text-xs text-brand-accent">
          {errorMessage}
        </p>
      )}

      {/* Specialists section */}
      <section className="mt-10 border-t border-dashed border-brand-base/30 pt-8">
        <h2 className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
          Specialists ({specialists.length})
        </h2>

        <div className="mt-3 flex flex-col">
          {specialists.length === 0 ? (
            <div className="py-4">
              <p className="text-xs leading-relaxed text-brand-text-muted">
                Self-guided task. Complete this step with your own records. No
                specialist is required.
              </p>
            </div>
          ) : (
            specialists.map((specialist) => (
              <Wouter.Link
                key={specialist.id}
                href={`/explore/specialists/${specialist.slug}`}
                className="group flex flex-col gap-1.5 border-b border-brand-base/20 py-4 transition-colors last:border-b-0 hover:bg-brand-surface/50"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="text-sm font-semibold tracking-tight text-brand-text group-hover:text-brand-primary">
                    {specialist.name}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {specialist.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-brand-base/20 px-2.5 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-brand-text-muted">
                  {specialist.description}
                </p>
              </Wouter.Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

const PRIORITIES: readonly TaskPriority[] = ["Low", "Moderate", "High"];

type TaskFormViewProps = {
  readonly mode: "create" | "edit";
  readonly stage: TaskStage;
  readonly initialName?: string;
  readonly initialDescription?: string;
  readonly initialPriority?: TaskPriority;
  readonly isBusy: boolean;
  readonly onCancel: () => void;
  readonly onSubmit: (values: {
    readonly name: string;
    readonly description: string;
    readonly priority: TaskPriority;
  }) => Promise<void>;
};

export function TaskFormView({
  mode,
  stage,
  initialName = "",
  initialDescription = "",
  initialPriority = "Low",
  isBusy,
  onCancel,
  onSubmit,
}: TaskFormViewProps) {
  const [name, setName] = React.useState(initialName);
  const [description, setDescription] = React.useState(initialDescription);
  const [priority, setPriority] = React.useState<TaskPriority>(initialPriority);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const stageMeta = stageMetaGet(stage);

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      setErrorMessage("Task name is required.");
      return;
    }

    setErrorMessage(undefined);
    onSubmit({
      name: trimmedName,
      description: description.trim(),
      priority,
    }).catch((error: unknown) => {
      console.error("failed to save task", error);
      setErrorMessage("Could not save task. Please try again.");
    });
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        {mode === "create" ? "Create Task" : "Edit Task"}
      </h1>
      <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
        {mode === "create"
          ? `Add a new task to ${stageMeta.name}.`
          : "Update the details of this task."}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col">
        <label
          htmlFor="taskNameInput"
          className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Name
        </label>
        <input
          id="taskNameInput"
          type="text"
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
          placeholder="e.g. Confirm embassy apostille appointment"
          className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
        />

        <label
          htmlFor="taskDescInput"
          className="mt-6 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Description
        </label>
        <textarea
          id="taskDescInput"
          rows={5}
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
          }}
          placeholder="Add notes, links, or concrete next actions."
          className="mt-2.5 min-h-32 w-full resize-y rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm leading-relaxed text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
        />

        <fieldset className="mt-6 border-0 p-0">
          <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
            Priority
          </legend>
          <div className="mt-3 flex flex-wrap items-center gap-6">
            {PRIORITIES.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-2 text-sm text-brand-text"
              >
                <input
                  type="radio"
                  name="priority"
                  value={option}
                  checked={priority === option}
                  onChange={() => {
                    setPriority(option);
                  }}
                  className="size-4 accent-brand-accent"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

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
