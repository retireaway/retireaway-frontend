import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Spinner } from "#/components/ui/spinner";
import { Eyebrow, MutedText, PageTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { findSpecialistsByIds, resolveTaskCategory } from "#/data/catalog";
import { TaskAttachmentsSection } from "#/features/plans/components/task-attachments-section";
import type { SpecialistT } from "#/types/specialist";
import type { Task } from "#/types/workspace";
import { getStageMetadata } from "#/utils/plan-stages";
import { getTaskDeadlineInfo } from "#/utils/task-deadline";

function TaskStatusButton({
  status,
  isBusy,
  onAdvance,
}: {
  readonly status: Task["status"];
  readonly isBusy: boolean;
  readonly onAdvance: () => void;
}) {
  if (status === "Todo") {
    return (
      <Button variant="accent" disabled={isBusy} onClick={onAdvance}>
        {isBusy ? (
          <Spinner className="stroke-white" />
        ) : (
          <Lucide.Play className="size-3.5" />
        )}
        <span>Start task</span>
      </Button>
    );
  }

  if (status === "Active") {
    return (
      <Button variant="dashed" disabled={isBusy} onClick={onAdvance}>
        {isBusy ? <Spinner /> : <Lucide.Square className="size-3.5" />}
        <span>Mark as Complete</span>
      </Button>
    );
  }

  return (
    <Button variant="secondary" disabled className="cursor-default">
      <Lucide.SquareCheck className="size-3.5" />
      <span>Completed</span>
    </Button>
  );
}

function LinkedSpecialistsSection({
  specialists,
}: {
  readonly specialists: readonly SpecialistT[];
}) {
  return (
    <section className="mt-10 border-t border-dashed border-brand-base/30 pt-8">
      <Eyebrow>Specialists ({specialists.length})</Eyebrow>
      <div className="mt-3 flex flex-col">
        {specialists.length === 0 ? (
          <div className="py-4">
            <MutedText>
              Self-guided task. Complete this step with your own records. No
              specialist is required.
            </MutedText>
          </div>
        ) : (
          specialists.map((specialist) => (
            <Wouter.Link
              key={specialist.id}
              href={paths.explore.specialist.getHref(specialist.slug)}
              className="group flex flex-col gap-1.5 border-b border-brand-base/20 py-4 transition-colors last:border-b-0 hover:bg-brand-surface/50"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="text-sm font-semibold tracking-tight text-brand-text group-hover:text-brand-primary">
                  {specialist.name}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {specialist.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outlinePill">
                      {tag}
                    </Badge>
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
  );
}

function TaskDetailActionsBar({
  isBusy,
  onEdit,
  onDelete,
}: {
  readonly isBusy: boolean;
  readonly onEdit: () => void;
  readonly onDelete: () => void;
}) {
  const [isConfirmingDelete, setIsConfirmingDelete] = React.useState(false);

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3 font-roboto-mono text-xs text-brand-text-muted">
      <Button variant="inlineMuted" disabled={isBusy} onClick={onEdit}>
        <Lucide.FilePenLine className="size-3.5" />
        Edit
      </Button>

      <span aria-hidden="true" className="text-brand-text-lighter">
        ·
      </span>

      {isConfirmingDelete ? (
        <span className="inline-flex items-center gap-2">
          <span className="text-brand-accent">Delete this task?</span>
          <Button
            variant="inlineDanger"
            disabled={isBusy}
            onClick={onDelete}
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
      ) : (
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
      )}
    </div>
  );
}

function TaskMetricsGrid({ task }: { readonly task: Task }) {
  const stageMeta = getStageMetadata(task.stage);
  const deadlineInfo = getTaskDeadlineInfo(task.deadline, task.status);
  const statusToneClass =
    task.status === "Active"
      ? "text-brand-primary"
      : task.status === "Done"
        ? "text-brand-primary-dark"
        : "text-brand-text-muted";
  const priorityToneClass =
    task.priority === "High"
      ? "text-brand-accent"
      : task.priority === "Moderate"
        ? "text-brand-text-light"
        : "text-brand-text-muted";
  const deadlineToneClass =
    deadlineInfo === undefined
      ? "text-brand-text-lighter"
      : deadlineInfo.urgency === "Overdue"
        ? "text-brand-accent"
        : deadlineInfo.urgency === "DueSoon"
          ? "text-brand-primary"
          : "text-brand-text-muted";

  return (
    <MetricGrid.Root className="mt-6 max-w-xl grid-cols-2 sm:grid-cols-4">
      <MetricGrid.Cell className="border-r border-b sm:border-b-0">
        <MetricGrid.Label>Status</MetricGrid.Label>
        <MetricGrid.Value className={statusToneClass}>
          {task.status}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-b sm:border-r sm:border-b-0">
        <MetricGrid.Label>Priority</MetricGrid.Label>
        <MetricGrid.Value className={priorityToneClass}>
          {task.priority}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-r">
        <MetricGrid.Label>Stage</MetricGrid.Label>
        <MetricGrid.Value className="text-brand-text-muted">
          {stageMeta.name}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell>
        <MetricGrid.Label>Deadline</MetricGrid.Label>
        <MetricGrid.Value className={deadlineToneClass}>
          {deadlineInfo === undefined ? "None" : deadlineInfo.relativeLabel}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

export function TaskDetailView({
  task,
  isBusy,
  errorMessage,
  onEdit,
  onDelete,
  onAdvanceStatus,
  onAddAttachment,
  onEditAttachment,
  onDeleteAttachment,
}: {
  readonly task: Task;
  readonly isBusy: boolean;
  readonly errorMessage: string | undefined;
  readonly onEdit: () => void;
  readonly onDelete: () => void;
  readonly onAdvanceStatus: () => void;
  readonly onAddAttachment: () => void;
  readonly onEditAttachment: (attachmentId: string) => void;
  readonly onDeleteAttachment: (attachmentId: string) => void;
}) {
  const specialists = findSpecialistsByIds(task.specialists);
  const category = resolveTaskCategory(task);
  const attachments = Object.values(task.attachments ?? {});

  return (
    <div className="max-w-2xl">
      {category !== undefined && (
        <Eyebrow className="mb-1.5 block text-brand-primary">
          {category}
        </Eyebrow>
      )}
      <PageTitle>{task.name}</PageTitle>

      <TaskDetailActionsBar
        isBusy={isBusy}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <TaskMetricsGrid task={task} />

      {task.description.length > 0 && (
        <p className="mt-7 text-sm leading-relaxed text-brand-text-muted">
          {task.description}
        </p>
      )}

      <div className="mt-7 flex items-center gap-3">
        <TaskStatusButton
          status={task.status}
          isBusy={isBusy}
          onAdvance={onAdvanceStatus}
        />
      </div>

      {errorMessage !== undefined && (
        <Callout variant="error" className="mt-4">
          {errorMessage}
        </Callout>
      )}

      <TaskAttachmentsSection
        attachments={attachments}
        isBusy={isBusy}
        onAddAttachment={onAddAttachment}
        onEditAttachment={onEditAttachment}
        onDeleteAttachment={onDeleteAttachment}
      />

      <LinkedSpecialistsSection specialists={specialists} />
    </div>
  );
}
