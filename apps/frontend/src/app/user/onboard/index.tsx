import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as React from "react";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { Page } from "#/components/page";
import { onboard } from "#/lib/firebase";
import { useSession } from "#/contexts/session";

type FormValues = {
  readonly name: string;
};

export function Onboard() {
  const session = useSession();

  const [_, navigate] = Wouter.useLocation();
  type Status = "Initial" | "Pending" | "Success" | "Failure";
  const [status, setStatus] = React.useState<Status>("Initial");
  const [values, setValues] = React.useState<FormValues>();

  const handleOnboard = React.useCallback(
    (formValues: FormValues) => {
      setStatus(() => "Pending");
      setValues(formValues);

      if (session.tag !== "Authenticated") {
        return undefined;
      }

      onboard(session.uid, formValues)
        .then(async () => {
          setStatus(() => "Success");
          navigate("/user/dashboard", { replace: true });
        })
        .catch(() => {
          setStatus(() => "Failure");
        });
    },
    [session, navigate],
  );

  switch (session.tag) {
    case "Loading": {
      return (
        <Page>
          <div className="mx-auto flex min-h-200 w-132 max-w-280 flex-col px-6 py-24">
            <Lucide.LoaderCircle className="size-8 fill-neutral-600" />
          </div>
        </Page>
      );
    }

    case "NotAuthenticated": {
      return <Wouter.Redirect to="/auth/login" />;
    }

    case "Authenticated": {
      return (
        <Page>
          <div className="mx-auto flex w-132 max-w-280 flex-col px-6 py-24">
            {status === "Initial" && (
              <Initial values={values} handleSubmit={handleOnboard} />
            )}

            {status === "Pending" && values !== undefined && (
              <Pending values={values} />
            )}

            {status === "Success" && values !== undefined && (
              <Success values={values} />
            )}

            {status === "Failure" && values !== undefined && (
              <Failure
                handleRetry={() => {
                  setStatus(() => "Initial");
                }}
              />
            )}
          </div>
        </Page>
      );
    }
  }
}

function Initial({
  values,
  handleSubmit,
}: {
  values: FormValues | undefined;
  handleSubmit: (values: FormValues) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Let's get started
        </h1>
      </header>

      <div className="h-2" />

      <div className="flex items-center gap-1">
        <p className="text-sm text-neutral-800">
          Enter your name to finish setting up your account
        </p>
      </div>

      <div className="h-6" />

      <Form
        onFormSubmit={(formValues) => {
          handleSubmit(formValues as FormValues);
        }}
      >
        <Field.Root name="name" className="flex-col">
          <div className="flex h-12 w-full items-center gap-3 rounded-md border border-neutral-400 bg-neutral-50 p-3 outline-2 outline-transparent has-data-focused:border-neutral-800 has-data-focused:outline-primary/10 has-data-invalid:border-red-700 has-data-invalid:outline-red-100">
            <Field.Control
              autoComplete="name"
              required
              ref={inputRef}
              type="text"
              name="name"
              defaultValue={values?.name}
              className="w-0 grow text-base text-neutral-800 outline-none"
            />
            <Lucide.UserRound className="size-5 stroke-neutral-800" />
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
          Continue
          <Lucide.ArrowRight className="size-4 stroke-neutral-900" />
        </button>
      </Form>
    </>
  );
}

function Pending({ values }: { values: FormValues }) {
  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Let's get started
        </h1>
      </header>

      <div className="h-2" />

      <div className="flex items-center gap-1">
        <p className="text-sm text-neutral-800">
          Enter your name to finish setting up your account
        </p>
      </div>

      <div className="h-6" />

      <Form onFormSubmit={() => undefined}>
        <Field.Root name="name" className="flex-col">
          <div className="flex h-12 w-full items-center gap-3 rounded-md border border-neutral-200 bg-neutral-100 p-3">
            <Field.Control
              required
              type="text"
              autoComplete="name"
              name="name"
              disabled
              className="w-0 grow text-base text-neutral-400 outline-none"
              defaultValue={values?.name}
            />
            <Lucide.UserRound className="size-5 stroke-neutral-300" />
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
          <span>Saving</span>
          <Lucide.LoaderCircle className="size-3.5 animate-spin stroke-neutral-400" />
        </button>
      </Form>
    </>
  );
}

function Success({ values }: { values: FormValues }) {
  const [firstName] = values.name.split(" ", 1);

  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Welcome
          {firstName !== undefined && (
            <span className="text-primary">
              {" "}
              {values.name.split(" ", 1).at(0)}
            </span>
          )}
        </h1>
      </header>

      <div className="h-4" />

      <p className="text-base text-neutral-800">
        Your profile has been created. You'll be redirected to your dashboard
        soon.
      </p>

      <div className="h-6" />
    </>
  );
}

function Failure({ handleRetry }: { handleRetry: () => void }) {
  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Something went wrong
        </h1>
      </header>

      <div className="h-4" />

      <p className="text-base text-neutral-800">
        We were unable to complete your onboarding. Please try again after
        sometime.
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
