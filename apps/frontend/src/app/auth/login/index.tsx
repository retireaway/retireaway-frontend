import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { AuthFrame } from "../auth-frame";
import { GoogleLogo } from "#/assets/icons";
import { emailLinkSend, signInGoogle } from "#/lib/api/auth";
import { isValidEmail } from "#/utils";

type Status =
  | { readonly tag: "Initial" }
  | { readonly tag: "Pending"; readonly providerId: "Google" }
  | {
      readonly tag: "Pending";
      readonly providerId: "Password";
      readonly email: string;
    }
  | {
      readonly tag: "Failure";
      readonly providerId: "Google" | "Password";
      readonly error: unknown;
    }
  | { readonly tag: "Success"; readonly providerId: "Google" }
  | {
      readonly tag: "Success";
      readonly providerId: "Password";
      readonly email: string;
    };

function buildResumeQuery(resume: string | undefined): string {
  if (resume === undefined || resume.length === 0) {
    return "";
  }

  return `?resume=${encodeURIComponent(resume)}`;
}

export function Login() {
  const [, navigate] = Wouter.useLocation();
  const [parameters] = Wouter.useSearchParams();

  const [status, setStatus] = React.useState<Status>({ tag: "Initial" });
  const [emailInput, setEmailInput] = React.useState<string>(() => {
    const stored = globalThis.localStorage.getItem("email");
    return isValidEmail(stored) ? stored : "";
  });

  const resume = parameters.get("resume") ?? undefined;

  function handleSignInWithGoogle() {
    setStatus({ tag: "Pending", providerId: "Google" });

    signInGoogle()
      .then(({ isNewUser }) => {
        setStatus({ tag: "Success", providerId: "Google" });

        if (isNewUser) {
          navigate(`/user/onboard${buildResumeQuery(resume)}`, {
            replace: true,
          });
          return;
        }

        if (resume !== undefined && resume.length > 0) {
          navigate(resume, { replace: true });
          return;
        }

        navigate("/workspace", { replace: true });
      })
      .catch((error: unknown) => {
        console.error(error);
        setStatus({ tag: "Failure", providerId: "Google", error });
      });
  }

  function handleSendEmailLink(to: string) {
    const trimmed = to.trim();
    if (!isValidEmail(trimmed)) {
      return;
    }

    setStatus({
      tag: "Pending",
      providerId: "Password",
      email: trimmed,
    });

    const verifyUrl = `${globalThis.location.origin}/auth/verify${buildResumeQuery(resume)}`;

    emailLinkSend(trimmed, verifyUrl)
      .then(() => {
        globalThis.localStorage.setItem("email", trimmed);
        setEmailInput(trimmed);
        setStatus({
          tag: "Success",
          providerId: "Password",
          email: trimmed,
        });
      })
      .catch((error: unknown) => {
        setStatus({ tag: "Failure", providerId: "Password", error });
      });
  }

  function handleEmailSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSendEmailLink(emailInput);
  }

  return (
    <AuthFrame>
      <div className="w-full max-w-sm">
        {(status.tag === "Initial" || status.tag === "Pending") && (
          <SignInForm
            email={emailInput}
            onEmailChange={setEmailInput}
            pendingProvider={
              status.tag === "Pending" ? status.providerId : undefined
            }
            onGoogleClick={handleSignInWithGoogle}
            onEmailSubmit={handleEmailSubmit}
          />
        )}

        {status.tag === "Success" && status.providerId === "Password" && (
          <InboxSentView
            email={status.email}
            onResend={() => {
              handleSendEmailLink(status.email);
            }}
            onChangeEmail={() => {
              setStatus({ tag: "Initial" });
            }}
          />
        )}

        {status.tag === "Failure" && (
          <FailureView
            onRetry={() => {
              setStatus({ tag: "Initial" });
            }}
          />
        )}
      </div>
    </AuthFrame>
  );
}

type SignInFormProps = {
  readonly email: string;
  readonly onEmailChange: (value: string) => void;
  readonly pendingProvider: "Google" | "Password" | undefined;
  readonly onGoogleClick: () => void;
  readonly onEmailSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
};

function SignInForm({
  email,
  onEmailChange,
  pendingProvider,
  onGoogleClick,
  onEmailSubmit,
}: SignInFormProps) {
  const isBusy = pendingProvider !== undefined;

  return (
    <div>
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        Sign In
      </span>
      <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Welcome to RetireAway
      </h1>
      <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
        Sign in or create an account to save matches, build retirement plans,
        and track your relocation tasks.
      </p>

      <button
        type="button"
        disabled={isBusy}
        onClick={onGoogleClick}
        className={`mt-7 flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-brand-base/25 bg-brand-surface-light px-5 text-sm font-medium text-brand-text transition-colors ${
          isBusy
            ? "cursor-not-allowed opacity-60"
            : "cursor-pointer hover:border-brand-primary hover:bg-brand-surface/50"
        }`}
      >
        {pendingProvider === "Google" ? (
          <>
            <Lucide.LoaderCircle className="size-4 animate-spin stroke-brand-primary" />
            <span>Signing in with Google...</span>
          </>
        ) : (
          <>
            <GoogleLogo className="size-4" />
            <span>Continue with Google</span>
          </>
        )}
      </button>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-brand-base/15" />
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-lighter uppercase">
          or with email
        </span>
        <div className="h-px flex-1 bg-brand-base/15" />
      </div>

      <form onSubmit={onEmailSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Email Address
          </span>
          <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3.5 focus-within:border-brand-primary">
            <Lucide.Mail className="size-4 shrink-0 text-brand-text-lighter" />
            <input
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
              className="w-0 flex-1 bg-transparent text-sm text-brand-text outline-none placeholder:text-brand-text-lighter disabled:opacity-60"
            />
          </div>
        </label>

        <button
          type="submit"
          disabled={isBusy}
          className={`flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 text-sm font-medium text-white transition-opacity ${
            isBusy
              ? "cursor-not-allowed opacity-70"
              : "cursor-pointer hover:opacity-90"
          }`}
        >
          {pendingProvider === "Password" ? (
            <>
              <Lucide.LoaderCircle className="size-4 animate-spin" />
              <span>Sending magic link...</span>
            </>
          ) : (
            <>
              <span>Send magic link</span>
              <Lucide.ArrowRight className="size-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

function InboxSentView({
  email,
  onResend,
  onChangeEmail,
}: {
  readonly email: string;
  readonly onResend: () => void;
  readonly onChangeEmail: () => void;
}) {
  const [timer, setTimer] = React.useState(15);

  React.useEffect(() => {
    if (timer === 0) {
      return undefined;
    }

    const timeout = setTimeout(() => {
      setTimer((value) => Math.max(value - 1, 0));
    }, 1000);

    return () => {
      clearTimeout(timeout);
    };
  }, [timer]);

  return (
    <div>
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
        Magic Link Sent
      </span>
      <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Check your inbox
      </h1>
      <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
        We sent a sign-in link to{" "}
        <strong className="font-medium text-brand-text">{email}</strong>. Open
        the email and click the link to sign in.
      </p>

      <div className="mt-6 flex items-start gap-2.5 border border-dashed border-brand-primary/40 bg-brand-primary/5 p-4 text-xs text-brand-primary">
        <Lucide.Info className="mt-0.5 size-4 shrink-0" />
        <p className="leading-relaxed">
          No password required. The sign-in link remains valid for 15 minutes.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-base/15 pt-4">
        <button
          type="button"
          onClick={onChangeEmail}
          className="cursor-pointer font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          Use another email
        </button>

        {timer === 0 ? (
          <button
            type="button"
            onClick={onResend}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-3.5 font-roboto-mono text-xs font-medium text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
          >
            <Lucide.RefreshCcw className="size-3" />
            <span>Resend link</span>
          </button>
        ) : (
          <span className="font-roboto-mono text-xs text-brand-text-lighter">
            Resend in {timer}s
          </span>
        )}
      </div>
    </div>
  );
}

function FailureView({ onRetry }: { readonly onRetry: () => void }) {
  return (
    <div>
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-accent uppercase">
        Sign-In Failed
      </span>
      <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
        We could not complete your authentication request.
      </p>

      <div className="mt-6 border border-dashed border-brand-accent/40 bg-brand-accent/5 p-4 text-xs leading-relaxed text-brand-accent">
        Check your connection and confirm that your email address was entered
        correctly.
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <Lucide.RefreshCcw className="size-4" />
        <span>Try again</span>
      </button>
    </div>
  );
}
