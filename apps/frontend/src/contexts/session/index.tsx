import * as React from "react";
import { type Session, subscribeSession } from "#/lib/firebase";

const Context = React.createContext<Session>({
  tag: "Loading",
});

export function SessionContext({ children }: React.PropsWithChildren) {
  const [session, setSession] = React.useState<Session>({
    tag: "Loading",
  });

  React.useEffect(
    () =>
      subscribeSession((next) => {
        setSession(next);
      }),
    [],
  );

  return <Context value={session}>{children}</Context>;
}

export function useSession(): Session {
  const session = React.use(Context);
  return session;
}
