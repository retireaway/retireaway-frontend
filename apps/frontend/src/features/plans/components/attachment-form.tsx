import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { Field, TextArea, TextInput } from "#/components/ui/field";
import { PageHeader } from "#/components/ui/page-header";
import { Spinner } from "#/components/ui/spinner";
import {
  ATTACHMENT_LINKS_COUNT_MAX,
  ATTACHMENT_TAGS_COUNT_MAX,
} from "#/config/constants";
import {
  type RawAttachmentLink,
  validateAttachmentFields,
  type ValidatedAttachmentFields,
} from "#/features/plans/utils/attachment-validation";

const EMPTY_TAGS: readonly string[] = [];
const EMPTY_LINKS: readonly RawAttachmentLink[] = [];

type DraftLinkRow = RawAttachmentLink & {
  readonly key: string;
};

function createEmptyLinkRow(): DraftLinkRow {
  return { key: crypto.randomUUID(), label: "", url: "" };
}

function AttachmentTagChipsList({
  tags,
  isBusy,
  onRemoveTag,
}: {
  readonly tags: readonly string[];
  readonly isBusy: boolean;
  readonly onRemoveTag: (tag: string) => void;
}) {
  if (tags.length === 0) {
    return undefined;
  }

  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1.5 border border-brand-base/25 bg-brand-surface px-2.5 py-1 font-roboto-mono text-[11px] text-brand-text"
        >
          <span>{tag}</span>
          <button
            type="button"
            disabled={isBusy}
            aria-label={`Remove tag ${tag}`}
            onClick={() => {
              onRemoveTag(tag);
            }}
            className="cursor-pointer text-brand-text-light hover:text-brand-accent"
          >
            <Lucide.X className="size-3" />
          </button>
        </span>
      ))}
    </div>
  );
}

function AttachmentTagsEditor({
  tags,
  isBusy,
  onTagsChange,
}: {
  readonly tags: readonly string[];
  readonly isBusy: boolean;
  readonly onTagsChange: (nextTags: readonly string[]) => void;
}) {
  const [draftTag, setDraftTag] = React.useState("");
  const canAddMore = tags.length < ATTACHMENT_TAGS_COUNT_MAX;

  function appendTag(): void {
    const trimmed = draftTag.trim();
    if (trimmed.length === 0 || !canAddMore) {
      return;
    }

    const hasDuplicate = tags.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!hasDuplicate) {
      onTagsChange([...tags, trimmed]);
    }

    setDraftTag("");
  }

  return (
    <Field.Group>
      <Field.MonoLabel>Tags (optional)</Field.MonoLabel>
      <div className="flex items-stretch gap-2">
        <TextInput
          disabled={isBusy || !canAddMore}
          value={draftTag}
          onChange={(event) => {
            setDraftTag(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== ",") {
              return;
            }

            event.preventDefault();
            appendTag();
          }}
          placeholder="e.g. embassy, checklist, quote"
          className="flex-1"
        />
        <Button
          type="button"
          variant="outlineSquare"
          disabled={isBusy || !canAddMore || draftTag.trim().length === 0}
          onClick={appendTag}
        >
          Add
        </Button>
      </div>

      <AttachmentTagChipsList
        tags={tags}
        isBusy={isBusy}
        onRemoveTag={(tag) => {
          onTagsChange(tags.filter((item) => item !== tag));
        }}
      />
    </Field.Group>
  );
}

function AttachmentLinkRowEditor({
  row,
  isBusy,
  onLabelChange,
  onUrlChange,
  onRemove,
}: {
  readonly row: DraftLinkRow;
  readonly isBusy: boolean;
  readonly onLabelChange: (value: string) => void;
  readonly onUrlChange: (value: string) => void;
  readonly onRemove: () => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-2 border border-brand-base/20 bg-brand-surface/40 p-3 sm:grid-cols-[1fr_1.4fr_auto]">
      <TextInput
        disabled={isBusy}
        value={row.label}
        onChange={(event) => {
          onLabelChange(event.target.value);
        }}
        placeholder="Label (optional)"
      />
      <TextInput
        type="url"
        disabled={isBusy}
        value={row.url}
        onChange={(event) => {
          onUrlChange(event.target.value);
        }}
        placeholder="https://example.com"
      />
      <button
        type="button"
        disabled={isBusy}
        aria-label="Remove link"
        onClick={onRemove}
        className="flex cursor-pointer items-center justify-center border border-brand-base/25 bg-brand-surface-light px-2.5 py-2 text-brand-text-muted transition-colors hover:border-brand-accent/60 hover:text-brand-accent disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Lucide.Trash2 className="size-3.5" />
      </button>
    </div>
  );
}

function AttachmentLinksEditor({
  links,
  isBusy,
  onLinksChange,
}: {
  readonly links: readonly DraftLinkRow[];
  readonly isBusy: boolean;
  readonly onLinksChange: (nextLinks: readonly DraftLinkRow[]) => void;
}) {
  const canAddMore = links.length < ATTACHMENT_LINKS_COUNT_MAX;

  return (
    <Field.Group>
      <div className="flex items-center justify-between gap-2">
        <Field.MonoLabel>Links (optional)</Field.MonoLabel>
        {canAddMore && (
          <Button
            type="button"
            variant="inlinePrimary"
            size="inline"
            disabled={isBusy}
            onClick={() => {
              onLinksChange([...links, createEmptyLinkRow()]);
            }}
          >
            <Lucide.Plus className="size-3" />
            <span>Add link</span>
          </Button>
        )}
      </div>

      {links.length === 0 ? (
        <p className="font-roboto-mono text-[11px] text-brand-text-light">
          No reference links added yet.
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {links.map((row) => (
            <AttachmentLinkRowEditor
              key={row.key}
              row={row}
              isBusy={isBusy}
              onLabelChange={(value) => {
                onLinksChange(
                  links.map((item) =>
                    item.key === row.key ? { ...item, label: value } : item,
                  ),
                );
              }}
              onUrlChange={(value) => {
                onLinksChange(
                  links.map((item) =>
                    item.key === row.key ? { ...item, url: value } : item,
                  ),
                );
              }}
              onRemove={() => {
                onLinksChange(links.filter((item) => item.key !== row.key));
              }}
            />
          ))}
        </div>
      )}
    </Field.Group>
  );
}

function AttachmentFormHeader({
  mode,
  taskName,
}: {
  readonly mode: "create" | "edit";
  readonly taskName: string;
}) {
  return (
    <PageHeader.Root className="border-b-0 pb-0">
      <PageHeader.Heading>
        <PageHeader.Title>
          {mode === "create" ? "New Attachment" : "Edit Attachment"}
        </PageHeader.Title>
        <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
          {mode === "create"
            ? `Attach notes, tags, or reference links to "${taskName}".`
            : `Update this attachment on "${taskName}".`}
        </PageHeader.Description>
      </PageHeader.Heading>
    </PageHeader.Root>
  );
}

function AttachmentFormTextFields({
  title,
  body,
  isBusy,
  onTitleChange,
  onBodyChange,
}: {
  readonly title: string;
  readonly body: string;
  readonly isBusy: boolean;
  readonly onTitleChange: (value: string) => void;
  readonly onBodyChange: (value: string) => void;
}) {
  return (
    <>
      <Field.Root>
        <Field.MonoLabel>Title</Field.MonoLabel>
        <TextInput
          required
          disabled={isBusy}
          value={title}
          onChange={(event) => {
            onTitleChange(event.target.value);
          }}
          placeholder="e.g. Consulate D7 checklist & fee schedule"
        />
      </Field.Root>

      <Field.Root>
        <Field.MonoLabel>Notes (optional)</Field.MonoLabel>
        <TextArea
          rows={5}
          disabled={isBusy}
          value={body}
          onChange={(event) => {
            onBodyChange(event.target.value);
          }}
          placeholder="Add details, quotes, phone numbers, or instructions."
        />
      </Field.Root>
    </>
  );
}

function AttachmentFormActions({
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
        <span>Save attachment</span>
      </Button>
    </div>
  );
}

type AttachmentFormProps = {
  readonly mode: "create" | "edit";
  readonly taskName: string;
  readonly initialTitle?: string | undefined;
  readonly initialBody?: string | undefined;
  readonly initialTags?: readonly string[] | undefined;
  readonly initialLinks?: readonly RawAttachmentLink[] | undefined;
  readonly isBusy: boolean;
  readonly serverErrorMessage: string | undefined;
  readonly onCancel: () => void;
  readonly onSubmit: (values: ValidatedAttachmentFields) => void;
};

function toDraftLinks(
  links: readonly RawAttachmentLink[],
): readonly DraftLinkRow[] {
  return links.map((item) => ({
    key: crypto.randomUUID(),
    label: item.label,
    url: item.url,
  }));
}

export function AttachmentForm({
  mode,
  taskName,
  initialTitle = "",
  initialBody = "",
  initialTags = EMPTY_TAGS,
  initialLinks = EMPTY_LINKS,
  isBusy,
  serverErrorMessage,
  onCancel,
  onSubmit,
}: AttachmentFormProps) {
  const [title, setTitle] = React.useState(initialTitle);
  const [body, setBody] = React.useState(initialBody);
  const [tags, setTags] = React.useState<readonly string[]>(initialTags);
  const [links, setLinks] = React.useState<readonly DraftLinkRow[]>(() =>
    toDraftLinks(initialLinks),
  );
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);
  const displayedError = validationMessage ?? serverErrorMessage;

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const validationResult = validateAttachmentFields({
      rawTitle: title,
      rawBody: body,
      rawTags: tags,
      rawLinks: links,
    });
    Result.match(validationResult, {
      onFailure(error) {
        setValidationMessage(error.message);
      },
      onSuccess(validated) {
        setValidationMessage(undefined);
        onSubmit(validated);
      },
    });
  }

  return (
    <div className="max-w-xl">
      <AttachmentFormHeader mode={mode} taskName={taskName} />

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
        {displayedError !== undefined && (
          <Callout variant="error">{displayedError}</Callout>
        )}
        <AttachmentFormTextFields
          title={title}
          body={body}
          isBusy={isBusy}
          onTitleChange={setTitle}
          onBodyChange={setBody}
        />
        <AttachmentTagsEditor
          tags={tags}
          isBusy={isBusy}
          onTagsChange={setTags}
        />
        <AttachmentLinksEditor
          links={links}
          isBusy={isBusy}
          onLinksChange={setLinks}
        />
        <AttachmentFormActions isBusy={isBusy} onCancel={onCancel} />
      </form>
    </div>
  );
}
