import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AuthFrame } from "#/components/layouts/auth-frame";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { LoadingLabel } from "#/components/ui/spinner";
import { Eyebrow, MutedText, PageTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { OnboardProfileForm } from "#/features/auth/components/onboard-form";
import { sanitizeResumePath } from "#/features/auth/utils/auth-storage";
import { signOutEffect } from "#/lib/api/auth-service";
import { createProfileEffect } from "#/lib/api/profile-service";
import { useSession } from "#/lib/contexts/session-context";
import { runAppEffect } from "#/lib/runtime";
import type { ProfileFormFields } from "#/types/profile";

type OnboardStatus =
  | { readonly tag: "Initial" }
  | { readonly tag: "Pending" }
  | { readonly tag: "Success"; readonly name: string }
  | { readonly tag: "Failure"; readonly message: string };

function OnboardSignOutButton({
  onSignOut,
}: {
  readonly onSignOut: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSignOut}
      className="flex cursor-pointer items-center gap-1.5 border-l border-dashed border-brand-base/30 px-4 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text"
    >
      <Lucide.LogOut className="size-3.5" />
      <span>Sign out</span>
    </button>
  );
}

function OnboardStatusContent({
  status,
  submittedValues,
  onSubmit,
  onRetry,
}: {
  readonly status: OnboardStatus;
  readonly submittedValues: ProfileFormFields | undefined;
  readonly onSubmit: (values: ProfileFormFields) => void;
  readonly onRetry: () => void;
}) {
  if (status.tag === "Success") {
    return (
      <div>
        <Eyebrow tone="primary">Profile Ready</Eyebrow>
        <PageTitle className="mt-1.5">
          Welcome, {status.name.trim().split(/\s+/v, 1)[0]}
        </PageTitle>
        <MutedText className="mt-2.5 sm:text-sm">
          Your profile is set up. Redirecting to your workspace now.
        </MutedText>
      </div>
    );
  }

  if (status.tag === "Failure") {
    return (
      <div>
        <Eyebrow tone="accent">Setup Failed</Eyebrow>
        <PageTitle className="mt-1.5">Could not save profile</PageTitle>
        <Callout variant="error" className="mt-4">
          {status.message}
        </Callout>
        <Button variant="accent" size="lg" onClick={onRetry} className="mt-6">
          <Lucide.RefreshCcw className="size-4" />
          <span>Try again</span>
        </Button>
      </div>
    );
  }

  return (
    <OnboardProfileForm
      initialValues={submittedValues}
      isPending={status.tag === "Pending"}
      onSubmit={onSubmit}
    />
  );
}

function useOnboardController(
  authenticatedUid: string | undefined,
  destinationPath: string,
) {
  const [, navigate] = Wouter.useLocation();
  const [status, setStatus] = React.useState<OnboardStatus>({ tag: "Initial" });
  const [submittedValues, setSubmittedValues] = React.useState<
    ProfileFormFields | undefined
  >(undefined);

  function createProfile(values: ProfileFormFields): void {
    if (authenticatedUid === undefined) {
      return;
    }

    setSubmittedValues(values);
    setStatus({ tag: "Pending" });

    void runAppEffect(createProfileEffect(authenticatedUid, values)).then(
      (result) => {
        Result.match(result, {
          onFailure(error) {
            setStatus({ tag: "Failure", message: error.message });
          },
          onSuccess() {
            setStatus({ tag: "Success", name: values.name });
            navigate(destinationPath, { replace: true });
          },
        });
      },
    );
  }

  function signOut(): void {
    void runAppEffect(signOutEffect()).then((result) => {
      if (Result.isSuccess(result)) {
        navigate(paths.auth.login.getHref(), { replace: true });
      }
    });
  }

  return {
    status,
    submittedValues,
    createProfile,
    signOut,
    resetStatus() {
      setStatus({ tag: "Initial" });
    },
  };
}

export function OnboardView() {
  const session = useSession();
  const [parameters] = Wouter.useSearchParams();
  const resumePath = sanitizeResumePath(parameters.get("resume"));
  const destinationPath = resumePath ?? paths.workspace.getHref();
  const authenticatedUid =
    session.tag === "Authenticated" ? session.uid : undefined;
  const controller = useOnboardController(authenticatedUid, destinationPath);

  switch (session.tag) {
    case "Loading": {
      return (
        <AuthFrame hasAside={false}>
          <LoadingLabel label="Loading account..." />
        </AuthFrame>
      );
    }

    case "NotAuthenticated": {
      return <Wouter.Redirect to={paths.auth.login.getHref()} replace />;
    }

    case "Authenticated": {
      if (session.profile !== undefined && controller.status.tag === "Initial") {
        return <Wouter.Redirect to={destinationPath} replace />;
      }

      return (
        <AuthFrame
          hasAside={false}
          topRight={<OnboardSignOutButton onSignOut={controller.signOut} />}
        >
          <div className="w-full max-w-xl">
            <OnboardStatusContent
              status={controller.status}
              submittedValues={controller.submittedValues}
              onSubmit={controller.createProfile}
              onRetry={controller.resetStatus}
            />
          </div>
        </AuthFrame>
      );
    }
  }
}
