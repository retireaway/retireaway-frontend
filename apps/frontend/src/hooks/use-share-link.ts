import * as Effect from "effect/Effect";
import * as Result from "effect/Result";
import * as React from "react";
import { SHARE_FEEDBACK_DURATION_MS } from "#/config/constants";
import { copyToClipboardEffect } from "#/lib/browser";

export type ShareCopyStatus = "Idle" | "Copied" | "Failed";

export function useShareLink(): {
  readonly status: ShareCopyStatus;
  readonly copyUrl: (url: string) => void;
} {
  const [status, setStatus] = React.useState<ShareCopyStatus>("Idle");
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  React.useEffect(
    () => () => {
      if (timeoutRef.current !== undefined) {
        clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  function copyUrl(url: string): void {
    void Effect.runPromise(copyToClipboardEffect(url).pipe(Effect.result)).then(
      (result) => {
        if (timeoutRef.current !== undefined) {
          clearTimeout(timeoutRef.current);
        }

        const nextStatus: ShareCopyStatus = Result.isSuccess(result)
          ? "Copied"
          : "Failed";
        setStatus(nextStatus);

        timeoutRef.current = setTimeout(() => {
          setStatus("Idle");
        }, SHARE_FEEDBACK_DURATION_MS);
      },
    );
  }

  return { status, copyUrl };
}
