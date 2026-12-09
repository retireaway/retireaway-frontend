import * as Result from "effect/Result";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { DatePicker } from "#/components/ui/date-picker";
import { Field, TextArea, TextInput } from "#/components/ui/field";
import { PageHeader } from "#/components/ui/page-header";
import { SegmentedControl } from "#/components/ui/segmented-control";
import { Spinner } from "#/components/ui/spinner";
import { validateTaskFields } from "#/features/plans/utils/plan-validation";
import type {
  TaskCategory,
  TaskPriority,
  TaskStage,
} from "#/types/workspace";
import { getStageMetadata } from "#/utils/plan-stages";
import { TASK_CATEGORIES } from "#/utils/task-categories";
import {
  buildCalendarMonthGrid,
  formatCalendarDateShort,
  formatCalendarMonthYear,
  formatIsoCalendarDate,
  getTodayCalendarDate,
  parseIsoCalendarDateResult,
  shiftCalendarMonth,
} from "#/utils/task-deadline";

const PRIORITY_CHOICES: readonly TaskPriority[] = ["Low", "Moderate", "High"];

function parsePriorityChoice(value: string): TaskPriority {
  if (value === "High" || value === "Moderate") {
    return value;
  }

  return "Low";
}

function TaskFormHeader({
  mode,
  stageName,
}: {
  readonly mode: "create" | "edit";
  readonly stageName: string;
}) {
  return (
    <PageHeader.Root className="border-b-0 pb-0">
      <PageHeader.Heading>
        <PageHeader.Title>
          {mode === "create" ? "Create Task" : "Edit Task"}
        </PageHeader.Title>
        <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
          {mode === "create"
            ? `Add a new task to ${stageName}.`
            : "Update the details of this task."}
        </PageHeader.Description>
      </PageHeader.Heading>
    </PageHeader.Root>
  );
}

function resolveInitialCalendarMonth(
  initialDeadline: string | undefined,
): { readonly year: number; readonly month: number } {
  const today = getTodayCalendarDate();
  if (initialDeadline === undefined) {
    return { year: today.year, month: today.month };
  }

  return Result.match(parseIsoCalendarDateResult(initialDeadline), {
    onFailure: () => ({ year: today.year, month: today.month }),
    onSuccess: (parsed) => ({ year: parsed.year, month: parsed.month }),
  });
}

function TaskDeadlineField({
  deadline,
  isBusy,
  onDeadlineChange,
}: {
  readonly deadline: string | undefined;
  readonly isBusy: boolean;
  readonly onDeadlineChange: (value: string | undefined) => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [viewedMonth, setViewedMonth] = React.useState(() =>
    resolveInitialCalendarMonth(deadline),
  );
  const today = getTodayCalendarDate();
  const todayIsoDate = formatIsoCalendarDate(today);
  const cells = React.useMemo(
    () => buildCalendarMonthGrid(viewedMonth.year, viewedMonth.month),
    [viewedMonth.month, viewedMonth.year],
  );

  return (
    <Field.Group>
      <Field.MonoLabel>Deadline (optional)</Field.MonoLabel>
      <DatePicker
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        selectedIsoDate={deadline}
        todayIsoDate={todayIsoDate}
        displayValue={
          deadline === undefined ? "" : formatCalendarDateShort(deadline)
        }
        monthLabel={formatCalendarMonthYear(
          viewedMonth.year,
          viewedMonth.month,
        )}
        cells={cells}
        isDisabled={isBusy}
        onSelectDate={(isoDate) => {
          onDeadlineChange(isoDate);
          setIsOpen(false);
        }}
        onClear={() => {
          onDeadlineChange(undefined);
          setIsOpen(false);
        }}
        onSelectToday={() => {
          onDeadlineChange(todayIsoDate);
          setViewedMonth({ year: today.year, month: today.month });
          setIsOpen(false);
        }}
        onPreviousMonth={() => {
          setViewedMonth((current) =>
            shiftCalendarMonth(current.year, current.month, -1),
          );
        }}
        onNextMonth={() => {
          setViewedMonth((current) =>
            shiftCalendarMonth(current.year, current.month, 1),
          );
        }}
      />
    </Field.Group>
  );
}

function TaskCategoryField({
  category,
  isBusy,
  onCategoryChange,
}: {
  readonly category: TaskCategory | undefined;
  readonly isBusy: boolean;
  readonly onCategoryChange: (value: TaskCategory | undefined) => void;
}) {
  return (
    <Field.Group>
      <Field.MonoLabel>Category (optional)</Field.MonoLabel>
      <div className="flex flex-wrap gap-2">
        {TASK_CATEGORIES.map((item) => {
          const isSelected = category === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={isBusy}
              aria-pressed={isSelected}
              onClick={() => {
                onCategoryChange(isSelected ? undefined : item.id);
              }}
              className={`cursor-pointer border px-3 py-1.5 font-roboto-mono text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? "border-brand-primary bg-brand-primary text-brand-surface"
                  : "border-brand-base/25 bg-brand-surface-light text-brand-text-muted hover:border-brand-primary hover:text-brand-text"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>
    </Field.Group>
  );
}

type TaskFormFieldsProps = {
  readonly name: string;
  readonly description: string;
  readonly priority: TaskPriority;
  readonly category: TaskCategory | undefined;
  readonly deadline: string | undefined;
  readonly isBusy: boolean;
  readonly onNameChange: (value: string) => void;
  readonly onDescriptionChange: (value: string) => void;
  readonly onPriorityChange: (value: TaskPriority) => void;
  readonly onCategoryChange: (value: TaskCategory | undefined) => void;
  readonly onDeadlineChange: (value: string | undefined) => void;
};

function TaskFormFields({
  name,
  description,
  priority,
  category,
  deadline,
  isBusy,
  onNameChange,
  onDescriptionChange,
  onPriorityChange,
  onCategoryChange,
  onDeadlineChange,
}: TaskFormFieldsProps) {
  return (
    <>
      <Field.Root>
        <Field.MonoLabel>Name</Field.MonoLabel>
        <TextInput
          required
          disabled={isBusy}
          value={name}
          onChange={(event) => {
            onNameChange(event.target.value);
          }}
          placeholder="e.g. Confirm embassy apostille appointment"
        />
      </Field.Root>

      <Field.Root>
        <Field.MonoLabel>Description</Field.MonoLabel>
        <TextArea
          rows={5}
          disabled={isBusy}
          value={description}
          onChange={(event) => {
            onDescriptionChange(event.target.value);
          }}
          placeholder="Add notes, links, or concrete next actions."
        />
      </Field.Root>

      <Field.Group>
        <Field.MonoLabel>Priority</Field.MonoLabel>
        <SegmentedControl.Root
          value={priority}
          isDisabled={isBusy}
          onValueChange={(next) => {
            onPriorityChange(parsePriorityChoice(next));
          }}
        >
          {PRIORITY_CHOICES.map((option) => (
            <SegmentedControl.Item key={option} itemValue={option}>
              {option}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl.Root>
      </Field.Group>

      <TaskCategoryField
        category={category}
        isBusy={isBusy}
        onCategoryChange={onCategoryChange}
      />

      <TaskDeadlineField
        deadline={deadline}
        isBusy={isBusy}
        onDeadlineChange={onDeadlineChange}
      />
    </>
  );
}

function TaskFormActions({
  isBusy,
  onCancel,
}: {
  readonly isBusy: boolean;
  readonly onCancel: () => void;
}) {
  return (
    <div className="mt-4 flex items-center justify-end gap-3 border-t border-dashed border-brand-base/30 pt-6">
      <Button variant="secondary" disabled={isBusy} onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" variant="primary" disabled={isBusy}>
        {isBusy && <Spinner className="stroke-white" />}
        <span>Save</span>
      </Button>
    </div>
  );
}

type TaskFormProps = {
  readonly mode: "create" | "edit";
  readonly stage: TaskStage;
  readonly initialName?: string | undefined;
  readonly initialDescription?: string | undefined;
  readonly initialPriority?: TaskPriority | undefined;
  readonly initialCategory?: TaskCategory | undefined;
  readonly initialDeadline?: string | undefined;
  readonly isBusy: boolean;
  readonly serverErrorMessage: string | undefined;
  readonly onCancel: () => void;
  readonly onSubmit: (values: {
    readonly name: string;
    readonly description: string;
    readonly priority: TaskPriority;
    readonly category: TaskCategory | undefined;
    readonly deadline: string | undefined;
  }) => void;
};

export function TaskForm({
  mode,
  stage,
  initialName = "",
  initialDescription = "",
  initialPriority = "Low",
  initialCategory,
  initialDeadline,
  isBusy,
  serverErrorMessage,
  onCancel,
  onSubmit,
}: TaskFormProps) {
  const [name, setName] = React.useState(initialName);
  const [description, setDescription] = React.useState(initialDescription);
  const [priority, setPriority] = React.useState<TaskPriority>(initialPriority);
  const [category, setCategory] = React.useState<TaskCategory | undefined>(
    initialCategory,
  );
  const [deadline, setDeadline] = React.useState<string | undefined>(
    initialDeadline,
  );
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);

  const stageMeta = getStageMetadata(stage);
  const displayedError = validationMessage ?? serverErrorMessage;

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    Result.match(validateTaskFields(name, description, deadline), {
      onFailure(error) {
        setValidationMessage(error.message);
      },
      onSuccess(validated) {
        setValidationMessage(undefined);
        onSubmit({
          name: validated.name,
          description: validated.description,
          priority,
          category,
          deadline: validated.deadline,
        });
      },
    });
  }

  return (
    <div className="max-w-xl">
      <TaskFormHeader mode={mode} stageName={stageMeta.name} />

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
        {displayedError !== undefined && (
          <Callout variant="error">{displayedError}</Callout>
        )}

        <TaskFormFields
          name={name}
          description={description}
          priority={priority}
          category={category}
          deadline={deadline}
          isBusy={isBusy}
          onNameChange={setName}
          onDescriptionChange={setDescription}
          onPriorityChange={setPriority}
          onCategoryChange={setCategory}
          onDeadlineChange={setDeadline}
        />

        <TaskFormActions isBusy={isBusy} onCancel={onCancel} />
      </form>
    </div>
  );
}
