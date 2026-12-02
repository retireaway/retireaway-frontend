import * as Result from "effect/Result";
import * as React from "react";
import * as Wouter from "wouter";
import { paths } from "#/config/paths";
import {
  createSavedEffect,
  removeSavedEffect,
} from "#/lib/api/profile-service";
import { useSession } from "#/lib/contexts/session-context";
import { runAppEffect } from "#/lib/runtime";
import type { SavedKind } from "#/types/profile";

export type ToggleSaveState = {
  readonly isSaved: boolean;
  readonly isPending: boolean;
  readonly errorMessage: string | undefined;
  readonly toggleSave: () => void;
};

export function useToggleSave(
  itemId: string,
  kind: SavedKind,
): ToggleSaveState {
  const session = useSession();
  const [location, navigate] = Wouter.useLocation();
  const [isPending, setIsPending] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const isSaved =
    session.tag === "Authenticated" &&
    session.profile?.saved[itemId] !== undefined;

  function toggleSave(): void {
    if (isPending || session.tag === "Loading") {
      return;
    }

    if (session.tag === "NotAuthenticated") {
      navigate(paths.auth.login.getHref(location));
      return;
    }

    if (session.profile === undefined) {
      navigate(paths.auth.onboard.getHref(location));
      return;
    }

    setIsPending(true);
    setErrorMessage(undefined);

    const effect = isSaved
      ? removeSavedEffect(session.uid, itemId)
      : createSavedEffect(session.uid, itemId, kind);

    void runAppEffect(effect).then((result) => {
      setIsPending(false);
      Result.match(result, {
        onFailure(error) {
          setErrorMessage(error.message);
        },
        onSuccess() {
          setErrorMessage(undefined);
        },
      });
    });
  }

  return { isSaved, isPending, errorMessage, toggleSave };
}
