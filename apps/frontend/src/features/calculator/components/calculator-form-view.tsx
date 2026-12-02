import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { CalculatorDestinationRail } from "./destination-rail";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { Button, buttonVariants } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { EmptyState } from "#/components/ui/empty-state";
import { Field, NumberInput } from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { SegmentedControl } from "#/components/ui/segmented-control";
import {
  AGE_YEARS_MIN,
  RETIREMENT_AGE_YEARS_MAX,
  RETIREMENT_DURATION_YEARS_DEFAULT,
  RETIREMENT_DURATION_YEARS_MAX,
  RETIREMENT_DURATION_YEARS_MIN,
} from "#/config/constants";
import { paths } from "#/config/paths";
import {
  findCountryById,
  findCountryBySlug,
  getAllCountriesAlphabetical,
  getCountryBySlugResult,
} from "#/data/catalog";
import type { CalculatorHeadCount } from "#/features/calculator/utils/calculator-math";
import {
  type CalculatorEncodedPayload,
  type CalculatorFormDraft,
  decodeCalculatorDraftOption,
  encodeCalculatorInputsResult,
  validateCalculatorFormResult,
} from "#/features/calculator/utils/calculator-query";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { Profile } from "#/types/profile";
import { fromUsd } from "#/utils/currency";

const DEFAULT_CURRENT_AGE = 55;
const DEFAULT_RETIREMENT_AGE = 65;
const DEFAULT_EXPENDITURE_USD = 4000;
const DEFAULT_SAVINGS_USD = 250_000;

function usdToRoundedInputString(
  amountUsd: number,
  currency: CurrencyT,
): string {
  return String(Math.round(fromUsd(amountUsd, currency)));
}

function resolveInitialHeadCount(
  decodedHeadCount: string | undefined,
  profile: Profile | undefined,
): CalculatorHeadCount {
  if (decodedHeadCount === "single" || decodedHeadCount === "couple") {
    return decodedHeadCount;
  }

  if (profile !== undefined) {
    return profile.married ? "couple" : "single";
  }

  return "couple";
}

function resolveNumericFallback(
  rawEncoded: string | undefined,
  profileAmount: number | undefined,
  defaultUsd: number,
): number {
  const parsed = Number(rawEncoded);
  if (rawEncoded !== undefined && Number.isFinite(parsed)) {
    return parsed;
  }

  return profileAmount ?? defaultUsd;
}

function resolveSourceCountryId(
  decodedSource: string | undefined,
  profileCountry: string | undefined,
): string {
  if (decodedSource !== undefined) {
    return decodedSource;
  }

  if (profileCountry !== undefined) {
    return profileCountry;
  }

  return (
    Option.getOrUndefined(findCountryBySlug("united-states"))?.id ??
    getAllCountriesAlphabetical()[0]?.id ??
    ""
  );
}

function createInitialCalculatorDraft(
  decoded: CalculatorEncodedPayload | undefined,
  profile: Profile | undefined,
  currency: CurrencyT,
): CalculatorFormDraft {
  const currentAgeValue =
    profile === undefined ? DEFAULT_CURRENT_AGE : profile.age;
  const retirementAgeValue =
    profile === undefined
      ? DEFAULT_RETIREMENT_AGE
      : Math.max(profile.age + 5, DEFAULT_RETIREMENT_AGE);

  const expenditureUsd = resolveNumericFallback(
    decoded?.expenditure,
    profile?.expenditure,
    DEFAULT_EXPENDITURE_USD,
  );
  const savingsUsd = resolveNumericFallback(
    decoded?.currentSavings,
    profile?.savings,
    DEFAULT_SAVINGS_USD,
  );

  return {
    sourceCountryId: resolveSourceCountryId(
      decoded?.sourceCountry,
      profile?.country,
    ),
    currentAge: decoded?.currentAge ?? String(currentAgeValue),
    retirementAge: decoded?.retirementAge ?? String(retirementAgeValue),
    retirementDuration:
      decoded?.retirementDuration ?? String(RETIREMENT_DURATION_YEARS_DEFAULT),
    headCount: resolveInitialHeadCount(decoded?.headCount, profile),
    expenditure: usdToRoundedInputString(expenditureUsd, currency),
    currentSavings: usdToRoundedInputString(savingsUsd, currency),
  };
}

export function CalculatorNotFoundView() {
  const [, setLocation] = Wouter.useLocation();

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            setLocation(paths.explore.hub.getHref());
          },
        },
        { label: "Calculator" },
        { label: "Not found" },
      ]}
    >
      <EmptyState.Root>
        <EmptyState.Title>Destination not found</EmptyState.Title>
        <EmptyState.Description>
          Choose a destination from Explore to estimate your retirement costs.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Wouter.Link
            href={paths.explore.destinations.getHref()}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "px-5",
            })}
          >
            Browse destinations
          </Wouter.Link>
        </EmptyState.Actions>
      </EmptyState.Root>
    </AppFrame>
  );
}

function LocationAndHouseholdFields({
  sourceCountryId,
  headCount,
  onChangeSourceCountry,
  onChangeHeadCount,
}: {
  readonly sourceCountryId: string;
  readonly headCount: CalculatorHeadCount;
  readonly onChangeSourceCountry: (nextId: string) => void;
  readonly onChangeHeadCount: (nextHeadCount: CalculatorHeadCount) => void;
}) {
  const selectedSource = Option.getOrUndefined(
    findCountryById(sourceCountryId),
  );

  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        01 · Current Location &amp; Household
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>Where do you currently live?</Field.Label>
          <div className="flex h-11 items-center gap-2.5 border border-brand-base/25 bg-brand-surface-light px-3 focus-within:border-brand-primary">
            {selectedSource !== undefined && (
              <Flag
                code={selectedSource.code}
                label={selectedSource.name}
                size="xs"
              />
            )}
            <select
              required
              value={sourceCountryId}
              onChange={(event) => {
                onChangeSourceCountry(event.target.value);
              }}
              className="w-0 flex-1 bg-transparent text-sm text-brand-text outline-none"
            >
              <option value="" disabled>
                Select country...
              </option>
              {getAllCountriesAlphabetical().map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </Field.Root>

        <Field.Group>
          <Field.Label>Who are you planning for?</Field.Label>
          <SegmentedControl.Root
            value={headCount}
            onValueChange={(nextValue) => {
              onChangeHeadCount(nextValue === "single" ? "single" : "couple");
            }}
          >
            <SegmentedControl.Item itemValue="single">
              Just me
            </SegmentedControl.Item>
            <SegmentedControl.Item itemValue="couple">
              Partner &amp; I
            </SegmentedControl.Item>
          </SegmentedControl.Root>
        </Field.Group>
      </div>
    </fieldset>
  );
}

function TimelineFields({
  draft,
  onPatchDraft,
}: {
  readonly draft: CalculatorFormDraft;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-5 border-t border-brand-base/15 pt-7">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        02 · Retirement Timeline
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field.Root>
          <Field.Label>Current age</Field.Label>
          <NumberInput
            required
            min={AGE_YEARS_MIN}
            max={100}
            value={draft.currentAge}
            onChange={(event) => {
              onPatchDraft({ currentAge: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Target retirement age</Field.Label>
          <NumberInput
            required
            min={AGE_YEARS_MIN}
            max={RETIREMENT_AGE_YEARS_MAX}
            value={draft.retirementAge}
            onChange={(event) => {
              onPatchDraft({ retirementAge: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Root>
          <Field.Label>Years in retirement</Field.Label>
          <NumberInput
            required
            min={RETIREMENT_DURATION_YEARS_MIN}
            max={RETIREMENT_DURATION_YEARS_MAX}
            value={draft.retirementDuration}
            onChange={(event) => {
              onPatchDraft({ retirementDuration: event.target.value });
            }}
          />
        </Field.Root>
      </div>
    </fieldset>
  );
}

function FinanceFields({
  draft,
  currencyCode,
  targetCountryName,
  onPatchDraft,
}: {
  readonly draft: CalculatorFormDraft;
  readonly currencyCode: string;
  readonly targetCountryName: string;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
}) {
  const upperCode = currencyCode.toUpperCase();

  return (
    <fieldset className="flex flex-col gap-5 border-t border-brand-base/15 pt-7">
      <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
        03 · Spending &amp; Savings ({upperCode})
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>Current monthly spending ({upperCode})</Field.Label>
          <NumberInput
            required
            min={1}
            step="any"
            value={draft.expenditure}
            onChange={(event) => {
              onPatchDraft({ expenditure: event.target.value });
            }}
          />
          <Field.Hint>
            Used to scale your lifestyle to {targetCountryName}
          </Field.Hint>
        </Field.Root>

        <Field.Root>
          <Field.Label>Current retirement savings ({upperCode})</Field.Label>
          <NumberInput
            required
            min={0}
            step="any"
            value={draft.currentSavings}
            onChange={(event) => {
              onPatchDraft({ currentSavings: event.target.value });
            }}
          />
          <Field.Hint>
            Projected at 6% annual return until retirement
          </Field.Hint>
        </Field.Root>
      </div>
    </fieldset>
  );
}

function buildCalculatorFormCrumbs(
  country: CountryT,
  navigate: (href: string) => void,
): readonly FrameCrumb[] {
  return [
    {
      label: "Explore",
      onClick() {
        navigate(paths.explore.hub.getHref());
      },
    },
    {
      label: "Destinations",
      onClick() {
        navigate(paths.explore.destinations.getHref());
      },
    },
    {
      label: country.name,
      onClick() {
        navigate(paths.explore.destination.getHref(country.slug));
      },
    },
    { label: "Cost Calculator" },
  ];
}

function CalculatorPageHeader({ country }: { readonly country: CountryT }) {
  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Eyebrow>Retirement Cost Calculator</PageHeader.Eyebrow>
        <PageHeader.Title>Estimate retiring in {country.name}</PageHeader.Title>
        <PageHeader.Description className="text-xs sm:text-sm">
          Adjust your current monthly spending to {country.name}&apos;s cost of
          living and model inflation-adjusted retirement costs and savings
          needs.
        </PageHeader.Description>
      </PageHeader.Heading>

      <span className="font-roboto-mono text-xs text-brand-text-muted">
        Inflation rate: {Number((country.inflationRate * 100).toFixed(1))}% / yr
      </span>
    </PageHeader.Root>
  );
}

function CalculatorFormElement({
  country,
  currencyCode,
  draft,
  errorMessage,
  onPatchDraft,
  onSubmit,
}: {
  readonly country: CountryT;
  readonly currencyCode: string;
  readonly draft: CalculatorFormDraft;
  readonly errorMessage: string | undefined;
  readonly onPatchDraft: (patch: Partial<CalculatorFormDraft>) => void;
  readonly onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-8 border border-brand-base/20 bg-brand-surface-light p-5 sm:p-8"
    >
      {errorMessage !== undefined && (
        <Callout variant="error">{errorMessage}</Callout>
      )}

      <LocationAndHouseholdFields
        sourceCountryId={draft.sourceCountryId}
        headCount={draft.headCount}
        onChangeSourceCountry={(sourceCountryId) => {
          onPatchDraft({ sourceCountryId });
        }}
        onChangeHeadCount={(headCount) => {
          onPatchDraft({ headCount });
        }}
      />

      <TimelineFields draft={draft} onPatchDraft={onPatchDraft} />

      <FinanceFields
        draft={draft}
        currencyCode={currencyCode}
        targetCountryName={country.name}
        onPatchDraft={onPatchDraft}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-base/15 pt-6">
        <p className="font-roboto-mono text-[11px] text-brand-text-light">
          Switch currency anytime in the topbar.
        </p>

        <Button type="submit" variant="primary" size="lg">
          <Lucide.Calculator className="size-4" />
          <span>Calculate retirement costs</span>
          <Lucide.ArrowRight className="size-4" />
        </Button>
      </div>
    </form>
  );
}

function CalculatorFormBody({ country }: { readonly country: CountryT }) {
  const session = useSession();
  const [currency] = useCurrency();
  const [parameters] = Wouter.useSearchParams();
  const [, navigate] = Wouter.useLocation();

  const decoded = React.useMemo(
    () => Option.getOrUndefined(decodeCalculatorDraftOption(parameters.get("q"))),
    [parameters],
  );
  const profile =
    session.tag === "Authenticated" ? session.profile : undefined;

  const [draft, setDraft] = React.useState<CalculatorFormDraft>(() =>
    createInitialCalculatorDraft(decoded, profile, currency),
  );
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>();

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const outcome = validateCalculatorFormResult(
      draft,
      currency,
      country,
    ).pipe(Result.flatMap(encodeCalculatorInputsResult));

    Result.match(outcome, {
      onFailure(error) {
        setErrorMessage(error.message);
      },
      onSuccess(encodedQuery) {
        setErrorMessage(undefined);
        navigate(paths.calculator.results.getHref(country.slug, encodedQuery));
      },
    });
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={buildCalculatorFormCrumbs(country, navigate)}
      isWide={true}
    >
      <CalculatorPageHeader country={country} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <CalculatorDestinationRail
            country={country}
            onSwitchCountry={(nextSlug) => {
              navigate(paths.calculator.form.getHref(nextSlug));
            }}
          />
        </aside>

        <CalculatorFormElement
          country={country}
          currencyCode={currency.code}
          draft={draft}
          errorMessage={errorMessage}
          onPatchDraft={(patch) => {
            setDraft((previous) => ({ ...previous, ...patch }));
          }}
          onSubmit={handleSubmit}
        />
      </div>
    </AppFrame>
  );
}

export function CalculatorFormView() {
  const { country: slug } = Wouter.useParams();

  return Result.match(getCountryBySlugResult(slug ?? ""), {
    onFailure: () => <CalculatorNotFoundView />,
    onSuccess: (country) => (
      <CalculatorFormBody key={country.id} country={country} />
    ),
  });
}
