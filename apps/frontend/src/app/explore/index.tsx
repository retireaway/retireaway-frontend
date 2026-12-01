import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import { DestinationCard } from "./components/destination-list";
import { ExploreSpecialistCard } from "./components/specialist-card";
import { ExploreResourceCard } from "./components/resource-card";
import { AppFrame } from "#/components/app-frame";
import { useCompare } from "#/contexts/compare";
import { useMatcher } from "#/contexts/matcher";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import RESOURCES from "#/data/resources.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import { scoreCountryByCriteria } from "#/utils/matcher";

const DEFAULT_FEATURED_SLUGS = [
  "portugal",
  "spain",
  "thailand",
  "greece",
  "panama",
  "malaysia",
] as const;

type ResourceFilter = "all" | "videos" | "guides" | "cost-tax";

function doesMatchResourceFilter(
  resource: ResourceT,
  filter: ResourceFilter,
): boolean {
  switch (filter) {
    case "all": {
      return true;
    }

    case "videos": {
      return resource.platform === "YouTube";
    }

    case "guides": {
      return resource.platform !== "YouTube";
    }

    case "cost-tax": {
      return resource.tags.some((tag) => {
        const lower = tag.toLowerCase();
        return (
          lower.includes("cost") ||
          lower.includes("finance") ||
          lower.includes("tax") ||
          lower.includes("visa")
        );
      });
    }
  }
}

export function Explore() {
  const session = useSession();
  const [criteria] = useMatcher();
  const compare = useCompare();
  const [, setLocation] = Wouter.useLocation();

  const [quickQuery, setQuickQuery] = React.useState("");
  const [resourceFilter, setResourceFilter] =
    React.useState<ResourceFilter>("all");
  const [isShowingAllResources, setIsShowingAllResources] =
    React.useState(false);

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

  const activePlansCount =
    session.tag === "Authenticated" && session.profile !== undefined
      ? Object.keys(session.profile.plans).length
      : 0;

  const { rankedDestinations, matchScores, topMatch } = React.useMemo(() => {
    const allCountries = COUNTRIES as readonly CountryT[];
    const scores = new Map<string, number>();

    if (hasCriteria) {
      for (const country of allCountries) {
        scores.set(country.id, scoreCountryByCriteria(country, criteria).score);
      }
    }

    const sorted = allCountries.toSorted((countryA, countryB) => {
      const savedRankA = savedCountryIds.has(countryA.id) ? 1 : 0;
      const savedRankB = savedCountryIds.has(countryB.id) ? 1 : 0;
      if (savedRankA !== savedRankB) {
        return savedRankB - savedRankA;
      }

      if (hasCriteria) {
        const scoreA = scores.get(countryA.id) ?? 0;
        const scoreB = scores.get(countryB.id) ?? 0;
        if (scoreA !== scoreB) {
          return scoreB - scoreA;
        }
      }

      const defaultIndexA = DEFAULT_FEATURED_SLUGS.indexOf(
        countryA.slug as (typeof DEFAULT_FEATURED_SLUGS)[number],
      );
      const defaultIndexB = DEFAULT_FEATURED_SLUGS.indexOf(
        countryB.slug as (typeof DEFAULT_FEATURED_SLUGS)[number],
      );

      if (defaultIndexA !== -1 || defaultIndexB !== -1) {
        if (defaultIndexA === -1) return 1;
        if (defaultIndexB === -1) return -1;
        return defaultIndexA - defaultIndexB;
      }

      return countryA.name.localeCompare(countryB.name);
    });

    let highestMatch: { country: CountryT; score: number } | undefined;
    if (hasCriteria) {
      for (const country of allCountries) {
        const score = scores.get(country.id) ?? 0;
        if (highestMatch === undefined || score > highestMatch.score) {
          highestMatch = { country, score };
        }
      }
    }

    return {
      rankedDestinations: sorted.slice(0, 6),
      matchScores: scores,
      topMatch: highestMatch,
    };
  }, [criteria, hasCriteria, savedCountryIds]);

  const prioritizedCountrySlugs = React.useMemo(
    () => new Set(rankedDestinations.map((country) => country.slug)),
    [rankedDestinations],
  );

  const prioritizedCountryIds = React.useMemo(
    () => new Set(rankedDestinations.map((country) => country.id)),
    [rankedDestinations],
  );

  const featuredSpecialists = React.useMemo(() => {
    const allSpecialists = SPECIALISTS as readonly SpecialistT[];
    return allSpecialists
      .toSorted((specialistA, specialistB) => {
        const priorityRankA = prioritizedCountrySlugs.has(specialistA.country)
          ? 1
          : 0;
        const priorityRankB = prioritizedCountrySlugs.has(specialistB.country)
          ? 1
          : 0;
        if (priorityRankA !== priorityRankB) {
          return priorityRankB - priorityRankA;
        }

        return specialistA.name.localeCompare(specialistB.name);
      })
      .slice(0, 3);
  }, [prioritizedCountrySlugs]);

  const filteredResources = React.useMemo(() => {
    const allResources = RESOURCES as readonly ResourceT[];
    return allResources
      .filter((resource) => doesMatchResourceFilter(resource, resourceFilter))
      .toSorted((resourceA, resourceB) => {
        const priorityRankA = prioritizedCountryIds.has(resourceA.target.id)
          ? 1
          : 0;
        const priorityRankB = prioritizedCountryIds.has(resourceB.target.id)
          ? 1
          : 0;
        if (priorityRankA !== priorityRankB) {
          return priorityRankB - priorityRankA;
        }

        if (resourceA.platform === "YouTube" && resourceB.platform !== "YouTube") {
          return -1;
        }

        if (resourceB.platform === "YouTube" && resourceA.platform !== "YouTube") {
          return 1;
        }

        return resourceB.date.localeCompare(resourceA.date);
      });
  }, [prioritizedCountryIds, resourceFilter]);

  const visibleResources = isShowingAllResources
    ? filteredResources.slice(0, 12)
    : filteredResources.slice(0, 6);

  function handleQuickSearch(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    if (trimmed.length === 0) {
      setLocation("/explore/destinations");
      return;
    }

    setLocation(`/explore/destinations?search=${encodeURIComponent(trimmed)}`);
  }

  const isPersonalized = hasCriteria || savedCountryIds.size > 0;
  const compareCount = compare.selectedCountries.length;

  return (
    <AppFrame activeSection="Explore" crumbs={[{ label: "Explore" }]} wide>
      {/* Page Header */}
      <header className="flex flex-col gap-6 border-b border-dashed border-brand-base/30 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Explore
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Discover retirement destinations, local specialists, and research
            guides ranked around your goals.
          </p>
        </div>

        {/* Search + quick directory links */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form onSubmit={handleQuickSearch} className="relative sm:w-64">
            <Lucide.Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-brand-text-lighter" />
            <input
              type="search"
              value={quickQuery}
              onChange={(event) => {
                setQuickQuery(event.target.value);
              }}
              placeholder="Search destinations..."
              className="h-9 w-full border border-brand-base/25 bg-brand-surface-light pr-3 pl-8.5 text-xs text-brand-text placeholder:text-brand-text-lighter focus:border-brand-primary focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-2">
            <Wouter.Link
              href="/explore/destinations"
              className="inline-flex h-9 items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              <Lucide.Globe className="size-3.5" />
              <span>Destinations</span>
              <span className="text-brand-text-lighter">
                ({COUNTRIES.length})
              </span>
            </Wouter.Link>

            <Wouter.Link
              href="/explore/specialists"
              className="inline-flex h-9 items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              <Lucide.Briefcase className="size-3.5" />
              <span>Specialists</span>
              <span className="text-brand-text-lighter">
                ({SPECIALISTS.length})
              </span>
            </Wouter.Link>
          </div>
        </div>
      </header>

      {/* Workflow hints: Matchmaker, Compare, Plans */}
      <section
        aria-label="Workspace actions"
        className="mt-6 grid grid-cols-1 border border-dashed border-brand-base/30 bg-brand-surface/40 md:grid-cols-3 md:divide-x md:divide-dashed md:divide-brand-base/25"
      >
        {/* Matchmaker status */}
        <div className="flex items-center justify-between gap-3 border-b border-dashed border-brand-base/25 px-4 py-3.5 md:border-b-0">
          <div className="min-w-0">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Matchmaker
            </span>
            {topMatch === undefined ? (
              <p className="mt-1 text-xs text-brand-text-muted">
                Rank all {COUNTRIES.length} countries by your budget and
                lifestyle.
              </p>
            ) : (
              <p className="mt-1 truncate text-xs text-brand-text">
                Top match:{" "}
                <strong className="font-semibold">
                  {topMatch.country.name}
                </strong>{" "}
                <span className="font-roboto-mono text-brand-primary">
                  ({topMatch.score}%)
                </span>
              </p>
            )}
          </div>
          <Wouter.Link
            href={topMatch === undefined ? "/matchmaker/quiz" : "/matchmaker"}
            className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            {topMatch === undefined ? "Take quiz" : "Rankings"}
          </Wouter.Link>
        </div>

        {/* Compare hint */}
        <div className="flex items-center justify-between gap-3 border-b border-dashed border-brand-base/25 px-4 py-3.5 md:border-b-0">
          <div className="min-w-0">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Compare
            </span>
            {compareCount > 0 ? (
              <p className="mt-1 text-xs text-brand-text">
                {compareCount}{" "}
                {compareCount === 1 ? "destination" : "destinations"} queued for
                side-by-side review.
              </p>
            ) : (
              <p className="mt-1 text-xs text-brand-text-muted">
                Pick 2 or more destinations below to compare costs and visas.
              </p>
            )}
          </div>
          <Wouter.Link
            href="/compare"
            className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            {compareCount > 0 ? "Compare now" : "Open"}
          </Wouter.Link>
        </div>

        {/* Plan hint */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div className="min-w-0">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Retirement Plans
            </span>
            {activePlansCount > 0 ? (
              <p className="mt-1 text-xs text-brand-text">
                {activePlansCount} active{" "}
                {activePlansCount === 1 ? "plan" : "plans"} in your workspace.
              </p>
            ) : (
              <p className="mt-1 text-xs text-brand-text-muted">
                Turn any destination into a step-by-step relocation checklist.
              </p>
            )}
          </div>
          <Wouter.Link
            href="/plans"
            className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            {activePlansCount > 0 ? "View plans" : "Start plan"}
          </Wouter.Link>
        </div>
      </section>

      {/* Primary Focus: Destinations */}
      <section aria-labelledby="explore-destinations-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-brand-base/15 pb-4">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              {isPersonalized
                ? "Prioritized by your profile & saved list"
                : "Destinations"}
            </span>
            <h2
              id="explore-destinations-heading"
              className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl"
            >
              {isPersonalized
                ? "Recommended Destinations"
                : "Featured Destinations"}
            </h2>
          </div>

          <Wouter.Link
            href="/explore/destinations"
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <span>Browse all {COUNTRIES.length} destinations</span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rankedDestinations.map((country) => (
            <li key={country.id}>
              <DestinationCard
                country={country}
                matchScore={hasCriteria ? matchScores.get(country.id) : undefined}
                isSavedBadge={savedCountryIds.has(country.id)}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Secondary Focus: Specialists */}
      <section aria-labelledby="explore-specialists-heading" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-brand-base/15 pb-4">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Advisory Directory
            </span>
            <h2
              id="explore-specialists-heading"
              className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl"
            >
              Vetted Specialists
            </h2>
            <p className="mt-1 text-xs text-brand-text-muted">
              Immigration lawyers, cross-border tax advisers, and relocation
              firms matched to popular destinations.
            </p>
          </div>

          <Wouter.Link
            href="/explore/specialists"
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <span>Browse all {SPECIALISTS.length} specialists</span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredSpecialists.map((specialist) => (
            <li key={specialist.id}>
              <ExploreSpecialistCard specialist={specialist} />
            </li>
          ))}
        </ul>
      </section>

      {/* Tertiary Focus: Resources & Guides */}
      <section aria-labelledby="explore-resources-heading" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-base/15 pb-4">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Research Library · {RESOURCES.length} Items
            </span>
            <h2
              id="explore-resources-heading"
              className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl"
            >
              Resources & Guides
            </h2>
          </div>

          {/* Inline resource filters */}
          <div
            role="tablist"
            aria-label="Filter resources"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "videos", label: "Videos" },
                { id: "guides", label: "Guides" },
                { id: "cost-tax", label: "Cost & Visa" },
              ] as const
            ).map((tab) => {
              const isActive = resourceFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setResourceFilter(tab.id);
                    setIsShowingAllResources(false);
                  }}
                  className={`cursor-pointer border px-3 py-1.5 font-roboto-mono text-[11px] transition-colors ${
                    isActive
                      ? "border-brand-primary bg-brand-primary text-white"
                      : "border-brand-base/20 bg-brand-surface-light text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleResources.map((resource) => (
            <li key={resource.id}>
              <ExploreResourceCard resource={resource} showTargetLink />
            </li>
          ))}
        </ul>

        {filteredResources.length > 6 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setIsShowingAllResources((previous) => !previous);
              }}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-brand-base/25 bg-brand-surface-light px-4 font-roboto-mono text-xs text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              <span>
                {isShowingAllResources
                  ? "Show fewer resources"
                  : `Show more resources (${String(Math.min(filteredResources.length, 12))} of ${String(filteredResources.length)})`}
              </span>
              <Lucide.ChevronDown
                className={`size-3.5 transition-transform ${
                  isShowingAllResources ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </section>
    </AppFrame>
  );
}
