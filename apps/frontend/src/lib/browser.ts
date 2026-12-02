import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Result from "effect/Result";
import {
  ClipboardError,
  CodecError,
  StorageError,
} from "#/types/errors";
import { assertNonEmptyString } from "#/utils/assert";

// Fallible browser boundaries wrapped as typed Result / Effect values.
// Never swallow storage, clipboard, or base64 errors silently.

export function readLocalStorage(
  key: string,
): Result.Result<Option.Option<string>, StorageError> {
  assertNonEmptyString(key, "localStorage key");
  return Result.try({
    try: () => Option.fromNullishOr(globalThis.localStorage.getItem(key)),
    catch: (cause) =>
      new StorageError({
        key,
        message: `Failed to read localStorage key "${key}"`,
        cause,
      }),
  });
}

export function writeLocalStorage(
  key: string,
  value: string,
): Result.Result<void, StorageError> {
  assertNonEmptyString(key, "localStorage key");
  return Result.try({
    try() {
      globalThis.localStorage.setItem(key, value);
    },
    catch: (cause) =>
      new StorageError({
        key,
        message: `Failed to write localStorage key "${key}"`,
        cause,
      }),
  });
}

export function removeLocalStorage(
  key: string,
): Result.Result<void, StorageError> {
  assertNonEmptyString(key, "localStorage key");
  return Result.try({
    try() {
      globalThis.localStorage.removeItem(key);
    },
    catch: (cause) =>
      new StorageError({
        key,
        message: `Failed to remove localStorage key "${key}"`,
        cause,
      }),
  });
}

export function copyToClipboardEffect(
  text: string,
): Effect.Effect<void, ClipboardError> {
  assertNonEmptyString(text, "clipboard text");
  return Effect.tryPromise({
    try: async () => globalThis.navigator.clipboard.writeText(text),
    catch: (cause) =>
      new ClipboardError({
        message: "Unable to copy link to clipboard.",
        cause,
      }),
  });
}

export function encodeBase64Json(
  payload: unknown,
): Result.Result<string, CodecError> {
  return Result.try({
    try: () => encodeURIComponent(btoa(JSON.stringify(payload))),
    catch: (cause) =>
      new CodecError({
        target: "Base64JsonEncode",
        message: "Failed to encode calculator parameters.",
        cause,
      }),
  });
}

export function decodeBase64Json(
  encoded: string,
): Result.Result<unknown, CodecError> {
  return Result.try({
    try: () => JSON.parse(atob(decodeURIComponent(encoded))) as unknown,
    catch: (cause) =>
      new CodecError({
        target: "Base64JsonDecode",
        message: "Invalid or corrupted URL parameters.",
        cause,
      }),
  });
}
