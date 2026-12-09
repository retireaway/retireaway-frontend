import * as Lucide from "lucide-react";
import * as React from "react";
import { Badge } from "#/components/ui/badge";
import { Button } from "#/components/ui/button";
import { Eyebrow, MutedText } from "#/components/ui/typography";
import { ATTACHMENT_COUNT_PER_TASK_MAX } from "#/config/constants";
import type { TaskAttachment } from "#/types/workspace";

function AttachmentCardActions({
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
    <div className="flex shrink-0 items-center gap-2.5 font-roboto-mono text-[11px] text-brand-text-muted">
      <Button variant="inlineMuted" disabled={isBusy} onClick={onEdit}>
        Edit
      </Button>
      <span aria-hidden="true" className="text-brand-text-lighter">
        ·
      </span>
      {isConfirmingDelete ? (
        <span className="inline-flex items-center gap-2">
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
          Delete
        </Button>
      )}
    </div>
  );
}

function AttachmentCard({
  attachment,
  isBusy,
  onEdit,
  onDelete,
}: {
  readonly attachment: TaskAttachment;
  readonly isBusy: boolean;
  readonly onEdit: () => void;
  readonly onDelete: () => void;
}) {
  return (
    <article className="border border-brand-base/20 bg-brand-surface-light p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-sm font-semibold tracking-tight text-brand-text">
          {attachment.title}
        </h3>
        <AttachmentCardActions
          isBusy={isBusy}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>

      {attachment.body.length > 0 && (
        <p className="mt-2 text-xs leading-relaxed whitespace-pre-line text-brand-text-muted">
          {attachment.body}
        </p>
      )}

      {attachment.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {attachment.tags.map((tag) => (
            <Badge key={tag} variant="tag">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {attachment.links.length > 0 && (
        <ul className="mt-3 flex flex-col gap-1.5 border-t border-dashed border-brand-base/20 pt-3">
          {attachment.links.map((link) => (
            <li key={`${link.label}:${link.url}`}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-roboto-mono text-xs text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
              >
                <Lucide.Link2 className="size-3 shrink-0" />
                <span className="break-all">{link.label}</span>
                <Lucide.ArrowUpRight className="size-3 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function TaskAttachmentsSection({
  attachments,
  isBusy,
  onAddAttachment,
  onEditAttachment,
  onDeleteAttachment,
}: {
  readonly attachments: readonly TaskAttachment[];
  readonly isBusy: boolean;
  readonly onAddAttachment: () => void;
  readonly onEditAttachment: (attachmentId: string) => void;
  readonly onDeleteAttachment: (attachmentId: string) => void;
}) {
  const sortedAttachments = [...attachments].toSorted((first, second) =>
    second.updatedAt.localeCompare(first.updatedAt),
  );
  const canAddMore = attachments.length < ATTACHMENT_COUNT_PER_TASK_MAX;

  return (
    <section className="mt-10 border-t border-dashed border-brand-base/30 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Eyebrow>Attachments ({sortedAttachments.length})</Eyebrow>
        {canAddMore && (
          <Button
            variant="outlineSquare"
            size="sm"
            disabled={isBusy}
            onClick={onAddAttachment}
          >
            <Lucide.Plus className="size-3.5" />
            <span>Add attachment</span>
          </Button>
        )}
      </div>

      {sortedAttachments.length === 0 ? (
        <div className="py-4">
          <MutedText>
            No notes, tags, or reference links attached to this task yet.
          </MutedText>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {sortedAttachments.map((attachment) => (
            <AttachmentCard
              key={attachment.id}
              attachment={attachment}
              isBusy={isBusy}
              onEdit={() => {
                onEditAttachment(attachment.id);
              }}
              onDelete={() => {
                onDeleteAttachment(attachment.id);
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
