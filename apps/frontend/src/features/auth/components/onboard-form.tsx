import { Menu } from "@base-ui/react/menu";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import {
  Field,
  NativeSelect,
  NumberInput,
  TextInput,
} from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { SegmentedControl } from "#/components/ui/segmented-control";
import { Spinner } from "#/components/ui/spinner";
import { Eyebrow, MutedText, PageTitle } from "#/components/ui/typography";
import { AGE_YEARS_MAX, AGE_YEARS_MIN } from "#/config/constants";
import { getAllCountriesAlphabetical } from "#/data/catalog";
import { useCurrencies, useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { ProfileFormFields } from "#/types/profile";
import { toUsd } from "#/utils/currency";
import { validateProfileFormInput } from "#/utils/profile-validation";

function CurrencyInlineMenu({ isDisabled }: { readonly isDisabled: boolean }) {
  const currencies = useCurrencies();
  const [selectedCurrency, setSelectedCurrency] = useCurrency();

  return (
    <Menu.Root>
      <Menu.Trigger
        disabled={isDisabled}
        className="flex cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-2.5 py-1 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary disabled:opacity-60"
      >
        <Flag
          code={selectedCurrency.country}
          label={selectedCurrency.code}
          size="xs"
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
                <Flag code={item.country} label={item.code} size="xs" />
                <span>{item.code.toUpperCase()}</span>
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

type OnboardFormDraft = {
  readonly name: string;
  readonly ageText: string;
  readonly countryId: string;
  readonly maritalChoice: string | undefined;
  readonly expenditureText: string;
  readonly savingsText: string;
};

function createInitialOnboardDraft(
  initialValues: ProfileFormFields | undefined,
): OnboardFormDraft {
  if (initialValues === undefined) {
    return {
      name: "",
      ageText: "",
      countryId: "",
      maritalChoice: undefined,
      expenditureText: "",
      savingsText: "",
    };
  }

  return {
    name: initialValues.name,
    ageText: String(initialValues.age),
    countryId: initialValues.country,
    maritalChoice: initialValues.married ? "married" : "single",
    expenditureText: String(initialValues.expenditure),
    savingsText: String(initialValues.savings),
  };
}

function findMatchingCurrency(
  countryId: string,
  countries: readonly CountryT[],
  currencies: readonly CurrencyT[],
): CurrencyT | undefined {
  const picked = countries.find((item) => item.id === countryId);
  if (picked === undefined) {
    return undefined;
  }

  return currencies.find((item) => item.countries.includes(picked.code));
}

function validateOnboardDraft(draft: OnboardFormDraft, currency: CurrencyT) {
  const isMarried =
    draft.maritalChoice === undefined
      ? undefined
      : draft.maritalChoice === "married";

  return validateProfileFormInput({
    name: draft.name,
    ageText: draft.ageText,
    countryId: draft.countryId,
    isMarried,
    expenditureText: draft.expenditureText,
    savingsText: draft.savingsText,
  }).pipe(
    Result.map((validated) => ({
      ...validated,
      expenditure: toUsd(validated.expenditure, currency),
      savings: toUsd(validated.savings, currency),
    })),
  );
}

function OnboardNameAgeFields({
  name,
  ageText,
  isPending,
  onNameChange,
  onAgeChange,
}: {
  readonly name: string;
  readonly ageText: string;
  readonly isPending: boolean;
  readonly onNameChange: (next: string) => void;
  readonly onAgeChange: (next: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
      <Field.Root>
        <Field.MonoLabel>Full Name</Field.MonoLabel>
        <TextInput
          required
          disabled={isPending}
          autoComplete="name"
          value={name}
          onChange={(event) => {
            onNameChange(event.target.value);
          }}
          placeholder="Alex Morgan"
        />
      </Field.Root>

      <Field.Root>
        <Field.MonoLabel>Age</Field.MonoLabel>
        <NumberInput
          required
          disabled={isPending}
          min={AGE_YEARS_MIN}
          max={AGE_YEARS_MAX}
          value={ageText}
          onChange={(event) => {
            onAgeChange(event.target.value);
          }}
          placeholder="58"
        />
      </Field.Root>
    </div>
  );
}

function OnboardHouseholdCountryFields({
  countries,
  countryId,
  maritalChoice,
  isPending,
  onMaritalChange,
  onCountryChange,
}: {
  readonly countries: readonly CountryT[];
  readonly countryId: string;
  readonly maritalChoice: string | undefined;
  readonly isPending: boolean;
  readonly onMaritalChange: (next: string) => void;
  readonly onCountryChange: (next: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field.Group>
        <Field.MonoLabel>Marital Status</Field.MonoLabel>
        <SegmentedControl.Root
          value={maritalChoice}
          isDisabled={isPending}
          onValueChange={onMaritalChange}
        >
          <SegmentedControl.Item itemValue="single">
            Single
          </SegmentedControl.Item>
          <SegmentedControl.Item itemValue="married">
            Married
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </Field.Group>

      <Field.Root>
        <Field.MonoLabel>Country of Residence</Field.MonoLabel>
        <NativeSelect
          required
          disabled={isPending}
          value={countryId}
          onChange={(event) => {
            onCountryChange(event.target.value);
          }}
        >
          <option value="">Select country...</option>
          {countries.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </NativeSelect>
      </Field.Root>
    </div>
  );
}

function OnboardIdentityFields({
  countries,
  draft,
  isPending,
  onPatchDraft,
  onCountryChange,
}: {
  readonly countries: readonly CountryT[];
  readonly draft: OnboardFormDraft;
  readonly isPending: boolean;
  readonly onPatchDraft: (patch: Partial<OnboardFormDraft>) => void;
  readonly onCountryChange: (next: string) => void;
}) {
  return (
    <>
      <OnboardNameAgeFields
        name={draft.name}
        ageText={draft.ageText}
        isPending={isPending}
        onNameChange={(name) => {
          onPatchDraft({ name });
        }}
        onAgeChange={(ageText) => {
          onPatchDraft({ ageText });
        }}
      />
      <OnboardHouseholdCountryFields
        countries={countries}
        countryId={draft.countryId}
        maritalChoice={draft.maritalChoice}
        isPending={isPending}
        onMaritalChange={(maritalChoice) => {
          onPatchDraft({ maritalChoice });
        }}
        onCountryChange={onCountryChange}
      />
    </>
  );
}

function OnboardFinancialFields({
  currency,
  expenditureText,
  savingsText,
  isPending,
  onExpenditureChange,
  onSavingsChange,
}: {
  readonly currency: CurrencyT;
  readonly expenditureText: string;
  readonly savingsText: string;
  readonly isPending: boolean;
  readonly onExpenditureChange: (next: string) => void;
  readonly onSavingsChange: (next: string) => void;
}) {
  return (
    <div className="border border-dashed border-brand-base/30 bg-brand-surface/35 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <Eyebrow>Financial Baseline</Eyebrow>
        <CurrencyInlineMenu isDisabled={isPending} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.MonoLabel>
            Monthly Expenditure ({currency.code})
          </Field.MonoLabel>
          <NumberInput
            required
            disabled={isPending}
            min={0}
            value={expenditureText}
            onChange={(event) => {
              onExpenditureChange(event.target.value);
            }}
            placeholder="3200"
          />
        </Field.Root>

        <Field.Root>
          <Field.MonoLabel>
            Retirement Savings ({currency.code})
          </Field.MonoLabel>
          <NumberInput
            required
            disabled={isPending}
            min={0}
            value={savingsText}
            onChange={(event) => {
              onSavingsChange(event.target.value);
            }}
            placeholder="450000"
          />
        </Field.Root>
      </div>
    </div>
  );
}

function OnboardSubmitButton({ isPending }: { readonly isPending: boolean }) {
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={isPending}
      className="w-full"
    >
      {isPending ? (
        <>
          <Spinner className="stroke-white" />
          <span>Saving profile...</span>
        </>
      ) : (
        <>
          <span>Complete setup</span>
          <Lucide.ArrowRight className="size-4" />
        </>
      )}
    </Button>
  );
}

function OnboardFormHeader() {
  return (
    <header className="border-b border-dashed border-brand-base/30 pb-5">
      <Eyebrow>Account Setup</Eyebrow>
      <PageTitle className="mt-1.5">Set up your profile</PageTitle>
      <MutedText className="mt-2 sm:text-sm">
        Share a few baseline details so we can personalize cost estimates and
        your retirement workspace.
      </MutedText>
    </header>
  );
}

function useOnboardDraftState(initialValues: ProfileFormFields | undefined) {
  const countries = getAllCountriesAlphabetical();
  const currencies = useCurrencies();
  const [currency, setCurrency] = useCurrency();
  const [draft, setDraft] = React.useState<OnboardFormDraft>(() =>
    createInitialOnboardDraft(initialValues),
  );

  function patchDraft(patch: Partial<OnboardFormDraft>): void {
    setDraft((previous) => ({ ...previous, ...patch }));
  }

  function selectCountry(nextCountryId: string): void {
    patchDraft({ countryId: nextCountryId });
    const matchingCurrency = findMatchingCurrency(
      nextCountryId,
      countries,
      currencies,
    );
    if (matchingCurrency !== undefined) {
      setCurrency(matchingCurrency);
    }
  }

  return { countries, currency, draft, patchDraft, selectCountry };
}

export function OnboardProfileForm({
  initialValues,
  isPending,
  onSubmit,
}: {
  readonly initialValues: ProfileFormFields | undefined;
  readonly isPending: boolean;
  readonly onSubmit: (values: ProfileFormFields) => void;
}) {
  const state = useOnboardDraftState(initialValues);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  function handleFormSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    Result.match(validateOnboardDraft(state.draft, state.currency), {
      onFailure(error) {
        setErrorMessage(error.message);
      },
      onSuccess(submission) {
        setErrorMessage(undefined);
        onSubmit(submission);
      },
    });
  }

  return (
    <div>
      <OnboardFormHeader />

      <form onSubmit={handleFormSubmit} className="mt-7 flex flex-col gap-6">
        {errorMessage !== undefined && (
          <Callout variant="error">{errorMessage}</Callout>
        )}

        <OnboardIdentityFields
          countries={state.countries}
          draft={state.draft}
          isPending={isPending}
          onPatchDraft={state.patchDraft}
          onCountryChange={state.selectCountry}
        />

        <OnboardFinancialFields
          currency={state.currency}
          expenditureText={state.draft.expenditureText}
          savingsText={state.draft.savingsText}
          isPending={isPending}
          onExpenditureChange={(expenditureText) => {
            state.patchDraft({ expenditureText });
          }}
          onSavingsChange={(savingsText) => {
            state.patchDraft({ savingsText });
          }}
        />

        <OnboardSubmitButton isPending={isPending} />
      </form>
    </div>
  );
}
