import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as React from "react";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { sendLink, signInWithGoogle } from "#/lib/firebase";
import { GoogleLogo } from "#/assets/icons";
import { isValidEmail } from "#/utils";

type Status =
  | { tag: "Initial" }
  | { tag: "Pending"; providerId: "Google" }
  | { tag: "Pending"; providerId: "Password"; email: string }
  | { tag: "Failure"; providerId: "Google" | "Password"; error: unknown }
  | { tag: "Success"; providerId: "Google" }
  | { tag: "Success"; providerId: "Password"; email: string };

export function Main() {
  const [_, navigate] = Wouter.useLocation();
  const [parameters] = Wouter.useSearchParams();

  const [status, setStatus] = React.useState<Status>({
    tag: "Initial",
  });

  const [email, setEmail] = React.useState<string | undefined>(() => {
    const stored = globalThis.localStorage.getItem("email");
    return isValidEmail(stored) ? stored : undefined;
  });

  const resume = parameters.get("resume") ?? undefined;

  function handleSignInWithGoogle() {
    setStatus({ tag: "Pending", providerId: "Google" });

    signInWithGoogle()
      .then(({ isNewUser }) => {
        setStatus({ tag: "Success", providerId: "Google" });

        if (isNewUser) {
          navigate(`/user/onboard?resume=${resume}`, { replace: true });
          return undefined;
        }

        if (resume !== undefined) {
          navigate(resume, { replace: true });
          return;
        }

        navigate("/user/dashboard", { replace: true });
      })
      .catch((error: unknown) => {
        console.error(error);
        setStatus({ tag: "Failure", providerId: "Google", error });
      });
  }

  function handleSendEmailLink(to: string) {
    setStatus({
      tag: "Pending",
      providerId: "Password",
      email: to,
    });

    sendLink(to)
      .then(async () => {
        setEmail(() => {
          globalThis.localStorage.setItem("email", to);
          return to;
        });
        setStatus({
          tag: "Success",
          providerId: "Password",
          email: to,
        });
      })
      .catch((error: unknown) => {
        setStatus({ tag: "Failure", providerId: "Password", error });
      });
  }

  return (
    <main className="flex grow items-center justify-center py-4">
      <div className="mx-auto flex w-full max-w-100 flex-col">
        {status.tag === "Initial" && (
          <Initial
            email={email}
            handleSendEmailLink={handleSendEmailLink}
            handleSignInWithGoogle={handleSignInWithGoogle}
          />
        )}

        {status.tag === "Pending" && <Pending data={status} />}
        {status.tag === "Success" && (
          <Success data={status} handleResendLink={handleSendEmailLink} />
        )}

        {status.tag === "Failure" && (
          <Failure
            handleRetry={() => {
              setStatus({ tag: "Initial" });
            }}
          />
        )}

        {}
      </div>
    </main>
  );
}

function Initial({
  email,
  handleSendEmailLink,
  handleSignInWithGoogle,
}: {
  email: string | undefined;
  handleSendEmailLink: (to: string) => void;
  handleSignInWithGoogle: () => void;
}) {
  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Welcome to RetireAway
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          Sign in or create your account to save your matches, calculate
          timelines, and access vetted relocation guides.
        </p>
      </header>

      <div className="h-6" />

      <button
        type="button"
        onClick={() => {
          handleSignInWithGoogle();
        }}
        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-brand-base/20 bg-brand-surface-light px-6 py-3 text-sm font-semibold text-brand-text transition-colors hover:border-brand-primary hover:bg-neutral-50"
      >
        <GoogleLogo className="size-5" />
        <span>Continue with Google</span>
      </button>

      <div className="h-6" />

      <div className="flex items-center gap-4">
        <div className="h-px grow bg-brand-base/10" />

        <p className="text-xs font-medium text-brand-text-lighter">
          or continue with email
        </p>

        <div className="h-px grow bg-brand-base/10" />
      </div>

      <div className="h-4" />

      <Form
        onFormSubmit={({ email: to }) => {
          handleSendEmailLink(to as string);
        }}
      >
        <Field.Root name="email" className="flex-col">
          <Field.Label className="text-xs font-medium text-brand-text">
            Email address
          </Field.Label>

          <div className="h-2" />

          <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/20 bg-brand-surface-light px-4 has-data-focused:border-brand-primary has-data-focused:outline-2 has-data-focused:outline-brand-primary/10">
            <Field.Control
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-0 grow text-sm text-brand-text outline-none placeholder:text-brand-text-lighter"
              defaultValue={email ?? undefined}
            />
            <Lucide.Mail className="size-4 shrink-0 text-brand-text-muted" />
          </div>
        </Field.Root>

        <div className="h-2" />

        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 shadow-lg transition-all hover:bg-brand-primary-dark"
        >
          <span className="text-sm font-semibold text-brand-surface">
            Send magic link
          </span>

          <Lucide.ArrowRight className="size-4 shrink-0 stroke-brand-surface" />
        </button>
      </Form>
    </>
  );
}

function Failure({ handleRetry }: { handleRetry: () => void }) {
  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Something went wrong
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          We were unable to complete the your authentication.
        </p>
      </header>

      <div className="h-6" />

      <div className="w-full rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3.5 text-xs text-brand-accent">
        Check your network connection and ensure your email address was typed
        correctly.
      </div>

      <div className="h-4" />

      <button
        type="button"
        onClick={() => {
          handleRetry();
        }}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-red-800"
      >
        <span>Try again</span>
        <Lucide.RefreshCcw className="size-4" />
      </button>
    </>
  );
}

type PendingData =
  | {
      providerId: "Google";
    }
  | {
      providerId: "Password";
      email: string;
    };

function Pending({ data }: { data: PendingData }) {
  switch (data.providerId) {
    case "Google": {
      return (
        <>
          <header className="">
            <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
              Welcome to RetireAway
            </h2>

            <div className="h-2" />

            <p className="text-center text-sm leading-relaxed text-brand-text-muted">
              Sign in or create your account to save your matches, calculate
              timelines, and access vetted relocation guides.
            </p>
          </header>

          <div className="h-6" />

          <button
            disabled
            type="button"
            className="flex w-full animate-pulse cursor-not-allowed items-center justify-center gap-3 rounded-full border border-brand-base/20 bg-brand-surface-light px-6 py-3 text-sm font-semibold text-brand-text"
          >
            <GoogleLogo className="size-5" />
            <span>Continue with Google</span>
          </button>

          <div className="h-6" />

          <div className="flex items-center gap-4">
            <div className="h-px grow bg-brand-base/10" />

            <p className="text-xs font-medium text-brand-text-lighter">
              or continue with email
            </p>

            <div className="h-px grow bg-brand-base/10" />
          </div>

          <div className="h-4" />

          <Form onFormSubmit={() => undefined}>
            <Field.Root name="email" className="flex-col">
              <Field.Label className="text-xs font-medium text-brand-text">
                Email address
              </Field.Label>

              <div className="h-2" />

              <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/20 bg-brand-surface-light px-4 opacity-60 has-data-focused:border-brand-primary has-data-focused:outline-2 has-data-focused:outline-brand-primary/10">
                <Field.Control
                  disabled
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-0 grow text-sm text-brand-text outline-none placeholder:text-brand-text-lighter"
                />
                <Lucide.Mail className="size-4 shrink-0 text-brand-text-muted" />
              </div>
            </Field.Root>

            <div className="h-2" />

            <button
              disabled
              type="submit"
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-primary/70 px-6 py-3.5 shadow-lg"
            >
              <span className="text-sm font-semibold text-brand-surface">
                Send magic link
              </span>
            </button>
          </Form>
        </>
      );
    }

    case "Password": {
      return (
        <>
          <header className="">
            <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
              Welcome to RetireAway
            </h2>

            <div className="h-2" />

            <p className="text-center text-sm leading-relaxed text-brand-text-muted">
              Sign in or create your account to save your matches, calculate
              timelines, and access vetted relocation guides.
            </p>
          </header>

          <div className="h-6" />

          <button
            disabled
            type="button"
            className="flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-full border border-brand-base/20 bg-brand-surface-light px-6 py-3 text-sm font-semibold text-brand-text opacity-50"
          >
            <GoogleLogo className="size-5" />
            <span>Continue with Google</span>
          </button>

          <div className="h-6" />

          <div className="flex items-center gap-4">
            <div className="h-px grow bg-brand-base/10" />

            <p className="text-xs font-medium text-brand-text-lighter">
              or continue with email
            </p>

            <div className="h-px grow bg-brand-base/10" />
          </div>

          <div className="h-4" />

          <Form onFormSubmit={() => undefined}>
            <Field.Root name="email" className="flex-col">
              <Field.Label className="text-xs font-medium text-brand-text">
                Email address
              </Field.Label>

              <div className="h-2" />

              <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/20 bg-brand-surface-light px-4 opacity-60 has-data-focused:border-brand-primary has-data-focused:outline-2 has-data-focused:outline-brand-primary/10">
                <Field.Control
                  disabled
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-0 grow text-sm text-brand-text outline-none placeholder:text-brand-text-lighter"
                  defaultValue={data.email}
                />
                <Lucide.Mail className="size-4 shrink-0 text-brand-text-muted" />
              </div>
            </Field.Root>

            <div className="h-2" />

            <button
              disabled
              type="submit"
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-primary/70 px-6 py-3.5 shadow-lg"
            >
              <span className="text-sm font-semibold text-brand-surface">
                Sending magic link
              </span>

              <Lucide.LoaderCircle className="size-4 shrink-0 animate-spin stroke-brand-surface" />
            </button>
          </Form>
        </>
      );
    }
  }
}

type SuccessData =
  | {
      providerId: "Google";
    }
  | {
      providerId: "Password";
      email: string;
    };

function Success({
  data,
  handleResendLink,
}: {
  data: SuccessData;
  handleResendLink: (to: string) => void;
}) {
  const [timer, setTimer] = React.useState(15);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setTimer((value) => Math.max(value - 1, 0));
    }, 1000);

    return () => {
      clearTimeout(timeout);
    };
  }, [timer, setTimer]);

  switch (data.providerId) {
    case "Google": {
      return undefined;
    }

    case "Password": {
      return (
        <>
          <header className="">
            <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
              Check your inbox
            </h2>

            <div className="h-2" />

            <p className="text-center text-sm leading-relaxed text-brand-text-muted">
              We sent a secure sign-in link to{" "}
              <span className="font-medium">{data.email}</span> Click the link
              in your email to sign in instantly.
            </p>
          </header>

          <div className="h-6" />

          <div className="flex w-full items-center gap-2 rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4">
            <Lucide.Info className="size-4 shrink-0 stroke-brand-primary" />
            <p className="text-xs text-brand-primary">
              No password required. The link stays valid for 15 minutes.
            </p>
          </div>

          <div className="h-4" />

          <div className="mt-2 flex w-full items-center justify-between gap-3 border-t border-brand-base/10 pt-4">
            <span className="text-xs text-brand-text-muted">
              Didn't receive it?
            </span>
            {timer === 0 ? (
              <button
                type="button"
                onClick={() => {
                  handleResendLink(data.email);
                }}
                className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary-light px-4 py-2 transition-colors hover:bg-brand-primary/20"
              >
                <span className="text-xs font-semibold text-brand-primary">
                  Resend link
                </span>
                <Lucide.RefreshCcw className="size-3.5 shrink-0 stroke-brand-primary transition-all group-hover:rotate-180" />
              </button>
            ) : (
              <button
                disabled
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/5 px-4 py-2"
              >
                <span className="text-xs font-medium text-brand-text-lighter">
                  Resend link in
                </span>
                <span className="font-roboto-mono text-xs font-semibold text-brand-text-lighter">
                  {timer}s
                </span>
              </button>
            )}
          </div>
        </>
      );
    }
  }
}
