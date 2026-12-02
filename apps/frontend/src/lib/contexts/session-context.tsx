import * as React from "react";
import { subscribeSession } from "#/lib/api/session-service";
import type { Session } from "#/types/profile";

const SessionReactContext = React.createContext<Session>({
  tag: "Loading",
});

export function SessionProvider({ children }: React.PropsWithChildren) {
  const [session, setSession] = React.useState<Session>({
    tag: "Loading",
  });

  React.useEffect(
    () =>
      subscribeSession((nextSession) => {
        setSession(nextSession);
      }),
    [],
  );

  return <SessionReactContext value={session}>{children}</SessionReactContext>;
}

export function useSession(): Session {
  return React.use(SessionReactContext);
}
