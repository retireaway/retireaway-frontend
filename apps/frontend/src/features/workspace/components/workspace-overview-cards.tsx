import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Button, buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { Eyebrow } from "#/components/ui/typography";
import { WORKSPACE_SAVED_PREVIEW_COUNT_MAX } from "#/config/constants";
import { paths } from "#/config/paths";
import {
  findCountryById,
  findResourceById,
  findSpecialistById,
} from "#/data/catalog";
import {
  PlansBentoTile,
  TasksBentoTile,
} from "#/features/workspace/components/plans-and-tasks-tiles";
import { useCompare } from "#/lib/contexts/compare-context";
import type { CountryT } from "#/types/country";
import type { Profile } from "#/types/profile";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import type { Plan } from "#/types/workspace";

const SAVED_SPECIALISTS_PREVIEW_MAX = 3;
const SAVED_RESOURCES_PREVIEW_MAX = 2;

type ResolvedSavedItems = {
  readonly countries: readonly CountryT[];
  readonly specialists: readonly SpecialistT[];
  readonly resources: readonly ResourceT[];
  readonly totalCount: number;
};

function resolveRecentSavedItems(saved: Profile["saved"]): ResolvedSavedItems {
  const sortedEntries = Object.entries(saved).toSorted((first, second) =>
    second[1].createdAt.localeCompare(first[1].createdAt),
  );
  const countries: CountryT[] = [];
  const specialists: SpecialistT[] = [];
  const resources: ResourceT[] = [];

  for (const [id, entry] of sortedEntries) {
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

  return {
    countries: countries.slice(0, WORKSPACE_SAVED_PREVIEW_COUNT_MAX),
    specialists: specialists.slice(0, SAVED_SPECIALISTS_PREVIEW_MAX),
    resources: resources.slice(0, SAVED_RESOURCES_PREVIEW_MAX),
    totalCount: countries.length + specialists.length + resources.length,
  };
}

function SavedDestinationRow({
  country,
  isComparing,
  onToggleCompare,
}: {
  readonly country: CountryT;
  readonly isComparing: boolean;
  readonly onToggleCompare: () => void;
}) {
  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <Wouter.Link
        href={paths.explore.destination.getHref(country.slug)}
        className="flex min-w-0 items-center gap-2 text-xs font-medium text-brand-text transition-colors hover:text-brand-primary"
      >
        <Flag code={country.code} label={country.name} size="xs" />
        <span className="truncate">{country.name}</span>
      </Wouter.Link>

      <div className="flex shrink-0 items-center gap-2.5 font-roboto-mono text-[11px]">
        <Button
          variant={isComparing ? "inlinePrimary" : "inlineMuted"}
          size="inline"
          onClick={onToggleCompare}
          className="text-[11px]"
        >
          {isComparing ? "Comparing" : "Compare"}
        </Button>
        <span aria-hidden="true" className="text-brand-text-lighter">
          ·
        </span>
        <Wouter.Link
          href={paths.plans.getHref({ createSlug: country.slug })}
          className={buttonVariants({
            variant: "inlinePrimary",
            size: "inline",
            className: "gap-1 text-[11px]",
          })}
        >
          <Lucide.Plus className="size-3" />
          Plan
        </Wouter.Link>
      </div>
    </li>
  );
}

function SavedSectionLabel({ label }: { readonly label: string }) {
  return (
    <h3 className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
      {label}
    </h3>
  );
}

function SavedDestinationsGroup({
  countries,
}: {
  readonly countries: readonly CountryT[];
}) {
  const compare = useCompare();

  if (countries.length === 0) {
    return undefined;
  }

  return (
    <div>
      <SavedSectionLabel label="Destinations" />
      <ul className="mt-1.5 divide-y divide-brand-base/15 border-t border-brand-base/15">
        {countries.map((country) => (
          <SavedDestinationRow
            key={country.id}
            country={country}
            isComparing={compare.isCountrySelected(country.id)}
            onToggleCompare={() => {
              compare.toggleCountry(country);
            }}
          />
        ))}
      </ul>
    </div>
  );
}

function SavedSpecialistsGroup({
  specialists,
}: {
  readonly specialists: readonly SpecialistT[];
}) {
  if (specialists.length === 0) {
    return undefined;
  }

  return (
    <div>
      <SavedSectionLabel label="Specialists" />
      <ul className="mt-1.5 divide-y divide-brand-base/15 border-t border-brand-base/15">
        {specialists.map((specialist) => (
          <li key={specialist.id} className="py-2">
            <Wouter.Link
              href={paths.explore.specialist.getHref(specialist.slug)}
              className="flex items-center justify-between gap-2 text-xs font-medium text-brand-text transition-colors hover:text-brand-primary"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Lucide.BadgeCheck className="size-3.5 shrink-0 text-brand-text-light" />
                <span className="truncate">{specialist.name}</span>
              </span>
              <span className="shrink-0 font-roboto-mono text-[10px] font-normal text-brand-text-light">
                {specialist.country}
              </span>
            </Wouter.Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SavedResourcesGroup({
  resources,
}: {
  readonly resources: readonly ResourceT[];
}) {
  if (resources.length === 0) {
    return undefined;
  }

  return (
    <div>
      <SavedSectionLabel label="Resources" />
      <ul className="mt-1.5 divide-y divide-brand-base/15 border-t border-brand-base/15">
        {resources.map((resource) => (
          <li key={resource.id} className="py-2">
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 text-xs font-medium text-brand-text transition-colors hover:text-brand-primary"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Lucide.FileText className="size-3.5 shrink-0 text-brand-text-light" />
                <span className="truncate">{resource.title}</span>
              </span>
              <Lucide.ArrowUpRight className="size-3 shrink-0 text-brand-text-light" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SavedShortlistCard({ saved }: { readonly saved: Profile["saved"] }) {
  const { countries, specialists, resources, totalCount } = React.useMemo(
    () => resolveRecentSavedItems(saved),
    [saved],
  );

  return (
    <div className="flex h-full flex-col border border-dashed border-brand-base/30 bg-brand-surface-light p-4">
      <div className="flex items-center justify-between gap-3">
        <Eyebrow>Saved · {totalCount}</Eyebrow>
        <Wouter.Link
          href={paths.saved.getHref()}
          className="font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          All saved
        </Wouter.Link>
      </div>

      {totalCount === 0 ? (
        <div className="mt-4 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            No saved items yet. Bookmark destinations, specialists, and guides
            while exploring to keep them handy here.
          </p>
          <Wouter.Link
            href={paths.explore.hub.getHref()}
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            <Lucide.Telescope className="size-3.5" />
            Explore
          </Wouter.Link>
        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col gap-4">
          <SavedDestinationsGroup countries={countries} />
          <SavedSpecialistsGroup specialists={specialists} />
          <SavedResourcesGroup resources={resources} />
        </div>
      )}
    </div>
  );
}

export function WorkspaceOverviewCards({
  plans,
  saved,
}: {
  readonly plans: readonly Plan[];
  readonly saved: Profile["saved"];
}) {
  return (
    <section
      aria-label="Workspace overview"
      className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-3"
    >
      <div className="border border-dashed border-brand-base/30 bg-brand-surface-light">
        <PlansBentoTile plans={plans} />
      </div>
      <div className="border border-dashed border-brand-base/30 bg-brand-surface-light">
        <TasksBentoTile plans={plans} />
      </div>
      <SavedShortlistCard saved={saved} />
    </section>
  );
}
