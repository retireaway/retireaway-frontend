import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { Button, buttonVariants } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { EmptyState } from "#/components/ui/empty-state";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Spinner } from "#/components/ui/spinner";
import { PageTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { findCountryById, getAllCountries } from "#/data/catalog";
import { PersonaOverviewSection } from "#/components/layouts/persona-overview";
import { AccountEditForm } from "#/features/user/components/account-edit-form";
import { signOutEffect } from "#/lib/api/auth-service";
import { updateProfileEffect } from "#/lib/api/profile-service";
import { useCurrency } from "#/lib/contexts/currency-context";
import { runAppEffect } from "#/lib/runtime";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import type { Profile, ProfileFormFields } from "#/types/profile";
import { formatFromUsd } from "#/utils/currency";
import { rankCountriesByCriteria } from "#/utils/matcher";

function TopMatchesSection({
  rankings,
  onStartPlan,
}: {
  readonly rankings: readonly MatchScore[];
  readonly onStartPlan: (countrySlug: string) => void;
}) {
  return (
    <section className="mt-10 border-t border-dashed border-brand-base/30 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
          Top Destination Matches
        </h2>
        <Wouter.Link
          href={paths.matchmaker.rankings.getHref()}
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
              href={paths.explore.destination.getHref(entry.country.slug)}
              className="flex min-w-0 flex-1 items-center gap-3 hover:text-brand-primary"
            >
              <span className="w-5 font-roboto-mono text-xs text-brand-text-light">
                #{index + 1}
              </span>
              <Flag
                code={entry.country.code}
                label={entry.country.name}
                size="md"
              />
              <span className="truncate text-sm font-medium text-brand-text">
                {entry.country.name}
              </span>
              <span className="font-roboto-mono text-[11px] text-brand-text-light">
                {entry.score}% match
              </span>
            </Wouter.Link>

            <Button
              variant="inlinePrimary"
              onClick={() => {
                onStartPlan(entry.country.slug);
              }}
              className="text-[11px]"
            >
              <Lucide.Plus className="size-3" />
              Start plan
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProfileMetricsGrid({
  profile,
  homeCountry,
  currency,
}: {
  readonly profile: Profile;
  readonly homeCountry: CountryT | undefined;
  readonly currency: CurrencyT;
}) {
  return (
    <MetricGrid.Root className="mt-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <MetricGrid.Cell className="border-r border-b px-4 py-3">
        <MetricGrid.Label>Country of residence</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 flex items-center gap-2 font-sans text-sm">
          {homeCountry !== undefined && (
            <Flag
              code={homeCountry.code}
              label={homeCountry.name}
              shape="rect"
              size="sm"
            />
          )}
          <span>{homeCountry?.name ?? "Unknown"}</span>
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-r border-b px-4 py-3">
        <MetricGrid.Label>Age</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 font-sans text-sm">
          {profile.age} years
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-b px-4 py-3">
        <MetricGrid.Label>Household</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 font-sans text-sm">
          {profile.married ? "Married" : "Single"}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-r px-4 py-3">
        <MetricGrid.Label>Monthly expenditure</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 text-sm">
          {formatFromUsd(profile.expenditure, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="border-r px-4 py-3">
        <MetricGrid.Label>Retirement savings</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 text-sm">
          {formatFromUsd(profile.savings, currency, "Compact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="px-4 py-3">
        <MetricGrid.Label>Active plans</MetricGrid.Label>
        <MetricGrid.Value className="mt-1.5 text-sm">
          {Object.keys(profile.plans).length}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

function AccountSummaryHeader({
  name,
  email,
  isSigningOut,
  errorMessage,
  onEdit,
  onSignOut,
}: {
  readonly name: string;
  readonly email: string;
  readonly isSigningOut: boolean;
  readonly errorMessage: string | undefined;
  readonly onEdit: () => void;
  readonly onSignOut: () => void;
}) {
  return (
    <>
      <PageTitle>{name}</PageTitle>

      <div className="mt-3 flex flex-wrap items-center gap-3 font-roboto-mono text-xs text-brand-text-muted">
        <span>{email}</span>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Button variant="inlineMuted" onClick={onEdit}>
          <Lucide.FilePenLine className="size-3.5" />
          Edit account
        </Button>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Button
          variant="inlineDanger"
          disabled={isSigningOut}
          onClick={onSignOut}
        >
          {isSigningOut ? (
            <Spinner className="size-3.5" />
          ) : (
            <Lucide.LogOut className="size-3.5" />
          )}
          {isSigningOut ? "Signing out..." : "Sign out"}
        </Button>
      </div>

      {errorMessage !== undefined && (
        <Callout variant="error" className="mt-4">
          {errorMessage}
        </Callout>
      )}
    </>
  );
}

function AccountPersonaMatchesSection({
  criteria,
  rankings,
  onStartPlan,
}: {
  readonly criteria: MatchCriteria;
  readonly rankings: readonly MatchScore[];
  readonly onStartPlan: (countrySlug: string) => void;
}) {
  if (rankings.length > 0) {
    return (
      <>
        <PersonaOverviewSection criteria={criteria} className="mt-10" />
        <TopMatchesSection rankings={rankings} onStartPlan={onStartPlan} />
      </>
    );
  }

  return (
    <EmptyState.Root className="mt-10 text-left">
      <EmptyState.Title className="font-roboto-mono text-xs tracking-wider uppercase">
        Matchmaker Persona
      </EmptyState.Title>
      <EmptyState.Description className="mx-0 max-w-lg">
        Complete the lifestyle quiz to rank retirement countries against your
        budget, climate, and residency preferences.
      </EmptyState.Description>
      <EmptyState.Actions className="justify-start">
        <Wouter.Link
          href={paths.matchmaker.quiz.getHref()}
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          <Lucide.Sparkles className="size-3.5" />
          Take the quiz
        </Wouter.Link>
      </EmptyState.Actions>
    </EmptyState.Root>
  );
}

function AccountSummaryPanel({
  email,
  profile,
  isSigningOut,
  errorMessage,
  onEdit,
  onSignOut,
  onStartPlan,
}: {
  readonly email: string;
  readonly profile: Profile;
  readonly isSigningOut: boolean;
  readonly errorMessage: string | undefined;
  readonly onEdit: () => void;
  readonly onSignOut: () => void;
  readonly onStartPlan: (countrySlug: string) => void;
}) {
  const [currency] = useCurrency();
  const homeCountry = Option.getOrUndefined(findCountryById(profile.country));
  const rankings = rankCountriesByCriteria(
    getAllCountries(),
    profile.matchmaker,
  )
    .filter((entry) => entry.score > 0)
    .slice(0, 5);

  return (
    <div>
      <AccountSummaryHeader
        name={profile.name}
        email={email}
        isSigningOut={isSigningOut}
        errorMessage={errorMessage}
        onEdit={onEdit}
        onSignOut={onSignOut}
      />

      <ProfileMetricsGrid
        profile={profile}
        homeCountry={homeCountry}
        currency={currency}
      />

      <AccountPersonaMatchesSection
        criteria={profile.matchmaker}
        rankings={rankings}
        onStartPlan={onStartPlan}
      />
    </div>
  );
}

function buildUserCrumbs(
  profileName: string,
  isEditing: boolean,
  onExitEditing: () => void,
): readonly FrameCrumb[] {
  if (isEditing) {
    return [{ label: profileName, onClick: onExitEditing }, { label: "Edit" }];
  }

  return [{ label: profileName }];
}

function useProfileActions(uid: string) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [isBusy, setIsBusy] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  function saveProfile(fields: ProfileFormFields): void {
    setIsBusy(true);
    setErrorMessage(undefined);
    void runAppEffect(updateProfileEffect(uid, fields)).then((result) => {
      setIsBusy(false);
      Result.match(result, {
        onFailure(error) {
          setErrorMessage(error.message);
        },
        onSuccess() {
          setIsEditing(false);
        },
      });
    });
  }

  function signOut(): void {
    setIsBusy(true);
    setErrorMessage(undefined);
    void runAppEffect(signOutEffect()).then((result) => {
      setIsBusy(false);
      if (Result.isFailure(result)) {
        setErrorMessage(result.failure.message);
      }
    });
  }

  return {
    isEditing,
    isBusy,
    errorMessage,
    exitEditing() {
      setIsEditing(false);
    },
    startEditing() {
      setErrorMessage(undefined);
      setIsEditing(true);
    },
    cancelEditing() {
      setErrorMessage(undefined);
      setIsEditing(false);
    },
    saveProfile,
    signOut,
  };
}

export function UserProfileView({
  uid,
  email,
  profile,
}: {
  readonly uid: string;
  readonly email: string;
  readonly profile: Profile;
}) {
  const [, navigate] = Wouter.useLocation();
  const actions = useProfileActions(uid);
  const crumbs = buildUserCrumbs(
    profile.name,
    actions.isEditing,
    actions.exitEditing,
  );

  return (
    <AppFrame activeSection="User" crumbs={crumbs}>
      {actions.isEditing ? (
        <AccountEditForm
          profile={profile}
          isBusy={actions.isBusy}
          serverErrorMessage={actions.errorMessage}
          onCancel={actions.cancelEditing}
          onSave={actions.saveProfile}
        />
      ) : (
        <AccountSummaryPanel
          email={email}
          profile={profile}
          isSigningOut={actions.isBusy}
          errorMessage={actions.errorMessage}
          onEdit={actions.startEditing}
          onSignOut={actions.signOut}
          onStartPlan={(countrySlug) => {
            navigate(paths.plans.getHref({ createSlug: countrySlug }));
          }}
        />
      )}
    </AppFrame>
  );
}
