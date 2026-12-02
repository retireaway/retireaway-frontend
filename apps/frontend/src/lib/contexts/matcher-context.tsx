import * as React from "react";
import { Frame } from "#/components/ui/frame";
import { LoadingLabel } from "#/components/ui/spinner";
import { useSession } from "#/lib/contexts/session-context";
import {
  createEmptyMatchCriteria,
  type MatchCriteria,
} from "#/types/match-criteria";
import { assertDefined } from "#/utils/assert";

type MatcherContextValue = {
  readonly criteria: MatchCriteria;
  readonly setCriteria: (criteria: MatchCriteria) => void;
};

const MatcherReactContext = React.createContext<
  MatcherContextValue | undefined
>(undefined);

export function MatcherProvider({ children }: React.PropsWithChildren) {
  const session = useSession();
  const [localCriteria, setLocalCriteria] = React.useState<
    MatchCriteria | undefined
  >(undefined);

  if (session.tag === "Loading") {
    return (
      <Frame.Shell>
        <Frame.Main className="items-center justify-center py-24">
          <LoadingLabel label="Loading workspace..." />
        </Frame.Main>
      </Frame.Shell>
    );
  }

  const persistedCriteria =
    session.tag === "Authenticated" && session.profile !== undefined
      ? session.profile.matchmaker
      : createEmptyMatchCriteria();

  return (
    <MatcherReactContext
      value={{
        criteria: localCriteria ?? persistedCriteria,
        setCriteria: setLocalCriteria,
      }}
    >
      {children}
    </MatcherReactContext>
  );
}

export function useMatcher(): readonly [
  MatchCriteria,
  (criteria: MatchCriteria) => void,
] {
  const context = React.use(MatcherReactContext);
  assertDefined(context, "useMatcher must be used within MatcherProvider");
  return [context.criteria, context.setCriteria] as const;
}
