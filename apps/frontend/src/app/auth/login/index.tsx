import * as Lucide from "lucide-react";
import * as React from "react";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { Page } from "#/components/page";
import { sendLink } from "#/lib/firebase";
import { isValidEmail } from "#/utils";
import { useSession } from "#/contexts/session";

export function Login() {
  type Status = "Initial" | "Pending" | "Success" | "Failure";
  const [status, setStatus] = React.useState<Status>("Initial");
  const session = useSession();
  console.log("Login", session);

  const [email, setEmail] = React.useState<string | undefined>(() => {
    const stored = globalThis.localStorage.getItem("email");
    return isValidEmail(stored) ? stored : undefined;
  });

  const handleSendLink = React.useCallback(
    (formData: Record<"email", string>) => {
      setStatus(() => "Pending");

      sendLink(formData.email)
        .then(async () => {
          setEmail(() => {
            globalThis.localStorage.setItem("email", formData.email);
            return formData.email;
          });
          setStatus(() => "Success");
        })
        .catch(() => {
          setStatus(() => "Failure");
        });
    },
    [],
  );

  return (
    <Page>
      <div className="mx-auto flex w-full max-w-132 flex-col px-6 py-12 md:py-24">
        {status === "Initial" && (
          <Initial email={email} handleSubmit={handleSendLink} />
        )}

        {status === "Pending" && email !== undefined && (
          <Pending email={email} />
        )}

        {status === "Success" && email !== undefined && (
          <Success
            email={email}
            handleRetry={() => {
              setStatus(() => "Initial");
            }}
          />
        )}

        {status === "Failure" && email !== undefined && (
          <Failure
            email={email}
            handleRetry={() => {
              setStatus(() => "Initial");
            }}
          />
        )}
      </div>
    </Page>
  );
}

function Initial({
  email,
  handleSubmit,
}: {
  email: string | undefined;
  handleSubmit: (formData: Record<"email", string>) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Welcome
        </h1>
      </header>

      <div className="h-2" />

      <div className="flex items-center gap-1">
        <p className="text-sm text-neutral-800">
          Enter your email address and we'll send you a link.
        </p>
      </div>

      <div className="h-6" />

      <Form
        onFormSubmit={(formData) => {
          handleSubmit(formData as Record<"email", string>);
        }}
      >
        <Field.Root name="email" className="flex-col">
          <div className="flex h-12 w-full items-center gap-3 rounded-md border border-neutral-400 bg-neutral-50 p-3 outline-2 outline-transparent has-data-focused:border-neutral-800 has-data-focused:outline-primary/10 has-data-invalid:border-red-700 has-data-invalid:outline-red-100">
            <Field.Control
              ref={inputRef}
              required
              type="email"
              name="email"
              autoComplete="email"
              className="w-0 grow text-base text-neutral-800 outline-none"
              defaultValue={email ?? undefined}
            />
            <Lucide.Mail className="size-5 stroke-neutral-800" />
          </div>
          <Field.Error>
            <div className="h-2" />
            <p className="text-xs text-red-700">This field is required</p>
          </Field.Error>
        </Field.Root>

        <div className="h-8" />

        <button
          type="submit"
          className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-primary/10 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-900"
        >
          Send link
          <Lucide.ArrowRight className="size-4 stroke-neutral-900" />
        </button>
      </Form>
    </>
  );
}

function Pending({ email }: { email: string }) {
  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Welcome
        </h1>
      </header>

      <div className="h-2" />

      <div className="flex items-center gap-1">
        <p className="text-sm text-neutral-800">
          Enter your email address and we'll send you a link.
        </p>
      </div>

      <div className="h-6" />

      <Form onFormSubmit={() => undefined}>
        <Field.Root name="email" className="flex-col">
          <div className="flex h-12 w-full items-center gap-3 rounded-md border border-neutral-200 bg-neutral-100 p-3">
            <Field.Control
              required
              type="email"
              name="email"
              disabled
              className="w-0 grow text-base text-neutral-400 outline-none"
              defaultValue={email ?? undefined}
            />
            <Lucide.Mail className="size-5 stroke-neutral-300" />
          </div>
          <Field.Error>
            <div className="h-2" />
            <p className="text-xs text-red-700">This field is required</p>
          </Field.Error>
        </Field.Root>

        <div className="h-8" />

        <button
          type="submit"
          disabled
          className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-neutral-100 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-400"
        >
          <span>Sending</span>
          <Lucide.LoaderCircle className="size-3.5 animate-spin stroke-neutral-400" />
        </button>
      </Form>
    </>
  );
}

function Success({
  email,
  handleRetry,
}: {
  email: string;
  handleRetry: () => void;
}) {
  const [timer, setTimer] = React.useState(10);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setTimer((value) => Math.max(value - 1, 0));
    }, 1000);

    return () => {
      clearTimeout(timeout);
    };
  }, [timer, setTimer]);

  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Check your inbox
        </h1>
      </header>

      <div className="h-4" />

      <p className="text-base text-neutral-800">
        We sent a magic link to{" "}
        <span className="font-semibold underline">{email}</span>. Click the link
        inside to instantly sign in or create your account.
      </p>

      <div className="h-6" />

      {timer === 0 ? (
        <button
          type="button"
          onClick={handleRetry}
          className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-primary/10 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-900"
        >
          <span>Retry</span>
          <Lucide.RefreshCcw className="size-3.5 stroke-neutral-900" />
        </button>
      ) : (
        <button
          type="button"
          disabled
          className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-neutral-50 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-400"
        >
          <span>Retry</span>
          <span>{timer}</span>
        </button>
      )}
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
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Something went wrong
        </h1>
      </header>

      <div className="h-4" />

      <p className="text-base text-neutral-800">
        We were unable to send the link to{" "}
        <span className="font-semibold underline">{email}</span>. Try again
        after sometime.
      </p>

      <div className="h-6" />

      <button
        type="button"
        onClick={handleRetry}
        className="flex w-min items-center gap-2 rounded-s-full rounded-e-full border-0 border-neutral-700 bg-red-100 px-6 py-3 text-sm font-medium whitespace-nowrap text-neutral-900"
      >
        <span>Try again</span>
        <Lucide.RefreshCcw className="size-3.5 stroke-neutral-900" />
      </button>
    </>
  );
}
