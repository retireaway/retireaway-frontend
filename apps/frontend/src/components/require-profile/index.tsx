import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useSession } from "#/contexts/session";
import type { Profile } from "#/types/profile";

type AuthenticatedProps = {
  readonly uid: string;
  readonly email: string;
  readonly profile: Profile;
};

type RequireProfileProps = {
  readonly children: (session: AuthenticatedProps) => React.ReactNode;
};

export function RequireProfile({ children }: RequireProfileProps) {
  const session = useSession();

  switch (session.tag) {
    case "Loading": {
      return (
        <div className="flex min-h-svh items-center justify-center bg-brand-surface-light">
          <div className="flex items-center gap-2 font-roboto-mono text-xs text-brand-text-muted">
            <Lucide.LoaderCircle className="size-4 animate-spin stroke-brand-primary" />
            <span>Loading workspace...</span>
          </div>
        </div>
      );
    }

    case "NotAuthenticated": {
      return <Wouter.Redirect to="/auth/login" />;
    }

    case "Authenticated": {
      if (session.profile === undefined) {
        return <Wouter.Redirect to="/user/onboard" />;
      }

      return (
        <>
          {children({
            uid: session.uid,
            email: session.email,
            profile: session.profile,
          })}
        </>
      );
    }
  }
}
