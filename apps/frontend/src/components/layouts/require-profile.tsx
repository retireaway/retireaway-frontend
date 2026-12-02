import * as React from "react";
import * as Wouter from "wouter";
import { Frame } from "#/components/ui/frame";
import { LoadingLabel } from "#/components/ui/spinner";
import { paths } from "#/config/paths";
import { useSession } from "#/lib/contexts/session-context";
import type { Profile } from "#/types/profile";

export type AuthenticatedProfileSession = {
  readonly uid: string;
  readonly email: string;
  readonly profile: Profile;
};

export function RequireProfile({
  children,
}: {
  readonly children: (session: AuthenticatedProfileSession) => React.ReactNode;
}) {
  const session = useSession();
  const [location] = Wouter.useLocation();

  switch (session.tag) {
    case "Loading": {
      return (
        <Frame.Shell>
          <Frame.Main className="items-center justify-center py-24">
            <LoadingLabel label="Loading workspace..." />
          </Frame.Main>
        </Frame.Shell>
      );
    }

    case "NotAuthenticated": {
      return <Wouter.Redirect to={paths.auth.login.getHref(location)} />;
    }

    case "Authenticated": {
      if (session.profile === undefined) {
        return <Wouter.Redirect to={paths.auth.onboard.getHref(location)} />;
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
