// import { Navbar } from "./navbar";
// import { Main } from "./main";
// import { Footer } from "./footer";
// import { Aside } from "./aside";
//
// export function Onboard() {
//   return (
//     <div className="h-svh bg-brand-surface">
//       <div className="grid h-full grid-cols-[1.1fr_1fr]">
//         <div className="flex flex-col px-6">
//           <Navbar />
//
//           <Main />
//
//           <Footer />
//         </div>
//
//         <Aside />
//       </div>
//     </div>
//   );
// }

import * as Lucide from "lucide-react";
import { assert } from "chai";
import * as Wouter from "wouter";
import * as React from "react";
import { Select } from "@base-ui/react/select";
import { Menu } from "@base-ui/react/menu";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Page } from "#/components/page";
import { onboard } from "#/lib/firebase";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json";
import type { CountryT } from "#/types/country";
import { useCurrencies, useCurrency } from "#/contexts/currency";
import { toUsd } from "#/utils/currency";

type FormValues = {
  readonly name: string;
  readonly age: number;
  readonly country: string;
  readonly married: boolean;
  readonly expenditure: number;
  readonly savings: number;
};

export function Onboard() {
  const session = useSession();
  const [parameters] = Wouter.useSearchParams();
  const [_, navigate] = Wouter.useLocation();
  type Status = "Initial" | "Pending" | "Success" | "Failure";
  const [status, setStatus] = React.useState<Status>("Initial");
  const [values, setValues] = React.useState<FormValues>();

  const resume = parameters.get("resume") ?? undefined;

  function handleOnboard(formValues: FormValues) {
    setStatus(() => "Pending");
    setValues(formValues);

    if (session.tag !== "Authenticated") {
      return undefined;
    }

    onboard(session.uid, formValues)
      .then(async () => {
        setStatus(() => "Success");
        if (resume !== undefined) {
          navigate(resume, { replace: true });
          return;
        }

        navigate("/user/dashboard", { replace: true });
      })
      .catch(() => {
        setStatus(() => "Failure");
      });
  }

  switch (session.tag) {
    case "Loading": {
      return (
        <Page>
          <div className="mx-auto flex min-h-200 w-full max-w-132 flex-col px-6 py-12 md:py-24">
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
          <div className="mx-auto flex w-full max-w-132 flex-col px-6 py-12 md:py-24">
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

function CurrencyDropdown() {
  const [currency, setCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <Menu.Root>
      <Menu.Trigger
        type="button"
        title="Select currency"
        aria-label="Select currency"
        className="flex cursor-pointer items-center gap-1 rounded-md bg-brand-primary-light/40 px-2.5 transition-colors outline-none hover:bg-brand-primary-light/60 focus-visible:ring-2 focus-visible:ring-brand-primary/40 data-popup-open:bg-brand-primary-light/60"
      >
        <div className="relative size-5 shrink-0 overflow-hidden rounded-full border border-brand-primary">
          <img
            src={`https://flagcdn.com/w40/${currency.country}.png`}
            srcSet={`https://flagcdn.com/w80/${currency.country}.png 2x`}
            width="40"
            alt={currency.code}
            className="absolute top-0 left-0 size-full object-cover object-center"
          />
        </div>
        <span className="px-1 text-sm font-semibold tracking-tight text-brand-primary">
          {currency.code}
        </span>
        <Lucide.ChevronDown className="size-4 shrink-0 stroke-brand-primary" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner align="start" sideOffset={8}>
          <Menu.Popup>
            <div className="z-50 max-h-72 min-w-28 overflow-y-auto rounded-lg border border-brand-base/20 bg-brand-surface-light p-1 shadow-lg outline-none">
              {currencies.map((item) => (
                <Menu.Item
                  key={item.code}
                  onClick={() => {
                    setCurrency(item);
                  }}
                >
                  <div className="flex cursor-pointer flex-row items-center gap-1.5 rounded-lg p-1 transition-colors outline-none select-none data-highlighted:bg-brand-primary-light/40">
                    <div className="relative size-5 overflow-hidden rounded-full border border-brand-primary">
                      <img
                        src={`https://flagcdn.com/w40/${item.country}.png`}
                        srcSet={`https://flagcdn.com/w80/${item.country}.png 2x`}
                        width="40"
                        alt={item.code}
                        className="absolute top-0 left-0 size-full object-cover object-center"
                      />
                    </div>
                    <span className="px-1 text-sm font-semibold tracking-tight text-brand-primary">
                      {item.code.toUpperCase()}
                    </span>
                  </div>
                </Menu.Item>
              ))}
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function Initial({
  values,
  handleSubmit,
}: {
  values: FormValues | undefined;
  handleSubmit: (values: FormValues) => void;
}) {
  const currencies = useCurrencies();
  const [currency, setCurrency] = useCurrency();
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
          Enter some details about yourself to finish setting up your account
        </p>
      </div>

      <div className="h-10" />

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
            expenditure: toUsd(Number(expenditure), currency),
            savings: toUsd(Number(savings), currency),
          });
        }}
      >
        <Field.Root name="name" className="flex flex-col">
          <Field.Label className="text-base font-semibold tracking-tight text-neutral-800">
            What is your name?
          </Field.Label>

          <div className="h-4" />

          <Field.Control
            required
            type="text"
            name="name"
            defaultValue={values?.name}
            className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
          />

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            Name - This field is required
          </Field.Error>
        </Field.Root>

        <div className="h-8" />

        <Field.Root name="age" className="flex flex-col">
          <Field.Label className="text-base font-semibold tracking-tight text-neutral-800">
            How old are you?
          </Field.Label>

          <div className="h-4" />

          <Field.Control
            required
            type="number"
            name="age"
            defaultValue={values?.age}
            className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
          />

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            Age - This field is required
          </Field.Error>
        </Field.Root>

        <div className="h-8" />

        <Field.Root
          name="country"
          className="flex flex-col"
          render={
            <Select.Root
              onValueChange={(country: CountryT | null) => {
                if (country === null) {
                  return undefined;
                }

                const nextCurrency = currencies.find((item) =>
                  item.countries.includes(country.code),
                );

                setCurrency(nextCurrency ?? currency);
              }}
              items={COUNTRIES.map((c) => ({
                label: <div>{c.name}</div>,
                value: c,
              }))}
              defaultValue={COUNTRIES.find(
                (c) => values?.country !== undefined && c.id === values.country,
              )}
              name="country"
            />
          }
        >
          <Field.Label>
            <Select.Label>
              <p className="text-base font-semibold tracking-tight text-neutral-800">
                What country do you live?
              </p>
            </Select.Label>
          </Field.Label>

          <div className="h-4" />

          <Select.Trigger className="flex w-full items-center gap-1 rounded-lg border-2 border-neutral-400 bg-neutral-50 px-4 py-3 text-sm outline-none data-invalid:border-red-700 data-popup-open:border-neutral-800">
            <Select.Value className="inline-flex grow justify-between whitespace-nowrap text-neutral-800 placeholder:text-neutral-600">
              {(country: CountryT | undefined) => {
                if (country === undefined || country === null) {
                  return "Select a country";
                }

                return (
                  <>
                    <div className="grow text-left">{country.name}</div>
                    <div className="relative h-5 w-7 shrink-0 overflow-hidden rounded-xs border border-neutral-600 bg-neutral-100">
                      <img
                        src={`https://flagcdn.com/w40/${country.code}.png`}
                        srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                        width="40"
                        alt={country.name}
                        className="absolute top-0 left-0 size-full object-cover object-center"
                      />
                    </div>
                  </>
                );
              }}
            </Select.Value>

            <Select.Icon
              render={
                <Lucide.ChevronDown className="size-5 stroke-neutral-800" />
              }
            />
          </Select.Trigger>

          <Select.Portal>
            <Select.Positioner align="start" sideOffset={8}>
              <Select.Popup className="h-60 min-w-(--anchor-width) data-empty:hidden">
                <ScrollArea.Root className="contents">
                  <ScrollArea.Viewport className="h-60 rounded-md border border-neutral-400 bg-white px-2 py-2 shadow-md">
                    <ScrollArea.Content>
                      <Select.List>
                        {COUNTRIES.map((country) => (
                          <Select.Item
                            key={country.id}
                            className="flex flex-row items-center justify-between gap-1 rounded-xs px-4 py-3 data-highlighted:bg-neutral-200 data-highlighted:text-neutral-800"
                            value={country}
                          >
                            <div className="font-neutral-800 text-sm">
                              {country.name}
                            </div>
                            <div className="relative h-6 w-8 overflow-hidden rounded-xs border-neutral-600 bg-neutral-100">
                              <img
                                src={`https://flagcdn.com/w40/${country.code}.png`}
                                srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                                width="40"
                                alt={country.name}
                                className="absolute top-0 left-0 size-full object-cover object-center"
                              />
                            </div>
                          </Select.Item>
                        ))}
                      </Select.List>
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                </ScrollArea.Root>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            Country - This field is required
          </Field.Error>
        </Field.Root>

        <div className="h-8" />

        <Field.Root
          name="married"
          className="flex flex-col"
          render={
            <Select.Root
              items={[
                { value: false, label: "Single" },
                { value: true, label: "Married" },
              ]}
              defaultValue={values?.married}
              name="married"
            />
          }
        >
          <Field.Label>
            <Select.Label>
              <p className="text-base font-semibold tracking-tight text-neutral-800">
                Are you single or married?
              </p>
            </Select.Label>
          </Field.Label>

          <div className="h-4" />

          <Select.Trigger className="flex w-full items-center gap-1 rounded-lg border-2 border-neutral-400 bg-neutral-50 px-4 py-3 text-sm outline-none data-invalid:border-red-700 data-popup-open:border-neutral-800">
            <Select.Value className="inline-flex grow justify-between whitespace-nowrap text-neutral-800 placeholder:text-neutral-600">
              {(value: { value: boolean; label: string }) => {
                if (value === undefined || value === null) {
                  return "";
                }

                return <div className="grow text-left">{value.label}</div>;
              }}
            </Select.Value>

            <Select.Icon
              render={
                <Lucide.ChevronDown className="size-5 stroke-neutral-800" />
              }
            />
          </Select.Trigger>

          <Select.Portal>
            <Select.Positioner align="start" sideOffset={8}>
              <Select.Popup className="min-w-(--anchor-width) rounded-md border border-neutral-400 bg-white px-2 py-2 shadow-md data-empty:hidden">
                <Select.List>
                  {[
                    { value: false, label: "Single" },
                    { value: true, label: "Married" },
                  ].map((item) => (
                    <Select.Item
                      key={item.label}
                      className="flex flex-row items-center justify-between gap-1 rounded-xs px-4 py-3 data-highlighted:bg-neutral-200 data-highlighted:text-neutral-800"
                      value={item}
                    >
                      <div className="font-neutral-800 text-sm">
                        {item.label}
                      </div>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            Maritial status - This field is required
          </Field.Error>
        </Field.Root>

        <div className="h-8" />

        <Field.Root name="expenditure" className="flex flex-col">
          <Field.Label className="text-base font-semibold tracking-tight text-neutral-800">
            How much do you spend a month?
          </Field.Label>

          <div className="h-4" />

          <div className="flex flex-row gap-1">
            <CurrencyDropdown />
            <Field.Control
              required
              type="number"
              name="expenditure"
              defaultValue={values?.expenditure}
              className="w-0 grow rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
            />
          </div>

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            Monthly expenditure - This field is required
          </Field.Error>
        </Field.Root>
        <div className="h-8" />

        <Field.Root name="savings" className="flex flex-col">
          <Field.Label className="text-base font-semibold tracking-tight text-neutral-800">
            How much do you have saved?
          </Field.Label>

          <div className="h-4" />

          <div className="flex flex-row gap-1">
            <CurrencyDropdown />
            <Field.Control
              required
              type="number"
              name="savings"
              defaultValue={values?.savings}
              className="w-0 grow rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
            />
          </div>

          <div className="h-2" />

          <Field.Error className="text-xs text-red-700">
            Savings - This field is required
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
