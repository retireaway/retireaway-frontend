import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { Field, NativeSelect, TextInput } from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { Spinner } from "#/components/ui/spinner";
import {
  findCountryById,
  findCountryBySlug,
  findSpecialistsForCountrySlug,
  getAllCountriesAlphabetical,
} from "#/data/catalog";
import { validatePlanName } from "#/features/plans/utils/plan-validation";
import type { CountryT } from "#/types/country";
import type { Plan } from "#/types/workspace";
import { assertDefined } from "#/utils/assert";

function resolveInitialCreateCountry(
  countries: readonly CountryT[],
  initialCountrySlug: string | undefined,
): CountryT {
  const fallbackCountry = countries[0];
  assertDefined(fallbackCountry, "countries catalog must contain >= 1 country");

  return initialCountrySlug === undefined
    ? fallbackCountry
    : Option.getOrElse(
        findCountryBySlug(initialCountrySlug),
        () => fallbackCountry,
      );
}

function submitValidatedPlanName(
  rawName: string,
  setValidationMessage: (message: string | undefined) => void,
  onValidName: (validName: string) => void,
): void {
  Result.match(validatePlanName(rawName), {
    onFailure(error) {
      setValidationMessage(error.message);
    },
    onSuccess(validName) {
      setValidationMessage(undefined);
      onValidName(validName);
    },
  });
}

function PlanFormHeader({
  title,
  description,
}: {
  readonly title: string;
  readonly description: string;
}) {
  return (
    <PageHeader.Root className="border-b-0 pb-0">
      <PageHeader.Heading>
        <PageHeader.Title>{title}</PageHeader.Title>
        <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
          {description}
        </PageHeader.Description>
      </PageHeader.Heading>
    </PageHeader.Root>
  );
}

function PlanFormActions({
  submitLabel,
  isBusy,
  onCancel,
}: {
  readonly submitLabel: string;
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
        <span>{submitLabel}</span>
      </Button>
    </div>
  );
}

function PlanSeedCallout({
  countrySlug,
  countryName,
}: {
  readonly countrySlug: string;
  readonly countryName: string;
}) {
  const specialistCount = findSpecialistsForCountrySlug(countrySlug).length;

  return (
    <Callout variant="neutral">
      <span className="font-roboto-mono text-[11px]">
        Seeds 34 default tasks across Define, Prepare, Move, and Settle
        {specialistCount > 0
          ? `, linked with ${String(specialistCount)} verified ${countryName} ${specialistCount === 1 ? "specialist" : "specialists"}.`
          : "."}
      </span>
    </Callout>
  );
}

type PlanCreateFieldsProps = {
  readonly countries: readonly CountryT[];
  readonly selectedCountry: CountryT;
  readonly countryId: string;
  readonly name: string;
  readonly isBusy: boolean;
  readonly onCountryChange: (countryId: string) => void;
  readonly onNameChange: (name: string) => void;
};

function PlanCreateFields({
  countries,
  selectedCountry,
  countryId,
  name,
  isBusy,
  onCountryChange,
  onNameChange,
}: PlanCreateFieldsProps) {
  return (
    <>
      <Field.Root>
        <Field.MonoLabel>Destination Country</Field.MonoLabel>
        <div className="flex items-center gap-3">
          <Flag
            code={selectedCountry.code}
            label={selectedCountry.name}
            shape="rect"
            size="md"
          />
          <NativeSelect
            disabled={isBusy}
            value={countryId}
            onChange={(event) => {
              onCountryChange(event.target.value);
            }}
            className="flex-1"
          >
            {countries.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name} ({country.region})
              </option>
            ))}
          </NativeSelect>
        </div>
      </Field.Root>

      <Field.Root>
        <Field.MonoLabel>Plan Name</Field.MonoLabel>
        <TextInput
          required
          disabled={isBusy}
          value={name}
          onChange={(event) => {
            onNameChange(event.target.value);
          }}
          placeholder={`e.g. My ${selectedCountry.name} Years`}
        />
      </Field.Root>

      <PlanSeedCallout
        countrySlug={selectedCountry.slug}
        countryName={selectedCountry.name}
      />
    </>
  );
}

type PlanCreateFormProps = {
  readonly initialCountrySlug?: string | undefined;
  readonly isBusy: boolean;
  readonly serverErrorMessage: string | undefined;
  readonly onCancel: () => void;
  readonly onCreate: (values: {
    readonly name: string;
    readonly countryId: string;
    readonly countrySlug: string;
  }) => void;
};

export function PlanCreateForm({
  initialCountrySlug,
  isBusy,
  serverErrorMessage,
  onCancel,
  onCreate,
}: PlanCreateFormProps) {
  const countries = getAllCountriesAlphabetical();
  const initialCountry = resolveInitialCreateCountry(
    countries,
    initialCountrySlug,
  );
  const [countryId, setCountryId] = React.useState(initialCountry.id);
  const [name, setName] = React.useState(
    initialCountrySlug === undefined ? "" : `My ${initialCountry.name} Plan`,
  );
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);
  const selectedCountry = Option.getOrElse(
    findCountryById(countryId),
    () => initialCountry,
  );
  const displayedError = validationMessage ?? serverErrorMessage;

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    submitValidatedPlanName(name, setValidationMessage, (validName) => {
      onCreate({
        name: validName,
        countryId: selectedCountry.id,
        countrySlug: selectedCountry.slug,
      });
    });
  }

  return (
    <div className="max-w-xl">
      <PlanFormHeader
        title="Create Plan"
        description="Choose a destination country and name your retirement plan."
      />

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
        {displayedError !== undefined && (
          <Callout variant="error">{displayedError}</Callout>
        )}

        <PlanCreateFields
          countries={countries}
          selectedCountry={selectedCountry}
          countryId={countryId}
          name={name}
          isBusy={isBusy}
          onCountryChange={setCountryId}
          onNameChange={setName}
        />

        <PlanFormActions
          submitLabel="Create Plan"
          isBusy={isBusy}
          onCancel={onCancel}
        />
      </form>
    </div>
  );
}

type PlanEditFormProps = {
  readonly plan: Plan;
  readonly isBusy: boolean;
  readonly serverErrorMessage: string | undefined;
  readonly onCancel: () => void;
  readonly onSave: (name: string) => void;
};

export function PlanEditForm({
  plan,
  isBusy,
  serverErrorMessage,
  onCancel,
  onSave,
}: PlanEditFormProps) {
  const [name, setName] = React.useState(plan.name);
  const [validationMessage, setValidationMessage] = React.useState<
    string | undefined
  >(undefined);
  const displayedError = validationMessage ?? serverErrorMessage;

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    submitValidatedPlanName(name, setValidationMessage, onSave);
  }

  return (
    <div className="max-w-xl">
      <PlanFormHeader
        title="Edit Plan"
        description="Update the name of this plan."
      />

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
        {displayedError !== undefined && (
          <Callout variant="error">{displayedError}</Callout>
        )}

        <Field.Root>
          <Field.MonoLabel>Name</Field.MonoLabel>
          <TextInput
            required
            disabled={isBusy}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
        </Field.Root>

        <PlanFormActions
          submitLabel="Save"
          isBusy={isBusy}
          onCancel={onCancel}
        />
      </form>
    </div>
  );
}
