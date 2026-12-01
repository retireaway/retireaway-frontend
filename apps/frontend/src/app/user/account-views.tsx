import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { MatchCriteriaOverview } from "./match-criteria-overview";
import { ALL_COUNTRIES, countryById } from "#/app/plans/workspace-data";
import COUNTRIES from "#/data/countries.json";
import SPECIALISTS from "#/data/specialists.json";
import RESOURCES from "#/data/resources.json";
import { useCurrency } from "#/contexts/currency";
import { formatCurrency } from "#/utils/currency";
import { scoreCountryByCriteria } from "#/utils/matcher";
import type { CountryT } from "#/types/country";
import type { Profile } from "#/types/profile";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";

type AccountViewProps = {
  readonly email: string;
  readonly profile: Profile;
  readonly onEditProfile: () => void;
  readonly onSignOut: () => Promise<void>;
  readonly onStartPlanForCountry: (countrySlug: string) => void;
};

export function AccountView({
  email,
  profile,
  onEditProfile,
  onSignOut,
  onStartPlanForCountry,
}: AccountViewProps) {
  const [currency] = useCurrency();
  const [signingOut, setSigningOut] = React.useState(false);

  const homeCountry = countryById(profile.country);
  const rankings = (COUNTRIES as readonly CountryT[])
    .map((country) => scoreCountryByCriteria(country, profile.matchmaker))
    .filter((entry) => entry.score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, 5);

  function handleSignOut() {
    setSigningOut(true);
    onSignOut().catch((error: unknown) => {
      console.error("sign out failure", error);
      setSigningOut(false);
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        {profile.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3 font-roboto-mono text-xs text-brand-text-muted">
        <span>{email}</span>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <button
          type="button"
          onClick={onEditProfile}
          className="inline-flex cursor-pointer items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-brand-text"
        >
          <Lucide.FilePenLine className="size-3.5" />
          Edit account
        </button>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="inline-flex cursor-pointer items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-brand-accent disabled:opacity-50"
        >
          {signingOut ? (
            <Lucide.LoaderCircle className="size-3.5 animate-spin" />
          ) : (
            <Lucide.LogOut className="size-3.5" />
          )}
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>

      {/* Profile metadata grid */}
      <dl className="mt-8 grid grid-cols-1 border border-dashed border-brand-base/30 sm:grid-cols-2 lg:grid-cols-3">
        <div className="border-b border-dashed border-brand-base/25 px-4 py-3 sm:border-r">
          <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Country of residence
          </dt>
          <dd className="mt-1.5 flex items-center gap-2 text-sm font-medium text-brand-text">
            {homeCountry !== undefined && (
              <img
                src={`https://flagcdn.com/${homeCountry.code}.svg`}
                alt={`Flag of ${homeCountry.name}`}
                className="h-3 w-4.5 border border-brand-base/25 object-cover"
              />
            )}
            <span>{homeCountry?.name ?? "Unknown"}</span>
          </dd>
        </div>

        <div className="border-b border-dashed border-brand-base/25 px-4 py-3 lg:border-r">
          <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Age
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-brand-text">
            {profile.age} years
          </dd>
        </div>

        <div className="border-b border-dashed border-brand-base/25 px-4 py-3 sm:border-r lg:border-r-0">
          <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Household
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-brand-text">
            {profile.married ? "Married" : "Single"}
          </dd>
        </div>

        <div className="border-b border-dashed border-brand-base/25 px-4 py-3 sm:border-b-0 lg:border-r">
          <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Monthly expenditure
          </dt>
          <dd className="mt-1.5 font-roboto-mono text-sm font-medium text-brand-text">
            {formatCurrency(profile.expenditure, currency, "Exact")}
          </dd>
        </div>

        <div className="border-b border-dashed border-brand-base/25 px-4 py-3 sm:border-r sm:border-b-0">
          <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Retirement savings
          </dt>
          <dd className="mt-1.5 font-roboto-mono text-sm font-medium text-brand-text">
            {formatCurrency(profile.savings, currency, "Compact")}
          </dd>
        </div>

        <div className="px-4 py-3">
          <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            Active plans
          </dt>
          <dd className="mt-1.5 font-roboto-mono text-sm font-medium text-brand-text">
            {Object.keys(profile.plans).length}
          </dd>
        </div>
      </dl>

      {/* Matchmaker overview */}
      {rankings.length > 0 ? (
        <>
          <MatchCriteriaOverview criteria={profile.matchmaker} className="mt-10" />

          <section className="mt-10 border-t border-dashed border-brand-base/30 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
                Top Destination Matches
              </h2>
              <Wouter.Link
                href="/matchmaker"
                className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
              >
                View all rankings
              </Wouter.Link>
            </div>

            <div className="mt-4 flex flex-col">
              {rankings.map((entry, index) => (
                <div
                  key={entry.country.id}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/20 py-3.5"
                >
                  <Wouter.Link
                    href={`/explore/destinations/${entry.country.slug}`}
                    className="flex min-w-0 flex-1 items-center gap-3 hover:text-brand-primary"
                  >
                    <span className="w-5 font-roboto-mono text-xs text-brand-text-light">
                      #{index + 1}
                    </span>
                    <img
                      src={`https://flagcdn.com/${entry.country.code}.svg`}
                      alt={`Flag of ${entry.country.name}`}
                      className="size-6 shrink-0 rounded-full border border-brand-base/25 object-cover"
                    />
                    <span className="truncate text-sm font-medium text-brand-text">
                      {entry.country.name}
                    </span>
                    <span className="font-roboto-mono text-[11px] text-brand-text-light">
                      {entry.score}% match
                    </span>
                  </Wouter.Link>

                  <button
                    type="button"
                    onClick={() => {
                      onStartPlanForCountry(entry.country.slug);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 font-roboto-mono text-[11px] text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
                  >
                    <Lucide.Plus className="size-3" />
                    Start plan
                  </button>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="mt-10 border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-8">
          <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Matchmaker Persona
          </h2>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-brand-text-muted">
            Complete the lifestyle quiz to rank retirement countries against
            your budget, climate, and residency preferences.
          </p>
          <Wouter.Link
            href="/matchmaker/quiz"
            className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.Sparkles className="size-3.5" />
            Take the quiz
          </Wouter.Link>
        </section>
      )}
    </div>
  );
}

type EditAccountViewProps = {
  readonly profile: Profile;
  readonly isBusy: boolean;
  readonly onCancel: () => void;
  readonly onSave: (values: {
    readonly name: string;
    readonly age: number;
    readonly country: string;
    readonly married: boolean;
    readonly expenditure: number;
    readonly savings: number;
  }) => Promise<void>;
};

export function EditAccountView({
  profile,
  isBusy,
  onCancel,
  onSave,
}: EditAccountViewProps) {
  const [name, setName] = React.useState(profile.name);
  const [age, setAge] = React.useState(String(profile.age));
  const [country, setCountry] = React.useState(profile.country);
  const [married, setMarried] = React.useState(profile.married);
  const [expenditure, setExpenditure] = React.useState(
    String(profile.expenditure),
  );
  const [savings, setSavings] = React.useState(String(profile.savings));
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      setErrorMessage("Full name is required.");
      return;
    }

    const parsedAge = Number(age);
    const parsedExpenditure = Number(expenditure);
    const parsedSavings = Number(savings);

    if (
      !Number.isFinite(parsedAge) ||
      parsedAge < 18 ||
      !Number.isFinite(parsedExpenditure) ||
      parsedExpenditure < 0 ||
      !Number.isFinite(parsedSavings) ||
      parsedSavings < 0
    ) {
      setErrorMessage("Enter valid numeric values for age and finances.");
      return;
    }

    setErrorMessage(undefined);
    onSave({
      name: trimmedName,
      age: parsedAge,
      country,
      married,
      expenditure: parsedExpenditure,
      savings: parsedSavings,
    }).catch((error: unknown) => {
      console.error("failed to update profile", error);
      setErrorMessage("Could not save account changes. Please try again.");
    });
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Edit Account
      </h1>
      <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
        Update your personal and financial profile details.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col">
        <label
          htmlFor="accountNameInput"
          className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Full Name
        </label>
        <input
          id="accountNameInput"
          type="text"
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
          className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
        />

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col">
            <label
              htmlFor="accountAgeInput"
              className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
            >
              Age
            </label>
            <input
              id="accountAgeInput"
              type="number"
              min={18}
              max={120}
              required
              value={age}
              onChange={(event) => {
                setAge(event.target.value);
              }}
              className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
            />
          </div>

          <fieldset className="border-0 p-0">
            <legend className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
              Marital Status
            </legend>
            <div className="mt-3.5 flex items-center gap-6">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-brand-text">
                <input
                  type="radio"
                  name="married"
                  checked={!married}
                  onChange={() => {
                    setMarried(false);
                  }}
                  className="size-4 accent-brand-accent"
                />
                <span>Single</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-brand-text">
                <input
                  type="radio"
                  name="married"
                  checked={married}
                  onChange={() => {
                    setMarried(true);
                  }}
                  className="size-4 accent-brand-accent"
                />
                <span>Married</span>
              </label>
            </div>
          </fieldset>
        </div>

        <label
          htmlFor="accountCountrySelect"
          className="mt-6 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
        >
          Country of Residence
        </label>
        <select
          id="accountCountrySelect"
          value={country}
          onChange={(event) => {
            setCountry(event.target.value);
          }}
          className="mt-2.5 w-full cursor-pointer rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
        >
          {ALL_COUNTRIES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col">
            <label
              htmlFor="accountExpenditureInput"
              className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
            >
              Monthly Expenditure (USD)
            </label>
            <input
              id="accountExpenditureInput"
              type="number"
              min={0}
              required
              value={expenditure}
              onChange={(event) => {
                setExpenditure(event.target.value);
              }}
              className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="accountSavingsInput"
              className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase"
            >
              Total Savings (USD)
            </label>
            <input
              id="accountSavingsInput"
              type="number"
              min={0}
              required
              value={savings}
              onChange={(event) => {
                setSavings(event.target.value);
              }}
              className="mt-2.5 w-full rounded-md border border-dashed border-brand-base/35 bg-brand-surface-light px-3.5 py-2.5 font-roboto-mono text-sm text-brand-text outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
            />
          </div>
        </div>

        {errorMessage !== undefined && (
          <p
            role="alert"
            className="mt-5 font-roboto-mono text-xs text-brand-accent"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-10 flex items-center justify-end gap-3 border-t border-dashed border-brand-base/30 pt-6">
          <button
            type="button"
            onClick={onCancel}
            disabled={isBusy}
            className="h-9 cursor-pointer rounded-full border border-brand-base/20 bg-brand-surface-light px-5 text-xs font-medium text-brand-text-muted transition-colors hover:border-brand-base/40 hover:text-brand-text disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isBusy}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isBusy && <Lucide.LoaderCircle className="size-3.5 animate-spin" />}
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

type SavedViewProps = {
  readonly profile: Profile;
  readonly onRemoveSaved: (itemId: string) => Promise<void>;
  readonly onStartPlanForCountry: (countrySlug: string) => void;
};

export function SavedView({
  profile,
  onRemoveSaved,
  onStartPlanForCountry,
}: SavedViewProps) {
  const grouped = Object.groupBy(
    Object.entries(profile.saved),
    ([, metadata]) => metadata.kind,
  );

  const savedCountries = (grouped.Country ?? [])
    .map(([id]) =>
      (COUNTRIES as readonly CountryT[]).find((item) => item.id === id),
    )
    .filter((item): item is CountryT => item !== undefined);

  const savedSpecialists = (grouped.Specialist ?? [])
    .map(([id]) =>
      (SPECIALISTS as readonly SpecialistT[]).find((item) => item.id === id),
    )
    .filter((item): item is SpecialistT => item !== undefined);

  const savedResources = (grouped.Resource ?? [])
    .map(([id]) =>
      (RESOURCES as readonly ResourceT[]).find((item) => item.id === id),
    )
    .filter((item): item is ResourceT => item !== undefined);

  const totalCount =
    savedCountries.length + savedSpecialists.length + savedResources.length;

  function handleRemove(id: string) {
    onRemoveSaved(id).catch((error: unknown) => {
      console.error("failed to remove saved item", error);
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        Saved
      </h1>
      <p className="mt-3 font-roboto-mono text-xs text-brand-text-muted">
        {totalCount === 0
          ? "Bookmarks from Explore and Specialists appear here."
          : `${String(totalCount)} saved ${totalCount === 1 ? "item" : "items"}`}
      </p>

      {totalCount === 0 ? (
        <div className="mt-8 border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-12 text-center">
          <p className="text-sm font-medium text-brand-text">
            No saved items yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
            Save destinations, specialists, or guides while exploring to access
            them quickly from your workspace.
          </p>
          <Wouter.Link
            href="/explore"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.Telescope className="size-3.5" />
            Explore destinations
          </Wouter.Link>
        </div>
      ) : (
        <div className="mt-10 flex flex-col gap-10">
          {savedCountries.length > 0 && (
            <section>
              <h2 className="mb-3 font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
                Countries ({savedCountries.length})
              </h2>
              <div className="flex flex-col">
                {savedCountries.map((country) => (
                  <div
                    key={country.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/20 py-4"
                  >
                    <Wouter.Link
                      href={`/explore/destinations/${country.slug}`}
                      className="flex min-w-0 flex-1 items-center gap-3.5 hover:text-brand-primary"
                    >
                      <img
                        src={`https://flagcdn.com/${country.code}.svg`}
                        alt={`Flag of ${country.name}`}
                        className="size-7 shrink-0 rounded-full border border-brand-base/25 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-brand-text">
                          {country.name}
                        </div>
                        <div className="font-roboto-mono text-[11px] text-brand-text-light">
                          {country.subregion}
                        </div>
                      </div>
                    </Wouter.Link>

                    <div className="flex items-center gap-3 font-roboto-mono text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          onStartPlanForCountry(country.slug);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
                      >
                        <Lucide.Plus className="size-3" />
                        Start plan
                      </button>
                      <span
                        aria-hidden="true"
                        className="text-brand-text-lighter"
                      >
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          handleRemove(country.id);
                        }}
                        className="cursor-pointer text-brand-text-muted underline underline-offset-4 hover:text-brand-accent"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedSpecialists.length > 0 && (
            <section>
              <h2 className="mb-3 font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
                Specialists ({savedSpecialists.length})
              </h2>
              <div className="flex flex-col">
                {savedSpecialists.map((specialist) => (
                  <div
                    key={specialist.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/20 py-4"
                  >
                    <Wouter.Link
                      href={`/explore/specialists/${specialist.slug}`}
                      className="min-w-0 flex-1 hover:text-brand-primary"
                    >
                      <div className="truncate text-sm font-medium text-brand-text">
                        {specialist.name}
                      </div>
                      <div className="mt-0.5 font-roboto-mono text-[11px] text-brand-text-light">
                        {specialist.location}
                      </div>
                    </Wouter.Link>

                    <button
                      type="button"
                      onClick={() => {
                        handleRemove(specialist.id);
                      }}
                      className="cursor-pointer font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-accent"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedResources.length > 0 && (
            <section>
              <h2 className="mb-3 font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
                Resources ({savedResources.length})
              </h2>
              <div className="flex flex-col">
                {savedResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/20 py-4"
                  >
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="min-w-0 flex-1 hover:text-brand-primary"
                    >
                      <div className="truncate text-sm font-medium text-brand-text">
                        {resource.title}
                      </div>
                      <div className="mt-0.5 font-roboto-mono text-[11px] text-brand-text-light">
                        {resource.author} · {resource.platform}
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        handleRemove(resource.id);
                      }}
                      className="cursor-pointer font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-accent"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
