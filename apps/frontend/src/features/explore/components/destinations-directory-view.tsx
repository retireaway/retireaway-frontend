import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { Button } from "#/components/ui/button";
import { PageHeader } from "#/components/ui/page-header";
import { paths } from "#/config/paths";
import { getAllCountries } from "#/data/catalog";
import { DestinationList } from "#/features/explore/components/destination-card";
import {
  DestinationFilterModal,
  DestinationFiltersPanel,
  DestinationSearchBar,
  FilterChipsBar,
} from "#/features/explore/components/destination-filters";
import {
  type CountryFilterValues,
  countActiveCountryFilters,
  useCountryFilters,
} from "#/features/explore/hooks/use-country-filters";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { Session } from "#/types/profile";
import { countryPredicates, searchCountries } from "#/utils/country";
import {
  hasAnyMatchCriteria,
  scoreCountryByCriteria,
} from "#/utils/matcher";

type SortMode = "recommended" | "cost-asc" | "name-asc";

function parseSortMode(raw: string): SortMode {
  if (raw === "cost-asc" || raw === "name-asc") {
    return raw;
  }

  return "recommended";
}

function doesCountryPassFilters(
  country: CountryT,
  filters: CountryFilterValues,
): boolean {
  return (
    countryPredicates.budget(country, filters.budget) &&
    countryPredicates.affordability(country, filters.affordability) &&
    countryPredicates.climate(country, filters.climate) &&
    countryPredicates.english(country, filters.english) &&
    countryPredicates.healthcare(country, filters.healthcare) &&
    countryPredicates.infrastructure(country, filters.infrastructure) &&
    countryPredicates.region(country, filters.region) &&
    countryPredicates.safety(country, filters.safety) &&
    countryPredicates.tags(country, filters.tags) &&
    countryPredicates.tax(country, filters.tax) &&
    countryPredicates.visa(country, filters.visa)
  );
}

function extractSavedCountryIds(session: Session): ReadonlySet<string> {
  const ids = new Set<string>();
  if (session.tag === "Authenticated" && session.profile !== undefined) {
    for (const [id, entry] of Object.entries(session.profile.saved)) {
      if (entry.kind === "Country") {
        ids.add(id);
      }
    }
  }

  return ids;
}

function computeCountryMatchScores(
  countries: readonly CountryT[],
  criteria: MatchCriteria,
  hasCriteria: boolean,
): ReadonlyMap<string, number> {
  const scores = new Map<string, number>();
  if (hasCriteria) {
    for (const country of countries) {
      scores.set(country.id, scoreCountryByCriteria(country, criteria).score);
    }
  }

  return scores;
}

function filterAndSortCountries({
  countries,
  filters,
  searchQuery,
  sortMode,
  savedCountryIds,
  matchScores,
}: {
  readonly countries: readonly CountryT[];
  readonly filters: CountryFilterValues;
  readonly searchQuery: string;
  readonly sortMode: SortMode;
  readonly savedCountryIds: ReadonlySet<string>;
  readonly matchScores: ReadonlyMap<string, number>;
}): readonly CountryT[] {
  const filtered = countries.filter((item) =>
    doesCountryPassFilters(item, filters),
  );
  const searched = searchCountries(filtered, searchQuery);

  return [...searched].toSorted((first, second) => {
    if (sortMode === "cost-asc") {
      return first.expenditure.single - second.expenditure.single;
    }

    if (sortMode === "name-asc") {
      return first.name.localeCompare(second.name);
    }

    const savedFirst = savedCountryIds.has(first.id) ? 1 : 0;
    const savedSecond = savedCountryIds.has(second.id) ? 1 : 0;
    if (savedFirst !== savedSecond) {
      return savedSecond - savedFirst;
    }

    const scoreDelta =
      (matchScores.get(second.id) ?? 0) - (matchScores.get(first.id) ?? 0);
    return scoreDelta === 0
      ? first.name.localeCompare(second.name)
      : scoreDelta;
  });
}

function useDestinationsDirectoryResults({
  countries,
  filters,
  searchQuery,
  sortMode,
}: {
  readonly countries: readonly CountryT[];
  readonly filters: CountryFilterValues;
  readonly searchQuery: string;
  readonly sortMode: SortMode;
}) {
  const session = useSession();
  const [criteria] = useMatcher();
  const hasCriteria = hasAnyMatchCriteria(criteria);

  const savedCountryIds = React.useMemo(
    () => extractSavedCountryIds(session),
    [session],
  );

  const matchScores = React.useMemo(
    () => computeCountryMatchScores(countries, criteria, hasCriteria),
    [countries, criteria, hasCriteria],
  );

  const searchResults = React.useMemo(
    () =>
      filterAndSortCountries({
        countries,
        filters,
        searchQuery,
        sortMode,
        savedCountryIds,
        matchScores,
      }),
    [countries, filters, matchScores, savedCountryIds, searchQuery, sortMode],
  );

  return {
    hasCriteria,
    savedCountryIds,
    matchScores,
    searchResults,
  };
}

function DestinationsDirectoryHeader({
  totalCount,
  resultsCount,
  sortMode,
  hasPersonalizedSort,
  onSortModeChange,
}: {
  readonly totalCount: number;
  readonly resultsCount: number;
  readonly sortMode: SortMode;
  readonly hasPersonalizedSort: boolean;
  readonly onSortModeChange: (nextMode: SortMode) => void;
}) {
  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Title>Explore Destinations</PageHeader.Title>
        <PageHeader.Description className="mt-2.5 max-w-2xl">
          Compare living costs, visas, healthcare, and climate across{" "}
          {totalCount} retirement destinations.
        </PageHeader.Description>
      </PageHeader.Heading>

      <PageHeader.Actions className="gap-3">
        <label className="flex items-center gap-2 font-roboto-mono text-[11px] text-brand-text-muted">
          <span className="uppercase">Sort</span>
          <select
            value={sortMode}
            onChange={(event) => {
              onSortModeChange(parseSortMode(event.target.value));
            }}
            className="h-8 border border-brand-base/25 bg-brand-surface-light px-2.5 font-roboto-mono text-xs text-brand-text outline-none focus:border-brand-primary"
          >
            <option value="recommended">
              {hasPersonalizedSort ? "Recommended fit" : "A to Z"}
            </option>
            <option value="cost-asc">Lowest monthly cost</option>
            <option value="name-asc">Alphabetical</option>
          </select>
        </label>

        <span className="font-roboto-mono text-xs text-brand-text-muted">
          Showing {resultsCount} of {totalCount}
        </span>
      </PageHeader.Actions>
    </PageHeader.Root>
  );
}

function MatchmakerQuizBanner() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-brand-base/20 bg-brand-surface/50 px-4 py-3">
      <div className="flex items-center gap-2.5 text-xs text-brand-text-muted">
        <Lucide.Sparkles className="size-3.5 shrink-0 stroke-brand-accent" />
        <span>
          Not sure where to start? Answer the matchmaker quiz to rank countries
          by your budget and lifestyle.
        </span>
      </div>
      <Wouter.Link
        href={paths.matchmaker.quiz.getHref()}
        className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
      >
        Take quiz
      </Wouter.Link>
    </div>
  );
}

function MobileFilterControlsBar({
  filtersCount,
  onOpenFilterModal,
}: {
  readonly filtersCount: number;
  readonly onOpenFilterModal: () => void;
}) {
  return (
    <div className="mt-6 flex items-center gap-2 lg:hidden">
      <div className="flex-1">
        <DestinationSearchBar />
      </div>
      <button
        type="button"
        onClick={onOpenFilterModal}
        className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-3.5 font-roboto-mono text-xs font-medium transition-colors ${
          filtersCount > 0
            ? "border-brand-accent bg-brand-accent text-white"
            : "border-brand-base/25 bg-brand-surface-light text-brand-text"
        }`}
      >
        <Lucide.SlidersHorizontal className="size-3.5" />
        <span>Filters</span>
        {filtersCount > 0 && <span>({filtersCount})</span>}
      </button>
    </div>
  );
}

function DesktopFilterSidebar({
  filtersCount,
  onResetFilters,
}: {
  readonly filtersCount: number;
  readonly onResetFilters: () => void;
}) {
  return (
    <aside className="hidden flex-col gap-5 border-r border-dashed border-brand-base/30 pr-6 lg:flex">
      <DestinationSearchBar />

      <div className="flex items-center justify-between border-b border-brand-base/15 pb-3">
        <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
          Filters {filtersCount > 0 ? `(${String(filtersCount)})` : ""}
        </span>
        {filtersCount > 0 && (
          <Button
            variant="inlineDanger"
            onClick={onResetFilters}
            className="text-[10px]"
          >
            Reset
          </Button>
        )}
      </div>

      <DestinationFiltersPanel />
    </aside>
  );
}

function buildDirectoryCrumbs(navigate: (href: string) => void) {
  return [
    {
      label: "Explore",
      onClick() {
        navigate(paths.explore.hub.getHref());
      },
    },
    { label: "Destinations" },
  ] as const;
}

export function DestinationsDirectoryView() {
  const [, navigate] = Wouter.useLocation();
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [filters, resetFilters] = useCountryFilters();
  const [isFilterModalOpen, setIsFilterModalOpen] = React.useState(false);
  const [sortMode, setSortMode] = React.useState<SortMode>("recommended");

  const countries = getAllCountries();
  const filtersCount = countActiveCountryFilters(parameters);
  const searchQuery = parameters.get("search") ?? "";

  const { hasCriteria, savedCountryIds, matchScores, searchResults } =
    useDestinationsDirectoryResults({
      countries,
      filters,
      searchQuery,
      sortMode,
    });

  function handleResetAll(): void {
    resetFilters();
    const clone = new URLSearchParams(parameters);
    clone.delete("search");
    setParameters(clone, { replace: true });
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={buildDirectoryCrumbs(navigate)}
      isWide
    >
      {isFilterModalOpen && (
        <DestinationFilterModal
          resultsCount={searchResults.length}
          onClose={() => {
            setIsFilterModalOpen(false);
          }}
        />
      )}

      <DestinationsDirectoryHeader
        totalCount={countries.length}
        resultsCount={searchResults.length}
        sortMode={sortMode}
        hasPersonalizedSort={hasCriteria || savedCountryIds.size > 0}
        onSortModeChange={setSortMode}
      />

      {hasCriteria ? undefined : <MatchmakerQuizBanner />}

      <MobileFilterControlsBar
        filtersCount={filtersCount}
        onOpenFilterModal={() => {
          setIsFilterModalOpen(true);
        }}
      />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[272px_1fr]">
        <DesktopFilterSidebar
          filtersCount={filtersCount}
          onResetFilters={resetFilters}
        />

        <section className="flex min-w-0 flex-col gap-5">
          {filtersCount > 0 && <FilterChipsBar />}

          <DestinationList
            countries={searchResults}
            matchScores={hasCriteria ? matchScores : undefined}
            savedIds={savedCountryIds}
            onResetAll={handleResetAll}
          />
        </section>
      </div>
    </AppFrame>
  );
}
