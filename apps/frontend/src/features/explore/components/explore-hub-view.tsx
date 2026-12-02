import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { Button, buttonVariants } from "#/components/ui/button";
import { SearchInput } from "#/components/ui/field";
import { PageHeader } from "#/components/ui/page-header";
import { SectionHeader } from "#/components/ui/section-header";
import { Eyebrow } from "#/components/ui/typography";
import {
  EXPLORE_FEATURED_DESTINATIONS_COUNT_MAX,
  EXPLORE_FEATURED_SPECIALISTS_COUNT_MAX,
  EXPLORE_RESOURCES_COLLAPSED_COUNT_MAX,
  EXPLORE_RESOURCES_EXPANDED_COUNT_MAX,
} from "#/config/constants";
import { paths } from "#/config/paths";
import {
  getAllCountries,
  getAllResources,
  getAllSpecialists,
} from "#/data/catalog";
import { DestinationCard } from "#/features/explore/components/destination-card";
import { ExploreResourceCard } from "#/features/explore/components/resource-card";
import { ExploreSpecialistCard } from "#/features/explore/components/specialist-card";
import { useCompare } from "#/lib/contexts/compare-context";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { Session } from "#/types/profile";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import {
  hasAnyMatchCriteria,
  scoreCountryByCriteria,
} from "#/utils/matcher";

const DEFAULT_FEATURED_SLUGS = [
  "portugal",
  "spain",
  "thailand",
  "greece",
  "panama",
  "malaysia",
] as const;

type ResourceFilter = "all" | "videos" | "guides" | "cost-tax";

function doesResourceMatchFilter(
  resource: ResourceT,
  filter: ResourceFilter,
): boolean {
  if (filter === "all") {
    return true;
  }

  if (filter === "videos") {
    return resource.platform === "YouTube";
  }

  if (filter === "guides") {
    return resource.platform !== "YouTube";
  }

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

function computeExploreRankings(
  countries: readonly CountryT[],
  criteria: MatchCriteria,
  hasCriteria: boolean,
  savedCountryIds: ReadonlySet<string>,
) {
  const scores = new Map<string, number>();
  let topMatch: { readonly country: CountryT; readonly score: number } | undefined;

  if (hasCriteria) {
    for (const country of countries) {
      const { score } = scoreCountryByCriteria(country, criteria);
      scores.set(country.id, score);
      if (topMatch === undefined || score > topMatch.score) {
        topMatch = { country, score };
      }
    }
  }

  const sorted = [...countries].toSorted((first, second) => {
    const savedRankFirst = savedCountryIds.has(first.id) ? 1 : 0;
    const savedRankSecond = savedCountryIds.has(second.id) ? 1 : 0;
    if (savedRankFirst !== savedRankSecond) {
      return savedRankSecond - savedRankFirst;
    }

    if (hasCriteria) {
      const scoreDelta =
        (scores.get(second.id) ?? 0) - (scores.get(first.id) ?? 0);
      if (scoreDelta !== 0) {
        return scoreDelta;
      }
    }

    const featuredIndexFirst = DEFAULT_FEATURED_SLUGS.indexOf(
      first.slug as (typeof DEFAULT_FEATURED_SLUGS)[number],
    );
    const featuredIndexSecond = DEFAULT_FEATURED_SLUGS.indexOf(
      second.slug as (typeof DEFAULT_FEATURED_SLUGS)[number],
    );
    if (featuredIndexFirst !== -1 || featuredIndexSecond !== -1) {
      if (featuredIndexFirst === -1) {
        return 1;
      }

      if (featuredIndexSecond === -1) {
        return -1;
      }

      return featuredIndexFirst - featuredIndexSecond;
    }

    return first.name.localeCompare(second.name);
  });

  return {
    rankedDestinations: sorted.slice(0, EXPLORE_FEATURED_DESTINATIONS_COUNT_MAX),
    matchScores: scores,
    topMatch,
  };
}

function MatchmakerWorkflowCell({
  totalCountriesCount,
  topMatch,
}: {
  readonly totalCountriesCount: number;
  readonly topMatch:
    | { readonly country: CountryT; readonly score: number }
    | undefined;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-dashed border-brand-base/25 px-4 py-3.5 md:border-b-0">
      <div className="min-w-0">
        <Eyebrow className="block">Matchmaker</Eyebrow>
        {topMatch === undefined ? (
          <p className="mt-1 text-xs text-brand-text-muted">
            Rank all {totalCountriesCount} countries by your budget and
            lifestyle.
          </p>
        ) : (
          <p className="mt-1 truncate text-xs text-brand-text">
            Top match:{" "}
            <strong className="font-semibold">{topMatch.country.name}</strong>{" "}
            <span className="font-roboto-mono text-brand-primary">
              ({topMatch.score}%)
            </span>
          </p>
        )}
      </div>
      <Wouter.Link
        href={
          topMatch === undefined
            ? paths.matchmaker.quiz.getHref()
            : paths.matchmaker.rankings.getHref()
        }
        className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
      >
        {topMatch === undefined ? "Take quiz" : "Rankings"}
      </Wouter.Link>
    </div>
  );
}

function ExploreWorkflowStrip({
  totalCountriesCount,
  topMatch,
  compareCount,
  activePlansCount,
}: {
  readonly totalCountriesCount: number;
  readonly topMatch:
    | { readonly country: CountryT; readonly score: number }
    | undefined;
  readonly compareCount: number;
  readonly activePlansCount: number;
}) {
  return (
    <section
      aria-label="Workspace actions"
      className="mt-6 grid grid-cols-1 border border-dashed border-brand-base/30 bg-brand-surface/40 md:grid-cols-3 md:divide-x md:divide-dashed md:divide-brand-base/25"
    >
      <MatchmakerWorkflowCell
        totalCountriesCount={totalCountriesCount}
        topMatch={topMatch}
      />

      <div className="flex items-center justify-between gap-3 border-b border-dashed border-brand-base/25 px-4 py-3.5 md:border-b-0">
        <div className="min-w-0">
          <Eyebrow className="block">Compare</Eyebrow>
          <p className="mt-1 text-xs text-brand-text-muted">
            {compareCount > 0
              ? `${String(compareCount)} ${compareCount === 1 ? "destination" : "destinations"} queued for side-by-side review.`
              : "Pick 2 destinations below to compare costs and visas."}
          </p>
        </div>
        <Wouter.Link
          href={paths.compare.getHref()}
          className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          {compareCount > 0 ? "Compare now" : "Open"}
        </Wouter.Link>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <Eyebrow className="block">Retirement Plans</Eyebrow>
          <p className="mt-1 text-xs text-brand-text-muted">
            {activePlansCount > 0
              ? `${String(activePlansCount)} active ${activePlansCount === 1 ? "plan" : "plans"} in your workspace.`
              : "Turn any destination into a step-by-step relocation checklist."}
          </p>
        </div>
        <Wouter.Link
          href={paths.plans.getHref()}
          className="shrink-0 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          {activePlansCount > 0 ? "View plans" : "Start plan"}
        </Wouter.Link>
      </div>
    </section>
  );
}

const RESOURCE_FILTER_TABS: ReadonlyArray<{
  readonly id: ResourceFilter;
  readonly label: string;
}> = [
  { id: "all", label: "All" },
  { id: "videos", label: "Videos" },
  { id: "guides", label: "Guides" },
  { id: "cost-tax", label: "Cost & Visa" },
];

function filterAndSortResources(
  allResources: readonly ResourceT[],
  resourceFilter: ResourceFilter,
  prioritizedCountryIds: ReadonlySet<string>,
): readonly ResourceT[] {
  return allResources
    .filter((item) => doesResourceMatchFilter(item, resourceFilter))
    .toSorted((first, second) => {
      const priorityFirst = prioritizedCountryIds.has(first.target.id) ? 1 : 0;
      const prioritySecond = prioritizedCountryIds.has(second.target.id)
        ? 1
        : 0;
      if (priorityFirst !== prioritySecond) {
        return prioritySecond - priorityFirst;
      }

      if (first.platform === "YouTube" && second.platform !== "YouTube") {
        return -1;
      }

      if (second.platform === "YouTube" && first.platform !== "YouTube") {
        return 1;
      }

      return second.date.localeCompare(first.date);
    });
}

function ExploreResourcesHeader({
  totalCount,
  resourceFilter,
  onSelectFilter,
}: {
  readonly totalCount: number;
  readonly resourceFilter: ResourceFilter;
  readonly onSelectFilter: (nextFilter: ResourceFilter) => void;
}) {
  return (
    <SectionHeader.Root>
      <SectionHeader.Heading>
        <SectionHeader.Eyebrow>
          Research Library · {totalCount} Items
        </SectionHeader.Eyebrow>
        <SectionHeader.Title id="explore-resources-heading" className="mt-1">
          Resources & Guides
        </SectionHeader.Title>
      </SectionHeader.Heading>

      <SectionHeader.Actions role="tablist" aria-label="Filter resources">
        {RESOURCE_FILTER_TABS.map((tab) => {
          const isSelected = resourceFilter === tab.id;
          return (
            <Button
              key={tab.id}
              role="tab"
              aria-selected={isSelected}
              variant={isSelected ? "chipActive" : "chip"}
              size="xs"
              onClick={() => {
                onSelectFilter(tab.id);
              }}
              className="px-3 py-1.5 text-[11px]"
            >
              {tab.label}
            </Button>
          );
        })}
      </SectionHeader.Actions>
    </SectionHeader.Root>
  );
}

function ExploreResourcesSection({
  prioritizedCountryIds,
}: {
  readonly prioritizedCountryIds: ReadonlySet<string>;
}) {
  const allResources = getAllResources();
  const [resourceFilter, setResourceFilter] =
    React.useState<ResourceFilter>("all");
  const [isShowingExpanded, setIsShowingExpanded] = React.useState(false);

  const filteredResources = React.useMemo(
    () =>
      filterAndSortResources(
        allResources,
        resourceFilter,
        prioritizedCountryIds,
      ),
    [allResources, prioritizedCountryIds, resourceFilter],
  );

  const visibleLimit = isShowingExpanded
    ? EXPLORE_RESOURCES_EXPANDED_COUNT_MAX
    : EXPLORE_RESOURCES_COLLAPSED_COUNT_MAX;
  const visibleResources = filteredResources.slice(0, visibleLimit);

  return (
    <section aria-labelledby="explore-resources-heading" className="mt-14">
      <ExploreResourcesHeader
        totalCount={allResources.length}
        resourceFilter={resourceFilter}
        onSelectFilter={(nextFilter) => {
          setResourceFilter(nextFilter);
          setIsShowingExpanded(false);
        }}
      />

      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleResources.map((resource) => (
          <li key={resource.id}>
            <ExploreResourceCard resource={resource} hasTargetLink />
          </li>
        ))}
      </ul>

      {filteredResources.length > EXPLORE_RESOURCES_COLLAPSED_COUNT_MAX && (
        <div className="mt-6 flex justify-center">
          <Button
            variant="outlineSquare"
            onClick={() => {
              setIsShowingExpanded((previous) => !previous);
            }}
          >
            <span>
              {isShowingExpanded
                ? "Show fewer resources"
                : `Show more resources (${String(Math.min(filteredResources.length, EXPLORE_RESOURCES_EXPANDED_COUNT_MAX))} of ${String(filteredResources.length)})`}
            </span>
            <Lucide.ChevronDown
              className={`size-3.5 transition-transform ${isShowingExpanded ? "rotate-180" : ""}`}
            />
          </Button>
        </div>
      )}
    </section>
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

function ExploreHubHeader({
  countriesCount,
  specialistsCount,
}: {
  readonly countriesCount: number;
  readonly specialistsCount: number;
}) {
  const [, navigate] = Wouter.useLocation();
  const [quickQuery, setQuickQuery] = React.useState("");

  return (
    <PageHeader.Root className="lg:flex-row lg:items-end lg:justify-between">
      <PageHeader.Heading>
        <PageHeader.Title>Explore</PageHeader.Title>
        <PageHeader.Description className="mt-2.5 max-w-2xl">
          Discover retirement destinations, local specialists, and research
          guides ranked around your goals.
        </PageHeader.Description>
      </PageHeader.Heading>

      <PageHeader.Actions>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const trimmed = quickQuery.trim();
            navigate(
              trimmed.length > 0
                ? paths.explore.destinations.getHref(trimmed)
                : paths.explore.destinations.getHref(),
            );
          }}
          className="w-full sm:w-64"
        >
          <SearchInput
            value={quickQuery}
            onChange={(event) => {
              setQuickQuery(event.target.value);
            }}
            placeholder="Search destinations..."
          />
        </form>

        <Wouter.Link
          href={paths.explore.destinations.getHref()}
          className={buttonVariants({ variant: "outlineSquare", size: "md" })}
        >
          <Lucide.Globe className="size-3.5" />
          <span>Destinations ({countriesCount})</span>
        </Wouter.Link>

        <Wouter.Link
          href={paths.explore.specialists.getHref()}
          className={buttonVariants({ variant: "outlineSquare", size: "md" })}
        >
          <Lucide.Briefcase className="size-3.5" />
          <span>Specialists ({specialistsCount})</span>
        </Wouter.Link>
      </PageHeader.Actions>
    </PageHeader.Root>
  );
}

function ExploreFeaturedDestinationsSection({
  totalCountriesCount,
  rankedDestinations,
  hasCriteria,
  isPersonalized,
  matchScores,
  savedCountryIds,
}: {
  readonly totalCountriesCount: number;
  readonly rankedDestinations: readonly CountryT[];
  readonly hasCriteria: boolean;
  readonly isPersonalized: boolean;
  readonly matchScores: ReadonlyMap<string, number>;
  readonly savedCountryIds: ReadonlySet<string>;
}) {
  return (
    <section aria-labelledby="explore-destinations-heading" className="mt-10">
      <SectionHeader.Root>
        <SectionHeader.Heading>
          <SectionHeader.Eyebrow>
            {isPersonalized
              ? "Prioritized by your profile & saved list"
              : "Destinations"}
          </SectionHeader.Eyebrow>
          <SectionHeader.Title
            id="explore-destinations-heading"
            className="mt-1"
          >
            {isPersonalized
              ? "Recommended Destinations"
              : "Featured Destinations"}
          </SectionHeader.Title>
        </SectionHeader.Heading>

        <SectionHeader.Actions>
          <Wouter.Link
            href={paths.explore.destinations.getHref()}
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <span>Browse all {totalCountriesCount} destinations</span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </SectionHeader.Actions>
      </SectionHeader.Root>

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rankedDestinations.map((country) => (
          <li key={country.id}>
            <DestinationCard
              country={country}
              matchScore={hasCriteria ? matchScores.get(country.id) : undefined}
              hasSavedBadge={savedCountryIds.has(country.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ExploreFeaturedSpecialistsSection({
  totalSpecialistsCount,
  featuredSpecialists,
}: {
  readonly totalSpecialistsCount: number;
  readonly featuredSpecialists: readonly SpecialistT[];
}) {
  return (
    <section aria-labelledby="explore-specialists-heading" className="mt-14">
      <SectionHeader.Root>
        <SectionHeader.Heading>
          <SectionHeader.Eyebrow>Advisory Directory</SectionHeader.Eyebrow>
          <SectionHeader.Title
            id="explore-specialists-heading"
            className="mt-1"
          >
            Vetted Specialists
          </SectionHeader.Title>
          <SectionHeader.Description className="mt-1 text-xs">
            Immigration lawyers, cross-border tax advisers, and relocation firms
            matched to popular destinations.
          </SectionHeader.Description>
        </SectionHeader.Heading>

        <SectionHeader.Actions>
          <Wouter.Link
            href={paths.explore.specialists.getHref()}
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <span>Browse all {totalSpecialistsCount} specialists</span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </SectionHeader.Actions>
      </SectionHeader.Root>

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {featuredSpecialists.map((specialist) => (
          <li key={specialist.id}>
            <ExploreSpecialistCard specialist={specialist} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function selectFeaturedSpecialists(
  specialists: readonly SpecialistT[],
  prioritizedSlugs: ReadonlySet<string>,
): readonly SpecialistT[] {
  return [...specialists]
    .toSorted((first, second) => {
      const rankFirst = prioritizedSlugs.has(first.country) ? 1 : 0;
      const rankSecond = prioritizedSlugs.has(second.country) ? 1 : 0;
      return rankFirst === rankSecond
        ? first.name.localeCompare(second.name)
        : rankSecond - rankFirst;
    })
    .slice(0, EXPLORE_FEATURED_SPECIALISTS_COUNT_MAX);
}

export function ExploreHubView() {
  const session = useSession();
  const [criteria] = useMatcher();
  const compare = useCompare();

  const countries = getAllCountries();
  const specialists = getAllSpecialists();
  const hasCriteria = hasAnyMatchCriteria(criteria);

  const savedCountryIds = React.useMemo(
    () => extractSavedCountryIds(session),
    [session],
  );
  const { rankedDestinations, matchScores, topMatch } = React.useMemo(
    () =>
      computeExploreRankings(countries, criteria, hasCriteria, savedCountryIds),
    [countries, criteria, hasCriteria, savedCountryIds],
  );
  const prioritizedSlugs = React.useMemo(
    () => new Set(rankedDestinations.map((item) => item.slug)),
    [rankedDestinations],
  );
  const prioritizedIds = React.useMemo(
    () => new Set(rankedDestinations.map((item) => item.id)),
    [rankedDestinations],
  );
  const featuredSpecialists = React.useMemo(
    () => selectFeaturedSpecialists(specialists, prioritizedSlugs),
    [prioritizedSlugs, specialists],
  );

  const activePlansCount =
    session.tag === "Authenticated" && session.profile !== undefined
      ? Object.keys(session.profile.plans).length
      : 0;

  return (
    <AppFrame activeSection="Explore" crumbs={[{ label: "Explore" }]} isWide>
      <ExploreHubHeader
        countriesCount={countries.length}
        specialistsCount={specialists.length}
      />
      <ExploreWorkflowStrip
        totalCountriesCount={countries.length}
        topMatch={topMatch}
        compareCount={compare.selectedCountries.length}
        activePlansCount={activePlansCount}
      />
      <ExploreFeaturedDestinationsSection
        totalCountriesCount={countries.length}
        rankedDestinations={rankedDestinations}
        hasCriteria={hasCriteria}
        isPersonalized={hasCriteria || savedCountryIds.size > 0}
        matchScores={matchScores}
        savedCountryIds={savedCountryIds}
      />
      <ExploreFeaturedSpecialistsSection
        totalSpecialistsCount={specialists.length}
        featuredSpecialists={featuredSpecialists}
      />
      <ExploreResourcesSection prioritizedCountryIds={prioritizedIds} />
    </AppFrame>
  );
}
