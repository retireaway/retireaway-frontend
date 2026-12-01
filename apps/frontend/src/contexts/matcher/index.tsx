import * as React from "react";
import * as Option from "effect/Option";
import { useSession } from "#/contexts/session";
import type { MatchCriteria } from "#/types/match-criteria";

const EMPTY_CRITERIA: MatchCriteria = {
  age: Option.none(),
  budget: Option.none(),
  climate: Option.none(),
  community: Option.none(),
  continents: Option.none(),
  disqualifiers: Option.none(),
  english: Option.none(),
  household: Option.none(),
  priorities: Option.none(),
  priorityHighest: Option.none(),
  priorityLowest: Option.none(),
  property: Option.none(),
  purchase: Option.none(),
  rent: Option.none(),
  setting: Option.none(),
  tax: Option.none(),
  timeline: Option.none(),
  visa: Option.none(),
};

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
      : EMPTY_CRITERIA;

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
