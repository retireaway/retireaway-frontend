import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { Button, buttonVariants } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";
import { EmptyState } from "#/components/ui/empty-state";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { paths } from "#/config/paths";
import {
  findCountryById,
  findResourceById,
  findSpecialistById,
} from "#/data/catalog";
import { removeSavedEffect } from "#/lib/api/profile-service";
import { runAppEffect } from "#/lib/runtime";
import type { CountryT } from "#/types/country";
import type { Profile } from "#/types/profile";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";

function partitionSavedItems(saved: Profile["saved"]): {
  readonly countries: readonly CountryT[];
  readonly specialists: readonly SpecialistT[];
  readonly resources: readonly ResourceT[];
} {
  const countries: CountryT[] = [];
  const specialists: SpecialistT[] = [];
  const resources: ResourceT[] = [];

  for (const [id, entry] of Object.entries(saved)) {
    if (entry.kind === "Country") {
      const matched = Option.getOrUndefined(findCountryById(id));
      if (matched !== undefined) {
        countries.push(matched);
      }
    } else if (entry.kind === "Specialist") {
      const matched = Option.getOrUndefined(findSpecialistById(id));
      if (matched !== undefined) {
        specialists.push(matched);
      }
    } else {
      const matched = Option.getOrUndefined(findResourceById(id));
      if (matched !== undefined) {
        resources.push(matched);
      }
    }
  }

  return { countries, specialists, resources };
}

function SavedCountryRow({
  country,
  onStartPlan,
  onRemove,
}: {
  readonly country: CountryT;
  readonly onStartPlan: (countrySlug: string) => void;
  readonly onRemove: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/20 py-4">
      <Wouter.Link
        href={paths.explore.destination.getHref(country.slug)}
        className="flex min-w-0 flex-1 items-center gap-3.5 hover:text-brand-primary"
      >
        <Flag code={country.code} label={country.name} size="lg" />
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
        <Button
          variant="inlinePrimary"
          onClick={() => {
            onStartPlan(country.slug);
          }}
        >
          <Lucide.Plus className="size-3" />
          Start plan
        </Button>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Button
          variant="inlineDanger"
          onClick={() => {
            onRemove(country.id);
          }}
        >
          Remove
        </Button>
      </div>
    </div>
  );
}

function SavedCountriesSection({
  countries,
  onStartPlan,
  onRemove,
}: {
  readonly countries: readonly CountryT[];
  readonly onStartPlan: (countrySlug: string) => void;
  readonly onRemove: (id: string) => void;
}) {
  if (countries.length === 0) {
    return undefined;
  }

  return (
    <section>
      <h2 className="mb-3 font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
        Countries ({countries.length})
      </h2>
      <div className="flex flex-col">
        {countries.map((country) => (
          <SavedCountryRow
            key={country.id}
            country={country}
            onStartPlan={onStartPlan}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}

function SavedSpecialistsSection({
  specialists,
  onRemove,
}: {
  readonly specialists: readonly SpecialistT[];
  readonly onRemove: (id: string) => void;
}) {
  if (specialists.length === 0) {
    return undefined;
  }

  return (
    <section>
      <h2 className="mb-3 font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
        Specialists ({specialists.length})
      </h2>
      <div className="flex flex-col">
        {specialists.map((specialist) => (
          <div
            key={specialist.id}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-base/20 py-4"
          >
            <Wouter.Link
              href={paths.explore.specialist.getHref(specialist.slug)}
              className="min-w-0 flex-1 hover:text-brand-primary"
            >
              <div className="truncate text-sm font-medium text-brand-text">
                {specialist.name}
              </div>
              <div className="mt-0.5 font-roboto-mono text-[11px] text-brand-text-light">
                {specialist.location}
              </div>
            </Wouter.Link>
            <Button
              variant="inlineDanger"
              onClick={() => {
                onRemove(specialist.id);
              }}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SavedResourcesSection({
  resources,
  onRemove,
}: {
  readonly resources: readonly ResourceT[];
  readonly onRemove: (id: string) => void;
}) {
  if (resources.length === 0) {
    return undefined;
  }

  return (
    <section>
      <h2 className="mb-3 font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
        Resources ({resources.length})
      </h2>
      <div className="flex flex-col">
        {resources.map((resource) => (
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
            <Button
              variant="inlineDanger"
              onClick={() => {
                onRemove(resource.id);
              }}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SavedEmptyState() {
  return (
    <EmptyState.Root className="mt-8">
      <EmptyState.Title>No saved items yet</EmptyState.Title>
      <EmptyState.Description>
        Save destinations, specialists, or guides while exploring to access them
        quickly from your workspace.
      </EmptyState.Description>
      <EmptyState.Actions>
        <Wouter.Link
          href={paths.explore.hub.getHref()}
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          <Lucide.Telescope className="size-3.5" />
          Explore destinations
        </Wouter.Link>
      </EmptyState.Actions>
    </EmptyState.Root>
  );
}

function formatSavedDescription(totalCount: number): string {
  if (totalCount === 0) {
    return "Bookmarks from Explore and Specialists appear here.";
  }

  const noun = totalCount === 1 ? "item" : "items";
  return `${String(totalCount)} saved ${noun}`;
}

export function SavedView({
  uid,
  profile,
}: {
  readonly uid: string;
  readonly profile: Profile;
}) {
  const [, navigate] = Wouter.useLocation();
  const [errorMessage, setErrorMessage] = React.useState<string | undefined>(
    undefined,
  );

  const { countries, specialists, resources } = partitionSavedItems(
    profile.saved,
  );
  const totalCount = countries.length + specialists.length + resources.length;

  function handleRemoveSaved(itemId: string): void {
    setErrorMessage(undefined);
    void runAppEffect(removeSavedEffect(uid, itemId)).then((result) => {
      if (Result.isFailure(result)) {
        setErrorMessage(result.failure.message);
      }
    });
  }

  return (
    <AppFrame activeSection="Saved" crumbs={[{ label: "Saved" }]}>
      <PageHeader.Root className="border-b-0 pb-0">
        <PageHeader.Heading>
          <PageHeader.Title>Saved</PageHeader.Title>
          <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
            {formatSavedDescription(totalCount)}
          </PageHeader.Description>
        </PageHeader.Heading>
      </PageHeader.Root>

      {errorMessage !== undefined && (
        <Callout variant="error" className="mt-5">
          {errorMessage}
        </Callout>
      )}

      {totalCount === 0 ? (
        <SavedEmptyState />
      ) : (
        <div className="mt-10 flex flex-col gap-10">
          <SavedCountriesSection
            countries={countries}
            onStartPlan={(countrySlug) => {
              navigate(paths.plans.getHref({ createSlug: countrySlug }));
            }}
            onRemove={handleRemoveSaved}
          />
          <SavedSpecialistsSection
            specialists={specialists}
            onRemove={handleRemoveSaved}
          />
          <SavedResourcesSection
            resources={resources}
            onRemove={handleRemoveSaved}
          />
        </div>
      )}
    </AppFrame>
  );
}
