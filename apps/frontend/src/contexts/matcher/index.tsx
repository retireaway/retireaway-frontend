import * as React from "react";
import { useSession } from "#/contexts/session";
import type { MatchCriteria } from "#/types/match-criteria";

type ContextT = {
  criteria: MatchCriteria;
  setCriteria: (criteria: MatchCriteria) => void;
};

const Context = React.createContext<ContextT | undefined>(undefined);

export function MatcherContext({ children }: React.PropsWithChildren) {
  const session = useSession();
  const [criteria, setCriteria] = React.useState<undefined | MatchCriteria>(
    undefined,
  );

  if (session.tag === "Loading") {
    return "loading saving match criteria...";
  }

  const initialCriteria =
    session.tag === "Authenticated" && session.profile !== undefined
      ? session.profile.matchmaker
      : {};

  return (
    <Context
      value={{
        criteria: criteria ?? initialCriteria,
        setCriteria,
      }}
    >
      {children}
    </Context>
  );
}

export function useMatcher() {
  const context = React.use(Context);

  if (context === undefined) {
    throw new Error("Missing Matcher Context Provider");
  }

  return [context.criteria, context.setCriteria] as const;
}
