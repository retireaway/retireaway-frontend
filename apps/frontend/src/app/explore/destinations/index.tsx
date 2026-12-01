import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import * as Option from "effect/Option";
import { Searchbar } from "../components/search";
import { FilterChips, FilterModal, Filters } from "../components/filters";
import { DestinationList } from "../components/destination-list";
import { AppFrame } from "#/components/app-frame";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import { useCountryFilters } from "#/hooks";
import { useMatcher } from "#/contexts/matcher";
import { useSession } from "#/contexts/session";
import { predicates, searchCountries } from "#/utils/country";
import { scoreCountryByCriteria } from "#/utils/matcher";

type SortMode = "recommended" | "cost-asc" | "name-asc";

function countActiveFilters(parameters: URLSearchParams): number {
  let count = 0;
  if (parameters.has("budget-type") && parameters.has("budget-amount")) {
    count += 1;
  }

  const singleKeys = [
    "affordability",
    "climate",
    "english",
    "healthcare",
    "infrastructure",
    "region",
    "safety",
    "tax",
    "visa",
  ];
  for (const key of singleKeys) {
    if (parameters.has(key)) {
      count += 1;
    }
  }

  count += parameters.getAll("tag").length;
  return count;
}

export function ExploreDestinations() {
  const session = useSession();
  const [criteria] = useMatcher();
  const [, setLocation] = Wouter.useLocation();
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [filters, resetFilters] = useCountryFilters();
  const [isFilterModalOpen, setIsFilterModalOpen] = React.useState(false);
  const [sortMode, setSortMode] = React.useState<SortMode>("recommended");

  const filtersCount = countActiveFilters(parameters);
  const searchValue = parameters.get("search") ?? "";

  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((value) => Option.isSome(value));

  const savedCountryIds = React.useMemo(() => {
    const ids = new Set<string>();
    if (session.tag === "Authenticated" && session.profile !== undefined) {
      for (const [id, entry] of Object.entries(session.profile.saved)) {
        if (entry.kind === "Country") {
          ids.add(id);
        }
      }
    }

    return ids;
  }, [session]);

  const matchScores = React.useMemo(() => {
    const scores = new Map<string, number>();
    if (!hasCriteria) {
      return scores;
    }

    for (const country of COUNTRIES as readonly CountryT[]) {
      scores.set(country.id, scoreCountryByCriteria(country, criteria).score);
    }

    return scores;
  }, [criteria, hasCriteria]);

  const filteredCountries: readonly CountryT[] = React.useMemo(
    () =>
      (COUNTRIES as readonly CountryT[]).filter(
        (country) =>
          predicates.budget(country, filters.budget) &&
          predicates.affordability(country, filters.affordability) &&
          predicates.climate(country, filters.climate) &&
          predicates.english(country, filters.english) &&
          predicates.healthcare(country, filters.healthcare) &&
          predicates.infrastructure(country, filters.infrastructure) &&
          predicates.region(country, filters.region) &&
          predicates.safety(country, filters.safety) &&
          predicates.tags(country, filters.tags) &&
          predicates.tax(country, filters.tax) &&
          predicates.visa(country, filters.visa),
      ),
    [filters],
  );

  const searchResults = React.useMemo(() => {
    const matched = searchCountries(filteredCountries, searchValue);

    return matched.toSorted((countryA, countryB) => {
      if (sortMode === "cost-asc") {
        return countryA.expenditure.single - countryB.expenditure.single;
      }

      if (sortMode === "name-asc") {
        return countryA.name.localeCompare(countryB.name);
      }

      const savedRankA = savedCountryIds.has(countryA.id) ? 1 : 0;
      const savedRankB = savedCountryIds.has(countryB.id) ? 1 : 0;
      if (savedRankA !== savedRankB) {
        return savedRankB - savedRankA;
      }

      const scoreA = matchScores.get(countryA.id) ?? 0;
      const scoreB = matchScores.get(countryB.id) ?? 0;
      if (scoreA !== scoreB) {
        return scoreB - scoreA;
      }

      return countryA.name.localeCompare(countryB.name);
    });
  }, [filteredCountries, searchValue, sortMode, savedCountryIds, matchScores]);

  function handleResetAll() {
    resetFilters();
    const clone = new URLSearchParams(parameters);
    clone.delete("search");
    setParameters(clone, { replace: true });
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            setLocation("/explore");
          },
        },
        { label: "Destinations" },
      ]}
      wide
    >
      {isFilterModalOpen && (
        <FilterModal
          resultsCount={searchResults.length}
          handleClose={() => {
            setIsFilterModalOpen(false);
          }}
        />
      )}

      {/* Page Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-brand-base/30 pb-6">
        <div>
          <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Explore Destinations
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Compare living costs, visas, healthcare, and climate across{" "}
            {COUNTRIES.length} retirement destinations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 font-roboto-mono text-[11px] text-brand-text-muted">
            <span className="uppercase">Sort</span>
            <select
              value={sortMode}
              onChange={(event) => {
                setSortMode(event.target.value as SortMode);
              }}
              className="h-8 border border-brand-base/25 bg-brand-surface-light px-2.5 font-roboto-mono text-xs text-brand-text outline-none focus:border-brand-primary"
            >
              <option value="recommended">
                {hasCriteria || savedCountryIds.size > 0
                  ? "Recommended fit"
                  : "A to Z"}
              </option>
              <option value="cost-asc">Lowest monthly cost</option>
              <option value="name-asc">Alphabetical</option>
            </select>
          </label>

          <span className="font-roboto-mono text-xs text-brand-text-muted">
            Showing {searchResults.length} of {COUNTRIES.length}
          </span>
        </div>
      </header>

      {/* Matchmaker prompt */}
      {!hasCriteria && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-brand-base/20 bg-brand-surface/50 px-4 py-3">
          <div className="flex items-center gap-2.5 text-xs text-brand-text-muted">
            <Lucide.Sparkles className="size-3.5 shrink-0 stroke-brand-accent" />
            <span>
              Not sure where to start? Answer the matchmaker quiz to rank
              countries by your budget and lifestyle.
            </span>
          </div>
          <Wouter.Link
            href="/matchmaker/quiz"
            className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            Take quiz
          </Wouter.Link>
        </div>
      )}

      {/* Mobile search + filters bar */}
      <div className="mt-6 flex items-center gap-2 lg:hidden">
        <div className="flex-1">
          <Searchbar />
        </div>
        <button
          type="button"
          onClick={() => {
            setIsFilterModalOpen(true);
          }}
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

      {/* Main 2-column split */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[272px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden flex-col gap-5 border-r border-dashed border-brand-base/30 pr-6 lg:flex">
          <Searchbar />

          <div className="flex items-center justify-between border-b border-brand-base/15 pb-3">
            <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
              Filters {filtersCount > 0 ? `(${String(filtersCount)})` : ""}
            </span>
            {filtersCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                }}
                className="cursor-pointer font-roboto-mono text-[10px] text-brand-accent underline underline-offset-2"
              >
                Reset
              </button>
            )}
          </div>

          <Filters />
        </aside>

        {/* Results area */}
        <section className="flex min-w-0 flex-col gap-5">
          {filtersCount > 0 && <FilterChips />}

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
