import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as React from "react";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { verify } from "#/lib/firebase";
import { isValidEmail } from "#/utils";

type Status =
  | { tag: "Initial" }
  | { tag: "Pending"; email: string }
  | { tag: "Failure"; email: string; error: unknown }
  | { tag: "Success" };

export function Main() {
  const [_, navigate] = Wouter.useLocation();

  const [status, setStatus] = React.useState<Status>({
    tag: "Initial",
  });

  const [email, setEmail] = React.useState<string | undefined>(() => {
    const stored = globalThis.localStorage.getItem("email");
    return isValidEmail(stored) ? stored : undefined;
  });

  function handleVerifyEmail(to: string) {
    setStatus({ tag: "Pending", email: to });

    verify(to, globalThis.location.href)
      .then(async () => {
        setStatus({ tag: "Success" });

        setEmail(() => {
          globalThis.localStorage.removeItem("email");
          return undefined;
        });

        navigate("/user/dashboard", { replace: true });
      })
      .catch((error: unknown) => {
        setStatus({ tag: "Failure", email: to, error });
      });
  }

  return (
    <main className="flex grow items-center justify-center py-4">
      <div className="mx-auto flex w-100 flex-col">
        {status.tag === "Initial" && (
          <Initial email={email} handleSubmit={handleVerifyEmail} />
        )}

        {status.tag === "Pending" && <Pending email={status.email} />}

        {status.tag === "Success" && <Success />}

        {status.tag === "Failure" && (
          <Failure
            email={status.email}
            handleRetry={() => {
              setEmail(() => undefined);
              setStatus({ tag: "Initial" });
            }}
          />
        )}
      </div>
    </main>
  );
}

function Initial({
  email,
  handleSubmit,
}: {
  email: string | undefined;
  handleSubmit: (to: string) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (email === undefined) {
      inputRef.current?.focus();
      return undefined;
    }

    formRef.current?.requestSubmit();
  }, [email, inputRef, formRef]);

  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Verify your email
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          To keep your account secure, please enter the email you used to
          request this link.
        </p>
      </header>

      <div className="h-6" />

      <Form
        ref={formRef}
        onFormSubmit={({ email: to }) => {
          handleSubmit(to as string);
        }}
      >
        <Field.Root name="email" className="flex-col">
          <Field.Label className="text-xs font-medium text-brand-text">
            Email address
          </Field.Label>

          <div className="h-2" />

          <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/20 bg-brand-surface-light px-4 has-data-focused:border-brand-primary has-data-focused:outline-2 has-data-focused:outline-brand-primary/10">
            <Field.Control
              ref={inputRef}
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

        <div className="h-4" />

        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 shadow-lg transition-all hover:bg-brand-primary-dark"
        >
          <span className="text-sm font-semibold text-brand-surface">
            Confirm
          </span>

          <Lucide.ArrowRight className="size-4 shrink-0 stroke-brand-surface" />
        </button>
      </Form>
    </>
  );
}

function Pending({ email }: { email: string }) {
  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Verify your email
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          To keep your account secure, please enter the email you used to
          request this link.
        </p>
      </header>

      <div className="h-6" />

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
              defaultValue={email}
            />
            <Lucide.Mail className="size-4 shrink-0 text-brand-text-muted" />
          </div>
        </Field.Root>

        <div className="h-4" />

        <button
          disabled
          type="submit"
          className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-primary/70 px-6 py-3.5 shadow-lg"
        >
          <span className="text-sm font-semibold text-brand-surface">
            Verifying
          </span>

          <Lucide.LoaderCircle className="size-4 shrink-0 animate-spin stroke-brand-surface" />
        </button>
      </Form>
    </>
  );
}

function Success() {
  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Email verified
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          Your email has been successfully verified. You'll be redirected
          shortly.
        </p>
      </header>

      <div className="h-6" />

      <div className="flex w-full items-center gap-2 rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4">
        <Lucide.Check className="size-4 shrink-0 stroke-brand-primary" />
        <p className="text-xs text-brand-primary">
          Redirecting to your dashboard...
        </p>
      </div>
    </>
  );
}

function Failure({
  email,
  handleRetry,
}: {
  email: string;
  handleRetry: () => void;
}) {
  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Something went wrong
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          We were unable to verify the email{" "}
          <span className="font-medium">{email}</span>. Try again after
          sometime.
        </p>
      </header>

      <div className="h-6" />

      <div className="w-full rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3.5 text-xs text-brand-accent">
        The sign-in link may have expired or already been used.
      </div>

      <div className="h-4" />

      <button
        type="button"
        onClick={() => {
          handleRetry();
        }}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3.5 shadow-md transition-all hover:bg-red-800"
      >
        <span className="text-sm font-semibold text-white">Try again</span>
        <Lucide.RefreshCcw className="size-4 shrink-0 stroke-white" />
      </button>

      <div className="h-4" />

      <Wouter.Link
        href="/auth/v2/login"
        className="text-center text-xs font-medium text-brand-text-muted no-underline hover:text-brand-text"
      >
        Back to login
      </Wouter.Link>
    </>
  );
}
