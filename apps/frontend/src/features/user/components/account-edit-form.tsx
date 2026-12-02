import * as Result from "effect/Result";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import {
  Field,
  NativeSelect,
  NumberInput,
  TextInput,
} from "#/components/ui/field";
import { PageHeader } from "#/components/ui/page-header";
import { SegmentedControl } from "#/components/ui/segmented-control";
import { Spinner } from "#/components/ui/spinner";
import { AGE_YEARS_MAX, AGE_YEARS_MIN } from "#/config/constants";
import { getAllCountriesAlphabetical } from "#/data/catalog";
import type { CountryT } from "#/types/country";
import type { Profile, ProfileFormFields } from "#/types/profile";
import { validateProfileFormInput } from "#/utils/profile-validation";

type AccountFormDraft = {
  readonly name: string;
  readonly ageText: string;
  readonly countryId: string;
  readonly maritalChoice: string;
  readonly expenditureText: string;
  readonly savingsText: string;
};

function createAccountDraft(profile: Profile): AccountFormDraft {
  return {
    name: profile.name,
    ageText: String(profile.age),
    countryId: profile.country,
    maritalChoice: profile.married ? "married" : "single",
    expenditureText: String(profile.expenditure),
    savingsText: String(profile.savings),
  };
}

function AccountIdentityFields({
  draft,
  isBusy,
  onPatchDraft,
}: {
  readonly draft: AccountFormDraft;
  readonly isBusy: boolean;
  readonly onPatchDraft: (patch: Partial<AccountFormDraft>) => void;
}) {
  return (
    <>
      <Field.Root>
        <Field.MonoLabel>Full Name</Field.MonoLabel>
        <TextInput
          required
          disabled={isBusy}
          value={draft.name}
          onChange={(event) => {
            onPatchDraft({ name: event.target.value });
          }}
        />
      </Field.Root>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field.Root>
          <Field.MonoLabel>Age</Field.MonoLabel>
          <NumberInput
            required
            disabled={isBusy}
            min={AGE_YEARS_MIN}
            max={AGE_YEARS_MAX}
            value={draft.ageText}
            onChange={(event) => {
              onPatchDraft({ ageText: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Group>
          <Field.MonoLabel>Marital Status</Field.MonoLabel>
          <SegmentedControl.Root
            value={draft.maritalChoice}
            isDisabled={isBusy}
            onValueChange={(maritalChoice) => {
              onPatchDraft({ maritalChoice });
            }}
          >
            <SegmentedControl.Item itemValue="single">
              Single
            </SegmentedControl.Item>
            <SegmentedControl.Item itemValue="married">
              Married
            </SegmentedControl.Item>
          </SegmentedControl.Root>
        </Field.Group>
      </div>
    </>
  );
}

function AccountResidenceAndFinancialFields({
  countries,
  draft,
  isBusy,
  onPatchDraft,
}: {
  readonly countries: readonly CountryT[];
  readonly draft: AccountFormDraft;
  readonly isBusy: boolean;
  readonly onPatchDraft: (patch: Partial<AccountFormDraft>) => void;
}) {
  return (
    <>
      <Field.Root>
        <Field.MonoLabel>Country of Residence</Field.MonoLabel>
        <NativeSelect
          disabled={isBusy}
          value={draft.countryId}
          onChange={(event) => {
            onPatchDraft({ countryId: event.target.value });
          }}
        >
          {countries.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </NativeSelect>
      </Field.Root>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field.Root>
          <Field.MonoLabel>Monthly Expenditure (USD)</Field.MonoLabel>
          <NumberInput
            required
            disabled={isBusy}
            min={0}
            value={draft.expenditureText}
            onChange={(event) => {
              onPatchDraft({ expenditureText: event.target.value });
            }}
          />
        </Field.Root>

        <Field.Root>
          <Field.MonoLabel>Total Savings (USD)</Field.MonoLabel>
          <NumberInput
            required
            disabled={isBusy}
            min={0}
            value={draft.savingsText}
            onChange={(event) => {
              onPatchDraft({ savingsText: event.target.value });
            }}
          />
        </Field.Root>
      </div>
    </>
  );
}

function validateAccountDraft(draft: AccountFormDraft) {
  return validateProfileFormInput({
    name: draft.name,
    ageText: draft.ageText,
    countryId: draft.countryId,
    isMarried: draft.maritalChoice === "married",
    expenditureText: draft.expenditureText,
    savingsText: draft.savingsText,
  });
}

function AccountEditHeader() {
  return (
    <PageHeader.Root className="border-b-0 pb-0">
      <PageHeader.Heading>
        <PageHeader.Title>Edit Account</PageHeader.Title>
        <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
          Update your personal and financial profile details.
        </PageHeader.Description>
      </PageHeader.Heading>
    </PageHeader.Root>
  );
}

function AccountEditActions({
  isBusy,
  onCancel,
}: {
  readonly isBusy: boolean;
  readonly onCancel: () => void;
}) {
  return (
    <div className="mt-4 flex items-center justify-end gap-3 border-t border-dashed border-brand-base/30 pt-6">
      <Button variant="secondary" disabled={isBusy} onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" variant="primary" disabled={isBusy}>
        {isBusy && <Spinner className="stroke-white" />}
        <span>Save Changes</span>
      </Button>
    </div>
  );
}

export function AccountEditForm({
  profile,
  isBusy,
  serverErrorMessage,
  onCancel,
  onSave,
}: {
  readonly profile: Profile;
  readonly isBusy: boolean;
  readonly serverErrorMessage: string | undefined;
  readonly onCancel: () => void;
  readonly onSave: (fields: ProfileFormFields) => void;
}) {
  const countries = getAllCountriesAlphabetical();
  const [draft, setDraft] = React.useState<AccountFormDraft>(() =>
    createAccountDraft(profile),
  );
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);

  function patchDraft(patch: Partial<AccountFormDraft>): void {
    setDraft((previous) => ({ ...previous, ...patch }));
  }

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    Result.match(validateAccountDraft(draft), {
      onFailure(error) {
        setValidationMessage(error.message);
      },
      onSuccess(validated) {
        setValidationMessage(undefined);
        onSave(validated);
      },
    });
  }

  const displayedError = validationMessage ?? serverErrorMessage;

  return (
    <div className="max-w-xl">
      <AccountEditHeader />

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
        {displayedError !== undefined && (
          <Callout variant="error">{displayedError}</Callout>
        )}

        <AccountIdentityFields
          draft={draft}
          isBusy={isBusy}
          onPatchDraft={patchDraft}
        />

        <AccountResidenceAndFinancialFields
          countries={countries}
          draft={draft}
          isBusy={isBusy}
          onPatchDraft={patchDraft}
        />

        <AccountEditActions isBusy={isBusy} onCancel={onCancel} />
      </form>
    </div>
  );
}
