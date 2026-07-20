import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Page } from "#/components/page";
import { signOut } from "#/lib/firebase";
import { useSession } from "#/contexts/session";

export function Dashboard() {
  const session = useSession();

  type Status = "Initial" | "Pending" | "Success" | "Failure";
  const [status, setStatus] = React.useState<Status>("Initial");

  console.log(session);

  switch (session.tag) {
    case "Loading": {
      return (
        <Page>
          <p className="text-xs text-neutral-600">loading...</p>
        </Page>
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
        <Page>
          <div className="mx-auto flex w-full max-w-280 flex-col px-6 py-12">
            <header>
              <h1>Dashboard</h1>
              <p>{session.email}</p>
              <p>{session.profile.name}</p>
            </header>

            {status === "Initial" && (
              <button
                type="button"
                className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-primary/10 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-900"
                onClick={() => {
                  setStatus(() => "Pending");
                  signOut()
                    .then(() => {
                      console.log("signed out");
                      setStatus(() => "Success");
                    })
                    .catch((error: unknown) => {
                      console.error("sign out failure", error);
                      setStatus(() => "Initial");
                    });
                }}
              >
                Sign out
                <Lucide.ArrowRight className="size-4 stroke-neutral-900" />
              </button>
            )}

            {status === "Pending" && (
              <button
                disabled
                type="button"
                className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-neutral-100 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-400"
              >
                <span>Signing out</span>
                <Lucide.LoaderCircle className="size-3.5 animate-spin stroke-neutral-400" />
              </button>
            )}
          </div>
        </Page>
      );
    }
  }
}
