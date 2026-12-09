import * as Schema from "effect/Schema";

// Domain error hierarchy modeled with Effect Schema.TaggedError so every
// failure across API, storage, decoding, and validation is an inspectable value.

export class AuthError extends Schema.TaggedError<AuthError>()("AuthError", {
  operation: Schema.Literals([
    "SignInGoogle",
    "EmailLinkSend",
    "EmailLinkVerify",
    "SignOut",
  ]),
  message: Schema.String,
  cause: Schema.optional(Schema.Defect()),
}) {}

export class ProfileError extends Schema.TaggedError<ProfileError>()(
  "ProfileError",
  {
    operation: Schema.Literals([
      "ProfileCreate",
      "ProfileUpdate",
      "SavedCreate",
      "SavedRemove",
      "MatchmakerUpdate",
      "PlanCreate",
      "PlanUpdate",
      "PlanRemove",
      "TaskCreate",
      "TaskUpdate",
      "TaskRemove",
      "AttachmentCreate",
      "AttachmentUpdate",
      "AttachmentRemove",
    ]),
    message: Schema.String,
    cause: Schema.optional(Schema.Defect()),
  },
) {}

export class ValidationError extends Schema.TaggedError<ValidationError>()(
  "ValidationError",
  {
    field: Schema.String,
    message: Schema.String,
  },
) {}

export class CodecError extends Schema.TaggedError<CodecError>()("CodecError", {
  target: Schema.String,
  message: Schema.String,
  cause: Schema.optional(Schema.Defect()),
}) {}

export class StorageError extends Schema.TaggedError<StorageError>()(
  "StorageError",
  {
    key: Schema.String,
    message: Schema.String,
    cause: Schema.optional(Schema.Defect()),
  },
) {}

export class ClipboardError extends Schema.TaggedError<ClipboardError>()(
  "ClipboardError",
  {
    message: Schema.String,
    cause: Schema.optional(Schema.Defect()),
  },
) {}

export class NotFoundError extends Schema.TaggedError<NotFoundError>()(
  "NotFoundError",
  {
    entity: Schema.Literals(["Country", "Specialist", "Plan", "Task"]),
    identifier: Schema.String,
  },
) {}

export type AppError =
  | AuthError
  | ProfileError
  | ValidationError
  | CodecError
  | StorageError
  | ClipboardError
  | NotFoundError;
