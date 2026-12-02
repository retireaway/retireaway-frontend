import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { BentoGrid } from "#/components/ui/bento-grid";
import { buttonVariants } from "#/components/ui/button";
import { Flag } from "#/components/ui/flag";
import { Eyebrow } from "#/components/ui/typography";
import { WORKSPACE_SAVED_PREVIEW_COUNT_MAX } from "#/config/constants";
import { paths } from "#/config/paths";
import {
  findCountryBySlug,
  findResourceById,
  findSpecialistById,
} from "#/data/catalog";
import { useCompare } from "#/lib/contexts/compare-context";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import type { MatchScore } from "#/types/match-score";
import type { Profile } from "#/types/profile";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import { formatFromUsd } from "#/utils/currency";

function buildSuggestedPairs(
  savedCountries: readonly CountryT[],
  topMatches: readonly MatchScore[],
): ReadonlyArray<readonly [CountryT, CountryT]> {
  const pairs: Array<readonly [CountryT, CountryT]> = [];

  const firstSaved = savedCountries[0];
  const secondSaved = savedCountries[1];
  if (firstSaved !== undefined && secondSaved !== undefined) {
    pairs.push([firstSaved, secondSaved]);
  }

  const firstMatch = topMatches[0]?.country;
  const secondMatch = topMatches[1]?.country;
  if (
    firstMatch !== undefined &&
    secondMatch !== undefined &&
    pairs.every(
      ([left, right]) =>
        left.id !== firstMatch.id || right.id !== secondMatch.id,
    )
  ) {
    pairs.push([firstMatch, secondMatch]);
  }

  const fallbackSlugs: ReadonlyArray<readonly [string, string]> = [
    ["portugal", "spain"],
    ["thailand", "malaysia"],
  ];

  for (const [slugLeft, slugRight] of fallbackSlugs) {
    const countryLeft = Option.getOrUndefined(findCountryBySlug(slugLeft));
    const countryRight = Option.getOrUndefined(findCountryBySlug(slugRight));
    if (countryLeft === undefined || countryRight === undefined) {
      continue;
    }

    const isUniquePair = pairs.every(
      ([left, right]) =>
        (left.id !== countryLeft.id || right.id !== countryRight.id) &&
        (left.id !== countryRight.id || right.id !== countryLeft.id),
    );
    if (isUniquePair) {
      pairs.push([countryLeft, countryRight]);
    }
  }

  return pairs.slice(0, 2);
}

function CompareSuggestedPairsList({
  pairs,
  onSelectPair,
}: {
  readonly pairs: ReadonlyArray<readonly [CountryT, CountryT]>;
  readonly onSelectPair: (first: CountryT, second: CountryT) => void;
}) {
  return (
    <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
      <p className="text-xs leading-relaxed text-brand-text-muted">
        Pit two destinations against each other across costs, healthcare, visas,
        and tax rules.
      </p>

      <ul className="flex flex-col gap-2">
        {pairs.map(([first, second]) => (
          <li key={`${first.id}-${second.id}`}>
            <button
              type="button"
              onClick={() => {
                onSelectPair(first, second);
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2 border border-brand-base/20 bg-brand-surface-light px-3 py-2 text-left transition-colors hover:border-brand-primary/60 hover:bg-brand-surface/50"
            >
              <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-brand-text">
                <Flag code={first.code} label={first.name} size="xs" />
                <span className="truncate">{first.name}</span>
                <span className="font-roboto-mono text-[10px] text-brand-text-lighter">
                  vs
                </span>
                <Flag code={second.code} label={second.name} size="xs" />
                <span className="truncate">{second.name}</span>
              </span>
              <Lucide.ArrowRight className="size-3.5 shrink-0 text-brand-primary" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompareReadyPreview({
  leftCountry,
  rightCountry,
  currency,
}: {
  readonly leftCountry: CountryT;
  readonly rightCountry: CountryT;
  readonly currency: CurrencyT;
}) {
  return (
    <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
      <div className="grid grid-cols-2 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/30 bg-brand-surface/35">
        {[
          { country: leftCountry, dotClass: "bg-brand-primary" },
          { country: rightCountry, dotClass: "bg-brand-accent" },
        ].map(({ country, dotClass }) => (
          <div key={country.id} className="p-3">
            <div className="flex items-center gap-1.5">
              <span className={`size-2 shrink-0 rounded-full ${dotClass}`} />
              <span className="truncate text-xs font-semibold text-brand-text">
                {country.name}
              </span>
            </div>
            <p className="mt-1.5 font-roboto-mono text-xs text-brand-text">
              {formatFromUsd(country.expenditure.couple, currency, "Exact")}
              <span className="text-[10px] text-brand-text-light">/mo</span>
            </p>
            <p className="mt-1 font-roboto-mono text-[10px] text-brand-text-light">
              Visa {country.ratings.visaEase.grade} · Health{" "}
              {country.ratings.healthcareQuality.grade}
            </p>
          </div>
        ))}
      </div>

      <Wouter.Link
        href={paths.compare.getHref()}
        className={`${buttonVariants({ variant: "primary", size: "sm" })} w-fit`}
      >
        <span>View editorial comparison</span>
        <Lucide.ArrowRight className="size-3.5" />
      </Wouter.Link>
    </div>
  );
}

function CompareSingleQueuedPreview({ country }: { readonly country: CountryT }) {
  return (
    <div className="mt-4 flex flex-1 flex-col justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
      <div>
        <div className="flex items-center gap-2">
          <Flag code={country.code} label={country.name} size="sm" />
          <span className="text-sm font-medium text-brand-text">
            {country.name}
          </span>
          <span className="font-roboto-mono text-[10px] text-brand-text-light">
            queued
          </span>
        </div>
        <p className="mt-2 text-xs text-brand-text-muted">
          Select a second destination to compare living costs, visas, taxes, and
          trade-offs side by side.
        </p>
      </div>
      <Wouter.Link
        href={paths.compare.getHref()}
        className="font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4"
      >
        Pick second destination →
      </Wouter.Link>
    </div>
  );
}

export function CompareBentoTile({
  topMatches,
  savedCountries,
}: {
  readonly topMatches: readonly MatchScore[];
  readonly savedCountries: readonly CountryT[];
}) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const [, navigate] = Wouter.useLocation();

  const leftCountry = compare.selectedCountries[0];
  const rightCountry = compare.selectedCountries[1];
  const suggestedPairs = React.useMemo(
    () => buildSuggestedPairs(savedCountries, topMatches),
    [savedCountries, topMatches],
  );

  return (
    <BentoGrid.Tile>
      <BentoGrid.TileHeader>
        <div>
          <Eyebrow>Compare · {compare.selectedCountries.length}/2</Eyebrow>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Head-to-Head
          </h2>
        </div>
        <Wouter.Link
          href={paths.compare.getHref()}
          className="font-roboto-mono text-[11px] text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          Open compare
        </Wouter.Link>
      </BentoGrid.TileHeader>

      {leftCountry !== undefined && rightCountry !== undefined && (
        <CompareReadyPreview
          leftCountry={leftCountry}
          rightCountry={rightCountry}
          currency={currency}
        />
      )}

      {leftCountry !== undefined && rightCountry === undefined && (
        <CompareSingleQueuedPreview country={leftCountry} />
      )}

      {leftCountry === undefined && (
        <CompareSuggestedPairsList
          pairs={suggestedPairs}
          onSelectPair={(first, second) => {
            compare.setCountryAtSlot(0, first);
            compare.setCountryAtSlot(1, second);
            navigate(paths.compare.getHref());
          }}
        />
      )}
    </BentoGrid.Tile>
  );
}

function ShortlistColumnShell({
  title,
  count,
  isEmpty,
  children,
}: {
  readonly title: string;
  readonly count: number;
  readonly isEmpty: boolean;
  readonly children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col border border-dashed border-brand-base/25 bg-brand-surface/30 p-3">
      <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
        {title} ({count})
      </span>
      {isEmpty ? (
        <p className="mt-2 text-[11px] text-brand-text-light">
          None saved yet
        </p>
      ) : (
        <ul className="mt-2 flex flex-col gap-2">{children}</ul>
      )}
    </div>
  );
}

function SavedDestinationsColumn({
  savedCountries,
}: {
  readonly savedCountries: readonly CountryT[];
}) {
  return (
    <ShortlistColumnShell
      title="Destinations"
      count={savedCountries.length}
      isEmpty={savedCountries.length === 0}
    >
      {savedCountries
        .slice(0, WORKSPACE_SAVED_PREVIEW_COUNT_MAX)
        .map((country) => (
          <li key={country.id}>
            <Wouter.Link
              href={paths.explore.destination.getHref(country.slug)}
              className="flex items-center gap-2 text-xs font-medium text-brand-text hover:text-brand-primary"
            >
              <Flag code={country.code} label={country.name} size="xs" />
              <span className="truncate">{country.name}</span>
            </Wouter.Link>
          </li>
        ))}
    </ShortlistColumnShell>
  );
}

function SavedShortlistColumns({
  savedCountries,
  savedSpecialists,
  savedResources,
}: {
  readonly savedCountries: readonly CountryT[];
  readonly savedSpecialists: readonly SpecialistT[];
  readonly savedResources: readonly ResourceT[];
}) {
  return (
    <div className="mt-4 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
      <SavedDestinationsColumn savedCountries={savedCountries} />

      <ShortlistColumnShell
        title="Specialists"
        count={savedSpecialists.length}
        isEmpty={savedSpecialists.length === 0}
      >
        {savedSpecialists
          .slice(0, WORKSPACE_SAVED_PREVIEW_COUNT_MAX)
          .map((specialist) => (
            <li key={specialist.id}>
              <Wouter.Link
                href={paths.explore.specialist.getHref(specialist.slug)}
                className="block truncate text-xs font-medium text-brand-text hover:text-brand-primary"
              >
                {specialist.name}
              </Wouter.Link>
            </li>
          ))}
      </ShortlistColumnShell>

      <ShortlistColumnShell
        title="Resources"
        count={savedResources.length}
        isEmpty={savedResources.length === 0}
      >
        {savedResources
          .slice(0, WORKSPACE_SAVED_PREVIEW_COUNT_MAX)
          .map((resource) => (
            <li key={resource.id}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1 text-xs font-medium text-brand-text hover:text-brand-primary"
              >
                <span className="truncate">{resource.title}</span>
                <Lucide.ArrowUpRight className="size-3 shrink-0 text-brand-text-light" />
              </a>
            </li>
          ))}
      </ShortlistColumnShell>
    </div>
  );
}

function resolveSavedCatalogItems(saved: Profile["saved"]): {
  readonly savedSpecialists: readonly SpecialistT[];
  readonly savedResources: readonly ResourceT[];
} {
  const specialists: SpecialistT[] = [];
  const resources: ResourceT[] = [];

  for (const [id, entry] of Object.entries(saved)) {
    if (entry.kind === "Specialist") {
      const matched = Option.getOrUndefined(findSpecialistById(id));
      if (matched !== undefined) {
        specialists.push(matched);
      }
    } else if (entry.kind === "Resource") {
      const matched = Option.getOrUndefined(findResourceById(id));
      if (matched !== undefined) {
        resources.push(matched);
      }
    }
  }

  return { savedSpecialists: specialists, savedResources: resources };
}

export function SavedBentoTile({
  saved,
  savedCountries,
}: {
  readonly saved: Profile["saved"];
  readonly savedCountries: readonly CountryT[];
}) {
  const { savedSpecialists, savedResources } = React.useMemo(
    () => resolveSavedCatalogItems(saved),
    [saved],
  );

  const totalSaved =
    savedCountries.length + savedSpecialists.length + savedResources.length;

  return (
    <BentoGrid.Tile>
      <BentoGrid.TileHeader>
        <div>
          <Eyebrow>Saved · {totalSaved}</Eyebrow>
          <h2 className="mt-1 text-base font-semibold tracking-tight text-brand-text">
            Shortlist
          </h2>
        </div>
        <Wouter.Link
          href={paths.saved.getHref()}
          className="font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          View all saved
        </Wouter.Link>
      </BentoGrid.TileHeader>

      {totalSaved === 0 ? (
        <div className="mt-5 flex flex-1 flex-col items-start justify-between gap-4 border border-dashed border-brand-base/25 bg-brand-surface/40 p-4">
          <p className="text-xs leading-relaxed text-brand-text-muted">
            Bookmark destinations, vetted specialists, and research guides while
            exploring to keep them handy here.
          </p>
          <Wouter.Link
            href={paths.explore.hub.getHref()}
            className="font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4"
          >
            Explore destinations & specialists →
          </Wouter.Link>
        </div>
      ) : (
        <SavedShortlistColumns
          savedCountries={savedCountries}
          savedSpecialists={savedSpecialists}
          savedResources={savedResources}
        />
      )}
    </BentoGrid.Tile>
  );
}
