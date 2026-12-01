import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { AuthFrame } from "../auth-frame";
import { emailLinkVerify } from "#/lib/api/auth";
import { isValidEmail } from "#/utils";

type Status =
  | { readonly tag: "Initial" }
  | { readonly tag: "Pending"; readonly email: string }
  | { readonly tag: "Failure"; readonly email: string; readonly error: unknown }
  | { readonly tag: "Success" };

function buildResumeQuery(resume: string | undefined): string {
  if (resume === undefined || resume.length === 0) {
    return "";
  }

  return `?resume=${encodeURIComponent(resume)}`;
}

export function Verify() {
  const [, navigate] = Wouter.useLocation();
  const [parameters] = Wouter.useSearchParams();

  const [initialStoredEmail] = React.useState<string | undefined>(() => {
    const stored = globalThis.localStorage.getItem("email");
    return isValidEmail(stored) ? stored : undefined;
  });

  const [status, setStatus] = React.useState<Status>(() =>
    initialStoredEmail === undefined
      ? { tag: "Initial" }
      : { tag: "Pending", email: initialStoredEmail },
  );
  const [emailInput, setEmailInput] = React.useState<string>(
    initialStoredEmail ?? "",
  );

  const resume = parameters.get("resume") ?? undefined;
  const didAutoVerifyRef = React.useRef(false);

  const runVerification = React.useCallback(
    (trimmed: string) => {
      emailLinkVerify(trimmed, globalThis.location.href)
        .then(({ isNewUser }) => {
          setStatus({ tag: "Success" });
          globalThis.localStorage.removeItem("email");
          setEmailInput("");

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
          setStatus({ tag: "Failure", email: trimmed, error });
        });
    },
    [navigate, resume],
  );

  React.useEffect(() => {
    if (didAutoVerifyRef.current || initialStoredEmail === undefined) {
      return;
    }

    didAutoVerifyRef.current = true;
    runVerification(initialStoredEmail);
  }, [initialStoredEmail, runVerification]);

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = emailInput.trim();
    if (!isValidEmail(trimmed)) {
      return;
    }

    setStatus({ tag: "Pending", email: trimmed });
    runVerification(trimmed);
  }

  return (
    <AuthFrame>
      <div className="w-full max-w-sm">
        {(status.tag === "Initial" || status.tag === "Pending") && (
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Email Verification
            </span>
            <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              Verify your email
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
              Enter the email address you used to request this sign-in link to
              finish authenticating.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                  Email Address
                </span>
                <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3.5 focus-within:border-brand-primary">
                  <Lucide.Mail className="size-4 shrink-0 text-brand-text-lighter" />
                  <input
                    required
                    disabled={status.tag === "Pending"}
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={
                      status.tag === "Pending" ? status.email : emailInput
                    }
                    onChange={(event) => {
                      setEmailInput(event.target.value);
                    }}
                    placeholder="you@example.com"
                    className="w-0 flex-1 bg-transparent text-sm text-brand-text outline-none placeholder:text-brand-text-lighter disabled:opacity-60"
                  />
                </div>
              </label>

              <button
                type="submit"
                disabled={status.tag === "Pending"}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 text-sm font-medium text-white transition-opacity ${
                  status.tag === "Pending"
                    ? "cursor-not-allowed opacity-70"
                    : "cursor-pointer hover:opacity-90"
                }`}
              >
                {status.tag === "Pending" ? (
                  <>
                    <Lucide.LoaderCircle className="size-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm email</span>
                    <Lucide.ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {status.tag === "Success" && (
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
              Verified
            </span>
            <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              Email verified
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
              Your email has been verified. Redirecting to your workspace now.
            </p>

            <div className="mt-6 flex items-center gap-2.5 border border-dashed border-brand-primary/40 bg-brand-primary/5 p-4 text-xs text-brand-primary">
              <Lucide.Check className="size-4 shrink-0" />
              <span>Opening your workspace...</span>
            </div>
          </div>
        )}

        {status.tag === "Failure" && (
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-accent uppercase">
              Verification Failed
            </span>
            <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              Could not verify link
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
              We could not verify{" "}
              <strong className="font-medium text-brand-text">
                {status.email}
              </strong>{" "}
              with this sign-in link.
            </p>

            <div className="mt-6 border border-dashed border-brand-accent/40 bg-brand-accent/5 p-4 text-xs leading-relaxed text-brand-accent">
              The sign-in link may have expired or already been used.
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setEmailInput("");
                  setStatus({ tag: "Initial" });
                }}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <Lucide.RefreshCcw className="size-4" />
                <span>Try another email</span>
              </button>

              <Wouter.Link
                href="/auth/login"
                className="text-center font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
              >
                Back to sign in
              </Wouter.Link>
            </div>
          </div>
        )}
      </div>
    </AuthFrame>
  );
}
