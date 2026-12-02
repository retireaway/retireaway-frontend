import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AuthFrame } from "#/components/layouts/auth-frame";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { Field, TextInput } from "#/components/ui/field";
import { Spinner } from "#/components/ui/spinner";
import { Eyebrow, MutedText, PageTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import {
  clearStoredAuthEmail,
  readStoredAuthEmail,
  resolvePostSignInDestination,
  sanitizeResumePath,
} from "#/features/auth/utils/auth-storage";
import {
  type SignInResult,
  verifyEmailLinkEffect,
} from "#/lib/api/auth-service";
import { runAppEffect } from "#/lib/runtime";
import type { AuthError } from "#/types/errors";
import { validateEmail } from "#/utils/email";

type VerifyStatus =
  | { readonly tag: "Initial" }
  | { readonly tag: "Pending"; readonly email: string }
  | { readonly tag: "Success" }
  | {
      readonly tag: "Failure";
      readonly email: string;
      readonly message: string;
    };

function VerifySubmitButton({ isPending }: { readonly isPending: boolean }) {
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={isPending}
      className="w-full"
    >
      {isPending ? (
        <>
          <Spinner className="stroke-white" />
          <span>Verifying...</span>
        </>
      ) : (
        <>
          <span>Confirm email</span>
          <Lucide.ArrowRight className="size-4" />
        </>
      )}
    </Button>
  );
}

function VerifyEmailForm({
  emailValue,
  isPending,
  validationMessage,
  onEmailChange,
  onSubmit,
}: {
  readonly emailValue: string;
  readonly isPending: boolean;
  readonly validationMessage: string | undefined;
  readonly onEmailChange: (next: string) => void;
  readonly onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
}) {
  return (
    <div>
      <Eyebrow>Email Verification</Eyebrow>
      <PageTitle className="mt-1.5">Verify your email</PageTitle>
      <MutedText className="mt-2.5 sm:text-sm">
        Enter the email address you used to request this sign-in link to finish
        authenticating.
      </MutedText>

      <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-4">
        <Field.Root>
          <Field.MonoLabel>Email Address</Field.MonoLabel>
          <TextInput
            required
            disabled={isPending}
            type="email"
            name="email"
            autoComplete="email"
            value={emailValue}
            onChange={(event) => {
              onEmailChange(event.target.value);
            }}
            placeholder="you@example.com"
          />
          {validationMessage !== undefined && (
            <Field.Error>{validationMessage}</Field.Error>
          )}
        </Field.Root>

        <VerifySubmitButton isPending={isPending} />
      </form>
    </div>
  );
}

function VerifyFailurePanel({
  email,
  message,
  resumePath,
  onRetry,
}: {
  readonly email: string;
  readonly message: string;
  readonly resumePath: string | undefined;
  readonly onRetry: () => void;
}) {
  return (
    <div>
      <Eyebrow tone="accent">Verification Failed</Eyebrow>
      <PageTitle className="mt-1.5">Could not verify link</PageTitle>
      <MutedText className="mt-2.5 sm:text-sm">
        We could not verify{" "}
        <strong className="font-medium text-brand-text">{email}</strong> with
        this sign-in link.
      </MutedText>
      <Callout variant="error" className="mt-5">
        {message}
      </Callout>
      <div className="mt-6 flex flex-col gap-3">
        <Button variant="accent" size="lg" onClick={onRetry} className="w-full">
          <Lucide.RefreshCcw className="size-4" />
          <span>Try another email</span>
        </Button>
        <Wouter.Link
          href={paths.auth.login.getHref(resumePath)}
          className="text-center font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          Back to sign in
        </Wouter.Link>
      </div>
    </div>
  );
}

function VerifyStatusContent({
  status,
  emailInput,
  validationMessage,
  resumePath,
  onEmailChange,
  onSubmit,
  onRetry,
}: {
  readonly status: VerifyStatus;
  readonly emailInput: string;
  readonly validationMessage: string | undefined;
  readonly resumePath: string | undefined;
  readonly onEmailChange: (next: string) => void;
  readonly onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
  readonly onRetry: () => void;
}) {
  if (status.tag === "Success") {
    return (
      <div>
        <Eyebrow tone="primary">Verified</Eyebrow>
        <PageTitle className="mt-1.5">Email verified</PageTitle>
        <Callout
          variant="primary"
          icon={<Lucide.Check className="size-4" />}
          className="mt-6"
        >
          Opening your workspace...
        </Callout>
      </div>
    );
  }

  if (status.tag === "Failure") {
    return (
      <VerifyFailurePanel
        email={status.email}
        message={status.message}
        resumePath={resumePath}
        onRetry={onRetry}
      />
    );
  }

  return (
    <VerifyEmailForm
      emailValue={status.tag === "Pending" ? status.email : emailInput}
      isPending={status.tag === "Pending"}
      validationMessage={validationMessage}
      onEmailChange={onEmailChange}
      onSubmit={onSubmit}
    />
  );
}

function runVerification(
  email: string,
  onOutcome: (
    email: string,
    result: Result.Result<SignInResult, AuthError>,
  ) => void,
): void {
  void runAppEffect(
    verifyEmailLinkEffect(email, globalThis.location.href),
  ).then((result) => {
    onOutcome(email, result);
  });
}

function useAutoVerifyStoredEmail(
  initialStoredEmail: string | undefined,
  onOutcome: (
    email: string,
    result: Result.Result<SignInResult, AuthError>,
  ) => void,
): void {
  const didAutoVerifyRef = React.useRef(false);

  React.useEffect(() => {
    if (didAutoVerifyRef.current || initialStoredEmail === undefined) {
      return;
    }

    didAutoVerifyRef.current = true;
    runVerification(initialStoredEmail, onOutcome);
  }, [initialStoredEmail, onOutcome]);
}

function useVerifyController(resumePath: string | undefined) {
  const [, navigate] = Wouter.useLocation();
  const [initialStoredEmail] = React.useState<string | undefined>(
    readStoredAuthEmail,
  );
  const [status, setStatus] = React.useState<VerifyStatus>(() =>
    initialStoredEmail === undefined
      ? { tag: "Initial" }
      : { tag: "Pending", email: initialStoredEmail },
  );
  const [emailInput, setEmailInput] = React.useState<string>(
    initialStoredEmail ?? "",
  );
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);

  const applyVerificationOutcome = React.useCallback(
    (email: string, result: Result.Result<SignInResult, AuthError>): void => {
      Result.match(result, {
        onFailure(error) {
          setStatus({ tag: "Failure", email, message: error.message });
        },
        onSuccess({ isNewUser }) {
          clearStoredAuthEmail();
          setEmailInput("");
          setStatus({ tag: "Success" });
          navigate(resolvePostSignInDestination(isNewUser, resumePath), {
            replace: true,
          });
        },
      });
    },
    [navigate, resumePath],
  );

  useAutoVerifyStoredEmail(initialStoredEmail, applyVerificationOutcome);

  function handleManualSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    Result.match(validateEmail(emailInput), {
      onFailure(error) {
        setValidationMessage(error.message);
      },
      onSuccess(validEmail) {
        setValidationMessage(undefined);
        setStatus({ tag: "Pending", email: validEmail });
        runVerification(validEmail, applyVerificationOutcome);
      },
    });
  }

  return {
    status,
    emailInput,
    validationMessage,
    setEmailInput,
    handleManualSubmit,
    retryWithNewEmail() {
      setEmailInput("");
      setStatus({ tag: "Initial" });
    },
  };
}

export function VerifyView() {
  const [parameters] = Wouter.useSearchParams();
  const resumePath = sanitizeResumePath(parameters.get("resume"));
  const controller = useVerifyController(resumePath);

  return (
    <AuthFrame>
      <div className="w-full max-w-sm">
        <VerifyStatusContent
          status={controller.status}
          emailInput={controller.emailInput}
          validationMessage={controller.validationMessage}
          resumePath={resumePath}
          onEmailChange={controller.setEmailInput}
          onSubmit={controller.handleManualSubmit}
          onRetry={controller.retryWithNewEmail}
        />
      </div>
    </AuthFrame>
  );
}
