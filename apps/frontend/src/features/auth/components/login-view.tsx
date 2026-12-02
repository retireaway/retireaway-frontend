import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { GoogleLogo } from "#/assets/icons/google-logo";
import { AuthFrame } from "#/components/layouts/auth-frame";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { Field, TextInput } from "#/components/ui/field";
import { Spinner } from "#/components/ui/spinner";
import { Eyebrow, MutedText, PageTitle } from "#/components/ui/typography";
import { AUTH_RESEND_COOLDOWN_SECONDS } from "#/config/constants";
import { paths } from "#/config/paths";
import {
  persistAuthEmail,
  readStoredAuthEmail,
  resolvePostSignInDestination,
  sanitizeResumePath,
} from "#/features/auth/utils/auth-storage";
import {
  sendEmailLinkEffect,
  signInGoogleEffect,
} from "#/lib/api/auth-service";
import { runAppEffect } from "#/lib/runtime";
import { validateEmail } from "#/utils/email";

type LoginStatus =
  | { readonly tag: "Initial" }
  | { readonly tag: "Pending"; readonly provider: "Google" | "Email" }
  | { readonly tag: "Sent"; readonly email: string }
  | { readonly tag: "Failure"; readonly message: string };

function MagicLinkEmailForm({
  email,
  validationMessage,
  isBusy,
  isSendingEmail,
  onEmailChange,
  onSubmit,
}: {
  readonly email: string;
  readonly validationMessage: string | undefined;
  readonly isBusy: boolean;
  readonly isSendingEmail: boolean;
  readonly onEmailChange: (next: string) => void;
  readonly onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <Field.Root>
        <Field.MonoLabel>Email Address</Field.MonoLabel>
        <TextInput
          required
          disabled={isBusy}
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            onEmailChange(event.target.value);
          }}
          placeholder="you@example.com"
        />
        {validationMessage !== undefined && (
          <Field.Error>{validationMessage}</Field.Error>
        )}
      </Field.Root>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isBusy}
        className="w-full"
      >
        {isSendingEmail ? (
          <>
            <Spinner className="stroke-white" />
            <span>Sending magic link...</span>
          </>
        ) : (
          <>
            <span>Send magic link</span>
            <Lucide.ArrowRight className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}

function LoginFormPanel({
  email,
  validationMessage,
  pendingProvider,
  onEmailChange,
  onGoogleSignIn,
  onEmailSubmit,
}: {
  readonly email: string;
  readonly validationMessage: string | undefined;
  readonly pendingProvider: "Google" | "Email" | undefined;
  readonly onEmailChange: (next: string) => void;
  readonly onGoogleSignIn: () => void;
  readonly onEmailSubmit: (
    event: React.SyntheticEvent<HTMLFormElement>,
  ) => void;
}) {
  const isBusy = pendingProvider !== undefined;

  return (
    <div>
      <Eyebrow>Sign In</Eyebrow>
      <PageTitle className="mt-1.5">Welcome to RetireAway</PageTitle>
      <MutedText className="mt-2.5 sm:text-sm">
        Sign in or create an account to save matches, build retirement plans,
        and track your relocation tasks.
      </MutedText>

      <Button
        variant="secondary"
        size="lg"
        disabled={isBusy}
        onClick={onGoogleSignIn}
        className="mt-7 w-full gap-2.5 text-sm font-medium"
      >
        {pendingProvider === "Google" ? (
          <>
            <Spinner />
            <span>Signing in with Google...</span>
          </>
        ) : (
          <>
            <GoogleLogo className="size-4" />
            <span>Continue with Google</span>
          </>
        )}
      </Button>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-brand-base/15" />
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-lighter uppercase">
          or with email
        </span>
        <div className="h-px flex-1 bg-brand-base/15" />
      </div>

      <MagicLinkEmailForm
        email={email}
        validationMessage={validationMessage}
        isBusy={isBusy}
        isSendingEmail={pendingProvider === "Email"}
        onEmailChange={onEmailChange}
        onSubmit={onEmailSubmit}
      />
    </div>
  );
}

function MagicLinkSentPanel({
  email,
  onResend,
  onChangeEmail,
}: {
  readonly email: string;
  readonly onResend: () => void;
  readonly onChangeEmail: () => void;
}) {
  const [secondsRemaining, setSecondsRemaining] = React.useState(
    AUTH_RESEND_COOLDOWN_SECONDS,
  );

  React.useEffect(() => {
    if (secondsRemaining === 0) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setSecondsRemaining((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [secondsRemaining]);

  return (
    <div>
      <Eyebrow tone="primary">Magic Link Sent</Eyebrow>
      <PageTitle className="mt-1.5">Check your inbox</PageTitle>
      <MutedText className="mt-2.5 sm:text-sm">
        We sent a sign-in link to{" "}
        <strong className="font-medium text-brand-text">{email}</strong>. Open
        the email and click the link to sign in.
      </MutedText>

      <Callout
        variant="primary"
        icon={<Lucide.Info className="size-4" />}
        className="mt-6"
      >
        No password required. The sign-in link remains valid for 15 minutes.
      </Callout>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-base/15 pt-4">
        <Button variant="inlineMuted" onClick={onChangeEmail}>
          Use another email
        </Button>

        {secondsRemaining === 0 ? (
          <Button variant="secondary" size="sm" onClick={onResend}>
            <Lucide.RefreshCcw className="size-3" />
            <span>Resend link</span>
          </Button>
        ) : (
          <span className="font-roboto-mono text-xs text-brand-text-lighter">
            Resend in {secondsRemaining}s
          </span>
        )}
      </div>
    </div>
  );
}

function LoginFailurePanel({
  message,
  onRetry,
}: {
  readonly message: string;
  readonly onRetry: () => void;
}) {
  return (
    <div>
      <Eyebrow tone="accent">Sign-In Failed</Eyebrow>
      <PageTitle className="mt-1.5">Something went wrong</PageTitle>
      <Callout variant="error" className="mt-5">
        {message}
      </Callout>
      <Button
        variant="accent"
        size="lg"
        onClick={onRetry}
        className="mt-6 w-full"
      >
        <Lucide.RefreshCcw className="size-4" />
        <span>Try again</span>
      </Button>
    </div>
  );
}

function LoginStatusContent({
  status,
  emailInput,
  validationMessage,
  onEmailChange,
  onGoogleSignIn,
  onDispatchMagicLink,
  onResetStatus,
}: {
  readonly status: LoginStatus;
  readonly emailInput: string;
  readonly validationMessage: string | undefined;
  readonly onEmailChange: (next: string) => void;
  readonly onGoogleSignIn: () => void;
  readonly onDispatchMagicLink: (rawEmail: string) => void;
  readonly onResetStatus: () => void;
}) {
  if (status.tag === "Sent") {
    return (
      <MagicLinkSentPanel
        email={status.email}
        onResend={() => {
          onDispatchMagicLink(status.email);
        }}
        onChangeEmail={onResetStatus}
      />
    );
  }

  if (status.tag === "Failure") {
    return (
      <LoginFailurePanel message={status.message} onRetry={onResetStatus} />
    );
  }

  return (
    <LoginFormPanel
      email={emailInput}
      validationMessage={validationMessage}
      pendingProvider={status.tag === "Pending" ? status.provider : undefined}
      onEmailChange={onEmailChange}
      onGoogleSignIn={onGoogleSignIn}
      onEmailSubmit={(event) => {
        event.preventDefault();
        onDispatchMagicLink(emailInput);
      }}
    />
  );
}

function sendMagicLinkRequest({
  validEmail,
  resumePath,
  onSent,
  onFailure,
}: {
  readonly validEmail: string;
  readonly resumePath: string | undefined;
  readonly onSent: (email: string) => void;
  readonly onFailure: (message: string) => void;
}): void {
  const redirectUrl = `${globalThis.location.origin}${paths.auth.verify.getHref(resumePath)}`;

  void runAppEffect(sendEmailLinkEffect(validEmail, redirectUrl)).then(
    (result) => {
      Result.match(result, {
        onFailure(error) {
          onFailure(error.message);
        },
        onSuccess() {
          persistAuthEmail(validEmail);
          onSent(validEmail);
        },
      });
    },
  );
}

function useLoginController(resumePath: string | undefined) {
  const [, navigate] = Wouter.useLocation();
  const [status, setStatus] = React.useState<LoginStatus>({ tag: "Initial" });
  const [emailInput, setEmailInput] = React.useState<string>(
    () => readStoredAuthEmail() ?? "",
  );
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);

  function handleGoogleSignIn(): void {
    setValidationMessage(undefined);
    setStatus({ tag: "Pending", provider: "Google" });

    void runAppEffect(signInGoogleEffect()).then((result) => {
      Result.match(result, {
        onFailure(error) {
          setStatus({ tag: "Failure", message: error.message });
        },
        onSuccess({ isNewUser }) {
          navigate(resolvePostSignInDestination(isNewUser, resumePath), {
            replace: true,
          });
        },
      });
    });
  }

  function dispatchMagicLink(rawEmail: string): void {
    Result.match(validateEmail(rawEmail), {
      onFailure(error) {
        setValidationMessage(error.message);
      },
      onSuccess(validEmail) {
        setValidationMessage(undefined);
        setStatus({ tag: "Pending", provider: "Email" });
        sendMagicLinkRequest({
          validEmail,
          resumePath,
          onSent(sentEmail) {
            setEmailInput(sentEmail);
            setStatus({ tag: "Sent", email: sentEmail });
          },
          onFailure(message) {
            setStatus({ tag: "Failure", message });
          },
        });
      },
    });
  }

  return {
    status,
    emailInput,
    validationMessage,
    setEmailInput,
    handleGoogleSignIn,
    dispatchMagicLink,
    resetStatus() {
      setStatus({ tag: "Initial" });
    },
  };
}

export function LoginView() {
  const [parameters] = Wouter.useSearchParams();
  const resumePath = sanitizeResumePath(parameters.get("resume"));
  const controller = useLoginController(resumePath);

  return (
    <AuthFrame>
      <div className="w-full max-w-sm">
        <LoginStatusContent
          status={controller.status}
          emailInput={controller.emailInput}
          validationMessage={controller.validationMessage}
          onEmailChange={controller.setEmailInput}
          onGoogleSignIn={controller.handleGoogleSignIn}
          onDispatchMagicLink={controller.dispatchMagicLink}
          onResetStatus={controller.resetStatus}
        />
      </div>
    </AuthFrame>
  );
}
