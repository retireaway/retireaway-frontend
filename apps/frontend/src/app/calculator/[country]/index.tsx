import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { DestinationRail } from "./destination-rail";
import { AppFrame } from "#/components/app-frame";
import { useCurrency } from "#/contexts/currency";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import { fromUsd, toUsd } from "#/utils/currency";

const ALL_COUNTRIES = COUNTRIES as readonly CountryT[];
const SORTED_COUNTRIES = [...ALL_COUNTRIES].toSorted((countryA, countryB) =>
  countryA.name.localeCompare(countryB.name),
);

function usdToRoundedDisplay(amountUsd: number, currency: CurrencyT): string {
  const converted = fromUsd(amountUsd, currency);
  return String(Math.round(converted));
}

type EncodedCalculatorInput = {
  readonly sourceCountry?: string;
  readonly currentAge?: string;
  readonly retirementAge?: string;
  readonly headCount?: string;
  readonly expenditure?: string;
  readonly currentSavings?: string;
  readonly retirementDuration?: string;
};

function decodeInitialQuery(
  rawQuery: string | null,
): EncodedCalculatorInput | undefined {
  if (rawQuery === null || rawQuery.length === 0) {
    return undefined;
  }

  try {
    const json = atob(decodeURIComponent(rawQuery));
    return JSON.parse(json) as EncodedCalculatorInput;
  } catch {
    return undefined;
  }
}

export function Calculator() {
  const { country: slug } = Wouter.useParams();
  const [, setLocation] = Wouter.useLocation();

  const country = React.useMemo(
    () => ALL_COUNTRIES.find((item) => item.slug === slug),
    [slug],
  );

  if (country === undefined) {
    return (
      <AppFrame
        activeSection="Explore"
        crumbs={[
          {
            label: "Explore",
            onClick() {
              setLocation("/explore");
            },
          },
          { label: "Calculator" },
          { label: "Not found" },
        ]}
      >
        <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center">
          <p className="text-base font-medium text-brand-text">
            Destination not found
          </p>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
            Choose a destination from Explore to estimate your retirement costs.
          </p>
          <Wouter.Link
            href="/explore/destinations"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Browse destinations
          </Wouter.Link>
        </div>
      </AppFrame>
    );
  }

  return <CalculatorContent key={country.id} country={country} />;
}

function CalculatorContent({ country }: { readonly country: CountryT }) {
  const session = useSession();
  const [currency] = useCurrency();
  const [parameters] = Wouter.useSearchParams();
  const [, navigate] = Wouter.useLocation();

  const decoded = React.useMemo(
    () => decodeInitialQuery(parameters.get("q")),
    [parameters],
  );

  const profile =
    session.tag === "Authenticated" ? session.profile : undefined;

  const [sourceCountryId, setSourceCountryId] = React.useState<string>(() => {
    if (decoded?.sourceCountry !== undefined) {
      return decoded.sourceCountry;
    }

    if (profile !== undefined) {
      return profile.country;
    }

    return (
      ALL_COUNTRIES.find((item) => item.slug === "united-states")?.id ??
      SORTED_COUNTRIES[0]?.id ??
      ""
    );
  });

  const [currentAge, setCurrentAge] = React.useState<string>(() => {
    if (decoded?.currentAge !== undefined) {
      return decoded.currentAge;
    }

    if (profile !== undefined) {
      return String(profile.age);
    }

    return "55";
  });

  const [retirementAge, setRetirementAge] = React.useState<string>(() => {
    if (decoded?.retirementAge !== undefined) {
      return decoded.retirementAge;
    }

    if (profile !== undefined) {
      return String(Math.max(profile.age + 5, 65));
    }

    return "65";
  });

  const [headCount, setHeadCount] = React.useState<"single" | "couple">(() => {
    if (decoded?.headCount === "single" || decoded?.headCount === "couple") {
      return decoded.headCount;
    }

    if (profile !== undefined) {
      return profile.married ? "couple" : "single";
    }

    return "couple";
  });

  const [expenditure, setExpenditure] = React.useState<string>(() => {
    if (decoded?.expenditure !== undefined) {
      return usdToRoundedDisplay(Number(decoded.expenditure), currency);
    }

    if (profile !== undefined) {
      return usdToRoundedDisplay(profile.expenditure, currency);
    }

    return usdToRoundedDisplay(4000, currency);
  });

  const [currentSavings, setCurrentSavings] = React.useState<string>(() => {
    if (decoded?.currentSavings !== undefined) {
      return usdToRoundedDisplay(Number(decoded.currentSavings), currency);
    }

    if (profile !== undefined) {
      return usdToRoundedDisplay(profile.savings, currency);
    }

    return usdToRoundedDisplay(250_000, currency);
  });

  const [retirementDuration, setRetirementDuration] = React.useState<string>(
    () => decoded?.retirementDuration ?? "30",
  );

  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const selectedSourceCountry = ALL_COUNTRIES.find(
    (item) => item.id === sourceCountryId,
  );

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sourceCountryId.length === 0) {
      setErrorMessage("Select your current country of residence.");
      return;
    }

    const parsedCurrentAge = Number(currentAge);
    if (
      !Number.isFinite(parsedCurrentAge) ||
      parsedCurrentAge < 18 ||
      parsedCurrentAge > 100
    ) {
      setErrorMessage("Enter a current age between 18 and 100.");
      return;
    }

    const parsedRetirementAge = Number(retirementAge);
    if (
      !Number.isFinite(parsedRetirementAge) ||
      parsedRetirementAge < parsedCurrentAge ||
      parsedRetirementAge > 105
    ) {
      setErrorMessage(
        "Target retirement age must be greater than or equal to your current age.",
      );
      return;
    }

    const parsedDuration = Number(retirementDuration);
    if (
      !Number.isFinite(parsedDuration) ||
      parsedDuration < 1 ||
      parsedDuration > 60
    ) {
      setErrorMessage("Enter a retirement duration between 1 and 60 years.");
      return;
    }

    const parsedExpenditure = Number(expenditure);
    if (!Number.isFinite(parsedExpenditure) || parsedExpenditure <= 0) {
      setErrorMessage("Enter a monthly spending amount greater than zero.");
      return;
    }

    const parsedSavings = Number(currentSavings);
    if (!Number.isFinite(parsedSavings) || parsedSavings < 0) {
      setErrorMessage("Enter a valid current savings amount.");
      return;
    }

    setErrorMessage(undefined);

    const payload = {
      targetCountry: country.id,
      sourceCountry: sourceCountryId,
      currentAge: String(parsedCurrentAge),
      retirementAge: String(parsedRetirementAge),
      headCount,
      expenditure: String(Math.round(toUsd(parsedExpenditure, currency))),
      currentSavings: String(Math.round(toUsd(parsedSavings, currency))),
      retirementDuration: String(parsedDuration),
    };

    const parameter = encodeURIComponent(btoa(JSON.stringify(payload)));
    navigate(`/calculator/${country.slug}/results?q=${parameter}`);
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            navigate("/explore");
          },
        },
        {
          label: "Destinations",
          onClick() {
            navigate("/explore/destinations");
          },
        },
        {
          label: country.name,
          onClick() {
            navigate(`/explore/destinations/${country.slug}`);
          },
        },
        { label: "Cost Calculator" },
      ]}
      wide
    >
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-brand-base/30 pb-6">
        <div>
          <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Retirement Cost Calculator
          </span>
          <h1 className="mt-1.5 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Estimate retiring in {country.name}
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Adjust your current monthly spending to {country.name}&apos;s cost
            of living and model inflation-adjusted retirement costs and savings
            needs.
          </p>
        </div>

        <span className="font-roboto-mono text-xs text-brand-text-muted">
          Inflation rate: {Number((country.inflationRate * 100).toFixed(1))}% /
          yr
        </span>
      </header>

      {/* Main 2-column layout */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <DestinationRail
            country={country}
            onSwitchCountry={(nextSlug) => {
              navigate(`/calculator/${nextSlug}`);
            }}
          />
        </aside>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-8 border border-brand-base/20 bg-brand-surface-light p-5 sm:p-8"
        >
          {errorMessage !== undefined && (
            <div className="border border-dashed border-brand-accent/40 bg-brand-accent/5 px-4 py-3 text-xs text-brand-accent">
              {errorMessage}
            </div>
          )}

          {/* Section 1: Location & Household */}
          <fieldset className="flex flex-col gap-5">
            <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
              01 · Current Location & Household
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Where do you currently live?
                </span>
                <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3 focus-within:border-brand-primary">
                  {selectedSourceCountry !== undefined && (
                    <img
                      src={`https://flagcdn.com/${selectedSourceCountry.code}.svg`}
                      alt={selectedSourceCountry.name}
                      className="size-4 shrink-0 rounded-full border border-brand-base/25 object-cover"
                    />
                  )}
                  <select
                    required
                    value={sourceCountryId}
                    onChange={(event) => {
                      setSourceCountryId(event.target.value);
                    }}
                    className="w-0 flex-1 bg-transparent text-sm text-brand-text outline-none"
                  >
                    <option value="" disabled>
                      Select country...
                    </option>
                    {SORTED_COUNTRIES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Who are you planning for?
                </span>
                <div className="grid h-11 grid-cols-2 border border-brand-base/25 bg-brand-surface-light">
                  <button
                    type="button"
                    onClick={() => {
                      setHeadCount("single");
                    }}
                    className={`cursor-pointer border-r border-brand-base/20 font-roboto-mono text-xs transition-colors ${
                      headCount === "single"
                        ? "bg-brand-primary font-medium text-white"
                        : "text-brand-text-muted hover:text-brand-text"
                    }`}
                  >
                    Just me
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHeadCount("couple");
                    }}
                    className={`cursor-pointer font-roboto-mono text-xs transition-colors ${
                      headCount === "couple"
                        ? "bg-brand-primary font-medium text-white"
                        : "text-brand-text-muted hover:text-brand-text"
                    }`}
                  >
                    Partner & I
                  </button>
                </div>
              </div>
            </div>
          </fieldset>

          {/* Section 2: Timeline */}
          <fieldset className="flex flex-col gap-5 border-t border-brand-base/15 pt-7">
            <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
              02 · Retirement Timeline
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Current age
                </span>
                <input
                  required
                  type="number"
                  min={18}
                  max={100}
                  value={currentAge}
                  onChange={(event) => {
                    setCurrentAge(event.target.value);
                  }}
                  className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Target retirement age
                </span>
                <input
                  required
                  type="number"
                  min={18}
                  max={105}
                  value={retirementAge}
                  onChange={(event) => {
                    setRetirementAge(event.target.value);
                  }}
                  className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Years in retirement
                </span>
                <input
                  required
                  type="number"
                  min={1}
                  max={60}
                  value={retirementDuration}
                  onChange={(event) => {
                    setRetirementDuration(event.target.value);
                  }}
                  className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-primary"
                />
              </label>
            </div>
          </fieldset>

          {/* Section 3: Finances */}
          <fieldset className="flex flex-col gap-5 border-t border-brand-base/15 pt-7">
            <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
              03 · Spending & Savings ({currency.code.toUpperCase()})
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Current monthly spending ({currency.code.toUpperCase()})
                </span>
                <input
                  required
                  type="number"
                  min={1}
                  step="any"
                  value={expenditure}
                  onChange={(event) => {
                    setExpenditure(event.target.value);
                  }}
                  className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-primary"
                />
                <span className="font-roboto-mono text-[10px] text-brand-text-light">
                  Used to scale your lifestyle to {country.name}
                </span>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-brand-text">
                  Current retirement savings ({currency.code.toUpperCase()})
                </span>
                <input
                  required
                  type="number"
                  min={0}
                  step="any"
                  value={currentSavings}
                  onChange={(event) => {
                    setCurrentSavings(event.target.value);
                  }}
                  className="h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-primary"
                />
                <span className="font-roboto-mono text-[10px] text-brand-text-light">
                  Projected at 6% annual return until retirement
                </span>
              </label>
            </div>
          </fieldset>

          {/* Submit bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-base/15 pt-6">
            <p className="font-roboto-mono text-[11px] text-brand-text-light">
              Switch currency anytime in the topbar.
            </p>

            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-brand-primary px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Lucide.Calculator className="size-4" />
              <span>Calculate retirement costs</span>
              <Lucide.ArrowRight className="size-4" />
            </button>
          </div>
        </form>
      </div>
    </AppFrame>
  );
}
