import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as React from "react";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { useSession } from "#/contexts/session";
import { onboard } from "#/lib/firebase";
import { assert } from "chai";
import type { CountryT } from "#/types/country";

type FormValues = {
  readonly name: string;
  readonly age: number;
  readonly country: string;
  readonly married: boolean;
  readonly expenditure: number;
  readonly savings: number;
};

export function Main() {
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

  return (
    <main className="flex grow py-4">
      <div className="mx-auto flex w-100 flex-col">
        {status === "Initial" && (
          <Initial values={values} handleSubmit={handleOnboard} />
        )}
      </div>
    </main>
  );
}

function Initial({
  values,
  handleSubmit,
}: {
  values: FormValues | undefined;
  handleSubmit: (values: FormValues) => void;
}) {
  return (
    <>
      <header className="">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-text">
          Let's get started
        </h2>

        <div className="h-2" />

        <p className="text-center text-sm leading-relaxed text-brand-text-muted">
          Sign in or create your account to save your matches, calculate
          timelines, and access vetted relocation guides.
        </p>
      </header>

      <div className="h-6" />

      <Form
        onFormSubmit={(formValues: Record<string, string | undefined>) => {
          const { name, age, country, married, savings, expenditure } =
            formValues;

          assert.isDefined(name);
          assert.isDefined(married);
          assert.isDefined(country);
          assert.isDefined(age);
          assert.isDefined(savings);
          assert.isDefined(expenditure);

          handleSubmit({
            name,
            married: JSON.parse(married) as boolean,
            country: (JSON.parse(country) as CountryT).id,
            age: Number(age),
            expenditure: Number(expenditure),
            savings: Number(savings),
          });
        }}
      >
        <Field.Root name="email" className="flex-col">
          <Field.Label className="text-xs font-medium text-brand-text">
            What is your name
          </Field.Label>

          <div className="h-2" />

          <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-brand-base/20 bg-brand-surface-light px-4 has-data-focused:border-brand-primary has-data-focused:outline-2 has-data-focused:outline-brand-primary/10">
            <Field.Control
              required
              type="text"
              name="name"
              autoComplete="name"
              placeholder="John Doe"
              className="w-0 grow text-sm text-brand-text outline-none placeholder:text-brand-text-lighter"
              defaultValue={values?.name}
            />
          </div>
        </Field.Root>

        <div className="h-2" />

        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 shadow-lg transition-all hover:bg-brand-primary-dark"
        >
          <span className="text-sm font-semibold text-brand-surface">
            Get started
          </span>

          <Lucide.ArrowRight className="size-4 shrink-0 stroke-brand-surface" />
        </button>
      </Form>
    </>
  );
}
