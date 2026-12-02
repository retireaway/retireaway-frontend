import * as Result from "effect/Result";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { Field, TextArea, TextInput } from "#/components/ui/field";
import { PageHeader } from "#/components/ui/page-header";
import { SegmentedControl } from "#/components/ui/segmented-control";
import { Spinner } from "#/components/ui/spinner";
import { validateTaskFields } from "#/features/plans/utils/plan-validation";
import type { TaskPriority, TaskStage } from "#/types/workspace";
import { getStageMetadata } from "#/utils/plan-stages";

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

type TaskFormFieldsProps = {
  readonly name: string;
  readonly description: string;
  readonly priority: TaskPriority;
  readonly isBusy: boolean;
  readonly onNameChange: (value: string) => void;
  readonly onDescriptionChange: (value: string) => void;
  readonly onPriorityChange: (value: TaskPriority) => void;
};

function TaskFormFields({
  name,
  description,
  priority,
  isBusy,
  onNameChange,
  onDescriptionChange,
  onPriorityChange,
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
  readonly isBusy: boolean;
  readonly serverErrorMessage: string | undefined;
  readonly onCancel: () => void;
  readonly onSubmit: (values: {
    readonly name: string;
    readonly description: string;
    readonly priority: TaskPriority;
  }) => void;
};

export function TaskForm({
  mode,
  stage,
  initialName = "",
  initialDescription = "",
  initialPriority = "Low",
  isBusy,
  serverErrorMessage,
  onCancel,
  onSubmit,
}: TaskFormProps) {
  const [name, setName] = React.useState(initialName);
  const [description, setDescription] = React.useState(initialDescription);
  const [priority, setPriority] = React.useState<TaskPriority>(initialPriority);
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);

  const stageMeta = getStageMetadata(stage);
  const displayedError = validationMessage ?? serverErrorMessage;

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    Result.match(validateTaskFields(name, description), {
      onFailure(error) {
        setValidationMessage(error.message);
      },
      onSuccess(validated) {
        setValidationMessage(undefined);
        onSubmit({
          name: validated.name,
          description: validated.description,
          priority,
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
          isBusy={isBusy}
          onNameChange={setName}
          onDescriptionChange={setDescription}
          onPriorityChange={setPriority}
        />

        <TaskFormActions isBusy={isBusy} onCancel={onCancel} />
      </form>
    </div>
  );
}
