import * as Result from "effect/Result";
import {
  ATTACHMENT_BODY_LENGTH_MAX,
  ATTACHMENT_LINK_LABEL_LENGTH_MAX,
  ATTACHMENT_LINK_URL_LENGTH_MAX,
  ATTACHMENT_LINKS_COUNT_MAX,
  ATTACHMENT_TAG_LENGTH_MAX,
  ATTACHMENT_TAGS_COUNT_MAX,
  ATTACHMENT_TITLE_LENGTH_MAX,
} from "#/config/constants";
import { ValidationError } from "#/types/errors";
import type { AttachmentLink } from "#/types/workspace";

export type RawAttachmentLink = {
  readonly label: string;
  readonly url: string;
};

export type ValidatedAttachmentFields = {
  readonly title: string;
  readonly body: string;
  readonly tags: readonly string[];
  readonly links: readonly AttachmentLink[];
};

function validateAttachmentTags(
  rawTags: readonly string[],
): Result.Result<readonly string[], ValidationError> {
  const seen = new Set<string>();
  const cleaned: string[] = [];

  for (const rawTag of rawTags) {
    const trimmed = rawTag.trim();
    if (trimmed.length === 0) {
      continue;
    }

    if (trimmed.length > ATTACHMENT_TAG_LENGTH_MAX) {
      return Result.fail(
        new ValidationError({
          field: "tags",
          message: `Each tag must be ${String(ATTACHMENT_TAG_LENGTH_MAX)} characters or fewer.`,
        }),
      );
    }

    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      cleaned.push(trimmed);
    }
  }

  if (cleaned.length > ATTACHMENT_TAGS_COUNT_MAX) {
    return Result.fail(
      new ValidationError({
        field: "tags",
        message: `You can add up to ${String(ATTACHMENT_TAGS_COUNT_MAX)} tags per attachment.`,
      }),
    );
  }

  return Result.succeed(cleaned);
}

function parseSafeHttpUrl(
  rawUrl: string,
): Result.Result<URL, ValidationError> {
  if (rawUrl.length > ATTACHMENT_LINK_URL_LENGTH_MAX) {
    return Result.fail(
      new ValidationError({
        field: "links",
        message: `Link URL must be ${String(ATTACHMENT_LINK_URL_LENGTH_MAX)} characters or fewer.`,
      }),
    );
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return Result.fail(
        new ValidationError({
          field: "links",
          message: "Links must start with https:// or http://.",
        }),
      );
    }

    return Result.succeed(parsed);
  } catch {
    return Result.fail(
      new ValidationError({
        field: "links",
        message: `Enter a valid URL (for example, https://example.com) instead of "${rawUrl}".`,
      }),
    );
  }
}

function validateAttachmentLinks(
  rawLinks: readonly RawAttachmentLink[],
): Result.Result<readonly AttachmentLink[], ValidationError> {
  const cleaned: AttachmentLink[] = [];

  for (const row of rawLinks) {
    const trimmedUrl = row.url.trim();
    const trimmedLabel = row.label.trim();
    if (trimmedUrl.length === 0 && trimmedLabel.length === 0) {
      continue;
    }

    if (trimmedUrl.length === 0) {
      return Result.fail(
        new ValidationError({
          field: "links",
          message: "Each link row with a label also needs a URL.",
        }),
      );
    }

    if (trimmedLabel.length > ATTACHMENT_LINK_LABEL_LENGTH_MAX) {
      return Result.fail(
        new ValidationError({
          field: "links",
          message: `Link label must be ${String(ATTACHMENT_LINK_LABEL_LENGTH_MAX)} characters or fewer.`,
        }),
      );
    }

    const parsedResult = parseSafeHttpUrl(trimmedUrl);
    if (Result.isFailure(parsedResult)) {
      return Result.fail(parsedResult.failure);
    }

    const parsedUrl = parsedResult.success;
    cleaned.push({
      label: trimmedLabel.length > 0 ? trimmedLabel : parsedUrl.hostname,
      url: parsedUrl.href,
    });
  }

  if (cleaned.length > ATTACHMENT_LINKS_COUNT_MAX) {
    return Result.fail(
      new ValidationError({
        field: "links",
        message: `You can add up to ${String(ATTACHMENT_LINKS_COUNT_MAX)} links per attachment.`,
      }),
    );
  }

  return Result.succeed(cleaned);
}

export function validateAttachmentFields({
  rawTitle,
  rawBody,
  rawTags,
  rawLinks,
}: {
  readonly rawTitle: string;
  readonly rawBody: string;
  readonly rawTags: readonly string[];
  readonly rawLinks: readonly RawAttachmentLink[];
}): Result.Result<ValidatedAttachmentFields, ValidationError> {
  const title = rawTitle.trim();
  if (title.length === 0) {
    return Result.fail(
      new ValidationError({
        field: "title",
        message: "Attachment title is required.",
      }),
    );
  }

  if (title.length > ATTACHMENT_TITLE_LENGTH_MAX) {
    return Result.fail(
      new ValidationError({
        field: "title",
        message: `Title must be ${String(ATTACHMENT_TITLE_LENGTH_MAX)} characters or fewer.`,
      }),
    );
  }

  const body = rawBody.trim();
  if (body.length > ATTACHMENT_BODY_LENGTH_MAX) {
    return Result.fail(
      new ValidationError({
        field: "body",
        message: `Notes must be ${String(ATTACHMENT_BODY_LENGTH_MAX)} characters or fewer.`,
      }),
    );
  }

  return validateAttachmentTags(rawTags).pipe(
    Result.flatMap((tags) =>
      Result.map(validateAttachmentLinks(rawLinks), (links) => ({
        title,
        body,
        tags,
        links,
      })),
    ),
  );
}
