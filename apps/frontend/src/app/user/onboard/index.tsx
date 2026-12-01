import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Menu } from "@base-ui/react/menu";
import { AuthFrame } from "#/app/auth/auth-frame";
import { useCurrencies, useCurrency } from "#/contexts/currency";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { signOut } from "#/lib/api/auth";
import { create as profileCreate } from "#/lib/api/profile";
import type { CountryT } from "#/types/country";
import { toUsd } from "#/utils/currency";

const SORTED_COUNTRIES = (COUNTRIES as readonly CountryT[]).toSorted(
  (countryA, countryB) => countryA.name.localeCompare(countryB.name),
);

type FormValues = {
  readonly name: string;
  readonly age: number;
  readonly country: string;
  readonly married: boolean;
  readonly expenditure: number;
  readonly savings: number;
};

type Status = "Initial" | "Pending" | "Success" | "Failure";

export function Onboard() {
  const session = useSession();
  const [parameters] = Wouter.useSearchParams();
  const [, navigate] = Wouter.useLocation();

  const [status, setStatus] = React.useState<Status>("Initial");
  const [submittedValues, setSubmittedValues] = React.useState<
    FormValues | undefined
  >(undefined);

  const rawResume = parameters.get("resume") ?? undefined;
  const resume =
    rawResume !== undefined && rawResume.length > 0 && rawResume !== "undefined"
      ? rawResume
      : undefined;

  function handleOnboard(formValues: FormValues) {
    if (session.tag !== "Authenticated") {
      return;
    }

    setStatus("Pending");
    setSubmittedValues(formValues);

    profileCreate(session.uid, formValues)
      .then(() => {
        setStatus("Success");
        navigate(resume ?? "/workspace", { replace: true });
      })
      .catch(() => {
        setStatus("Failure");
      });
  }

  function handleSignOut() {
    signOut()
      .then(() => {
        navigate("/auth/login", { replace: true });
      })
      .catch(() => undefined);
  }

  switch (session.tag) {
    case "Loading": {
      return (
        <AuthFrame showAside={false}>
          <div className="flex items-center gap-2 font-roboto-mono text-xs text-brand-text-muted">
            <Lucide.LoaderCircle className="size-4 animate-spin stroke-brand-primary" />
            <span>Loading account...</span>
          </div>
        </AuthFrame>
      );
    }

    case "NotAuthenticated": {
      return <Wouter.Redirect to="/auth/login" replace />;
    }

    case "Authenticated": {
      if (session.profile !== undefined && status === "Initial") {
        return <Wouter.Redirect to={resume ?? "/workspace"} replace />;
      }

      return (
        <AuthFrame
          showAside={false}
          topRight={
            <button
              type="button"
              onClick={handleSignOut}
              className="flex cursor-pointer items-center gap-1.5 border-l border-dashed border-brand-base/30 px-4 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-text"
            >
              <Lucide.LogOut className="size-3.5" />
              <span>Sign out</span>
            </button>
          }
        >
          <div className="w-full max-w-xl">
            {(status === "Initial" || status === "Pending") && (
              <OnboardForm
                initialValues={submittedValues}
                isPending={status === "Pending"}
                onSubmit={handleOnboard}
              />
            )}

            {status === "Success" && submittedValues !== undefined && (
              <SuccessView name={submittedValues.name} />
            )}

            {status === "Failure" && (
              <FailureView
                onRetry={() => {
                  setStatus("Initial");
                }}
              />
            )}
          </div>
        </AuthFrame>
      );
    }
  }
}

type OnboardFormProps = {
  readonly initialValues: FormValues | undefined;
  readonly isPending: boolean;
  readonly onSubmit: (values: FormValues) => void;
};

function OnboardForm({
  initialValues,
  isPending,
  onSubmit,
}: OnboardFormProps) {
  const currencies = useCurrencies();
  const [currency, setCurrency] = useCurrency();

  const [name, setName] = React.useState(initialValues?.name ?? "");
  const [age, setAge] = React.useState(
    initialValues === undefined ? "" : String(initialValues.age),
  );
  const [countryId, setCountryId] = React.useState(
    initialValues?.country ?? "",
  );
  const [isMarried, setIsMarried] = React.useState<boolean | undefined>(
    initialValues?.married,
  );
  const [expenditure, setExpenditure] = React.useState(
    initialValues === undefined ? "" : String(initialValues.expenditure),
  );
  const [savings, setSavings] = React.useState(
    initialValues === undefined ? "" : String(initialValues.savings),
  );
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const selectedCountry = SORTED_COUNTRIES.find(
    (country) => country.id === countryId,
  );

  function handleCountryChange(nextId: string) {
    setCountryId(nextId);
    const picked = SORTED_COUNTRIES.find((country) => country.id === nextId);
    if (picked === undefined) {
      return;
    }

    const matchingCurrency = currencies.find((item) =>
      item.countries.includes(picked.code),
    );
    if (matchingCurrency !== undefined) {
      setCurrency(matchingCurrency);
    }
  }

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      setErrorMessage("Enter your name to continue.");
      return;
    }

    const parsedAge = Number(age);
    if (!Number.isFinite(parsedAge) || parsedAge < 18 || parsedAge > 120) {
      setErrorMessage("Enter a valid age between 18 and 120.");
      return;
    }

    if (countryId.length === 0) {
      setErrorMessage("Select your current country of residence.");
      return;
    }

    if (isMarried === undefined) {
      setErrorMessage("Select whether you are single or married.");
      return;
    }

    const parsedExpenditure = Number(expenditure);
    if (!Number.isFinite(parsedExpenditure) || parsedExpenditure < 0) {
      setErrorMessage("Enter a valid monthly expenditure.");
      return;
    }

    const parsedSavings = Number(savings);
    if (!Number.isFinite(parsedSavings) || parsedSavings < 0) {
      setErrorMessage("Enter a valid savings amount.");
      return;
    }

    setErrorMessage(undefined);
    onSubmit({
      name: trimmedName,
      age: parsedAge,
      country: countryId,
      married: isMarried,
      expenditure: toUsd(parsedExpenditure, currency),
      savings: toUsd(parsedSavings, currency),
    });
  }

  return (
    <div>
      <header className="border-b border-dashed border-brand-base/30 pb-5">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          Account Setup
        </span>
        <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
          Set up your profile
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
          Share a few baseline details so we can personalize cost estimates and
          your retirement workspace.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-6">
        {errorMessage !== undefined && (
          <div className="border border-dashed border-brand-accent/40 bg-brand-accent/5 px-4 py-3 text-xs text-brand-accent">
            {errorMessage}
          </div>
        )}

        {/* About you */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
          <label className="flex flex-col gap-1.5">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Full Name
            </span>
            <input
              required
              disabled={isPending}
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
              }}
              placeholder="Alex Morgan"
              className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Age
            </span>
            <input
              required
              disabled={isPending}
              type="number"
              min={18}
              max={120}
              value={age}
              onChange={(event) => {
                setAge(event.target.value);
              }}
              placeholder="58"
              className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60"
            />
          </label>
        </div>

        {/* Household + Country */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Marital Status
            </span>
            <div className="grid h-11 grid-cols-2 border border-brand-base/25 bg-brand-surface-light">
              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  setIsMarried(false);
                }}
                className={`cursor-pointer border-r border-brand-base/20 font-roboto-mono text-xs transition-colors ${
                  isMarried === false
                    ? "bg-brand-primary font-medium text-white"
                    : "text-brand-text-muted hover:text-brand-text"
                }`}
              >
                Single
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  setIsMarried(true);
                }}
                className={`cursor-pointer font-roboto-mono text-xs transition-colors ${
                  isMarried === true
                    ? "bg-brand-primary font-medium text-white"
                    : "text-brand-text-muted hover:text-brand-text"
                }`}
              >
                Married
              </button>
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Current Country
            </span>
            <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3 focus-within:border-brand-primary">
              {selectedCountry !== undefined && (
                <img
                  src={`https://flagcdn.com/${selectedCountry.code}.svg`}
                  alt={selectedCountry.name}
                  className="size-4 shrink-0 rounded-full border border-brand-base/25 object-cover"
                />
              )}
              <select
                required
                disabled={isPending}
                value={countryId}
                onChange={(event) => {
                  handleCountryChange(event.target.value);
                }}
                className="w-0 flex-1 bg-transparent text-sm text-brand-text outline-none disabled:opacity-60"
              >
                <option value="" disabled>
                  Select country...
                </option>
                {SORTED_COUNTRIES.map((country) => (
                  <option key={country.id} value={country.id}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>
          </label>
        </div>

        {/* Financial baseline */}
        <div className="border-t border-brand-base/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Financial Baseline
            </span>
            <CurrencyMenu disabled={isPending} />
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-brand-text-muted">
                Monthly spending ({currency.code.toUpperCase()})
              </span>
              <input
                required
                disabled={isPending}
                type="number"
                min={0}
                step="any"
                value={expenditure}
                onChange={(event) => {
                  setExpenditure(event.target.value);
                }}
                placeholder="3500"
                className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-brand-text-muted">
                Current savings ({currency.code.toUpperCase()})
              </span>
              <input
                required
                disabled={isPending}
                type="number"
                min={0}
                step="any"
                value={savings}
                onChange={(event) => {
                  setSavings(event.target.value);
                }}
                placeholder="250000"
                className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-brand-base/15 pt-5">
          <button
            type="submit"
            disabled={isPending}
            className={`inline-flex h-11 items-center gap-2 rounded-full bg-brand-primary px-6 text-sm font-medium text-white transition-opacity ${
              isPending
                ? "cursor-not-allowed opacity-70"
                : "cursor-pointer hover:opacity-90"
            }`}
          >
            {isPending ? (
              <>
                <Lucide.LoaderCircle className="size-4 animate-spin" />
                <span>Saving profile...</span>
              </>
            ) : (
              <>
                <span>Continue to workspace</span>
                <Lucide.ArrowRight className="size-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function CurrencyMenu({ disabled }: { readonly disabled: boolean }) {
  const [selectedCurrency, setSelectedCurrency] = useCurrency();
  const currencies = useCurrencies();

  return (
    <Menu.Root>
      <Menu.Trigger
        type="button"
        disabled={disabled}
        className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-2.5 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <img
          src={`https://flagcdn.com/${selectedCurrency.country}.svg`}
          alt={selectedCurrency.code}
          className="size-3.5 rounded-full border border-brand-base/25 object-cover"
        />
        <span>{selectedCurrency.code.toUpperCase()}</span>
        <Lucide.ChevronDown className="size-3 text-brand-text-lighter" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6}>
          <Menu.Popup className="z-50 max-h-64 min-w-32 overflow-y-auto border border-brand-base/25 bg-brand-surface-light p-1 shadow-sm outline-none">
            {currencies.map((item) => (
              <Menu.Item
                key={item.code}
                onClick={() => {
                  setSelectedCurrency(item);
                }}
                className="flex cursor-pointer items-center gap-2 px-2.5 py-1.5 font-roboto-mono text-xs text-brand-text-muted outline-none select-none data-highlighted:bg-brand-surface data-highlighted:text-brand-text"
              >
                <img
                  src={`https://flagcdn.com/${item.country}.svg`}
                  alt={item.code}
                  className="size-3.5 rounded-full border border-brand-base/25 object-cover"
                />
                <span>{item.code.toUpperCase()}</span>
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function SuccessView({ name }: { readonly name: string }) {
  const firstName = name.trim().split(/\s+/v, 1)[0] ?? name;

  return (
    <div>
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
        Profile Ready
      </span>
      <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Welcome, <span className="text-brand-primary">{firstName}</span>
      </h1>
      <p className="mt-2.5 text-sm leading-relaxed text-brand-text-muted">
        Your profile is set up. Redirecting to your workspace now.
      </p>
    </div>
  );
}

function FailureView({ onRetry }: { readonly onRetry: () => void }) {
  return (
    <div>
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-accent uppercase">
        Setup Failed
      </span>
      <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Could not save profile
      </h1>
      <p className="mt-2.5 text-sm leading-relaxed text-brand-text-muted">
        We were unable to complete your onboarding. Please try again.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-brand-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <Lucide.RefreshCcw className="size-4" />
        <span>Try again</span>
      </button>
    </div>
  );
}
