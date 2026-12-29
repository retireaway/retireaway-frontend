import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { SaveActionButton } from "#/components/layouts/save-button";
import { Badge } from "#/components/ui/badge";
import { Button, buttonVariants } from "#/components/ui/button";
import { EmptyState } from "#/components/ui/empty-state";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import {
  findResourcesForTargetId,
  findSpecialistsForCountrySlug,
  getAllCountries,
  getCountryBySlugResult,
} from "#/data/catalog";
import { DestinationCostSidebar } from "#/features/explore/components/destination-cost-sidebar";
import {
  DestinationCitiesSection,
  DestinationOverviewSection,
  DestinationProsConsSection,
  DestinationVisasTaxSection,
} from "#/features/explore/components/destination-detail-sections";
import { DestinationMatchAnalysisSection } from "#/features/explore/components/destination-match-analysis-section";
import { ExploreResourceCard } from "#/features/explore/components/resource-card";
import { ExploreSpecialistCard } from "#/features/explore/components/specialist-card";
import { useShareLink } from "#/hooks/use-share-link";
import { useCompare } from "#/lib/contexts/compare-context";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { MatchCriteria } from "#/types/match-criteria";
import type { MatchScore } from "#/types/match-score";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import {
  hasAnyMatchCriteria,
  scoreCountryByCriteria,
} from "#/utils/matcher";

function DestinationHeroHeading({ country }: { readonly country: CountryT }) {
  return (
    <PageHeader.Heading>
      <div className="flex items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        <span>{country.region}</span>
        <span aria-hidden="true">/</span>
        <span>{country.subregion}</span>
        {country.grade !== undefined && (
          <>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">
              Overall Grade {country.grade}
            </span>
          </>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-3">
        <Flag
          code={country.code}
          label={country.name}
          size="lg"
          className="size-8"
        />
        <PageHeader.Title>{country.name}</PageHeader.Title>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {country.tags.map((tag) => (
          <Badge key={tag} variant="tag">
            {tag}
          </Badge>
        ))}
      </div>
    </PageHeader.Heading>
  );
}

function DestinationHeroActions({ country }: { readonly country: CountryT }) {
  const compare = useCompare();
  const session = useSession();
  const { status: shareStatus, copyUrl } = useShareLink();

  const isSelectedForCompare = compare.isCountrySelected(country.id);
  const planTarget = paths.plans.getHref({ createSlug: country.slug });
  const startPlanHref =
    session.tag === "Authenticated"
      ? planTarget
      : paths.auth.login.getHref(planTarget);

  return (
    <PageHeader.Actions>
      <Wouter.Link
        href={startPlanHref}
        className={buttonVariants({ variant: "primary", size: "md" })}
      >
        <Lucide.Plus className="size-3.5" />
        Start plan
      </Wouter.Link>

      <Button
        variant="secondary"
        size="md"
        onClick={() => {
          compare.toggleCountry(country);
        }}
        className={
          isSelectedForCompare
            ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
            : ""
        }
      >
        <Lucide.GitCompareArrows className="size-3.5" />
        <span>{isSelectedForCompare ? "Comparing" : "Compare"}</span>
      </Button>

      <SaveActionButton itemId={country.id} kind="Country" size="md" />

      <Button
        variant="secondary"
        size="md"
        aria-label="Copy link"
        onClick={() => {
          copyUrl(globalThis.location.href);
        }}
      >
        {shareStatus === "Copied" ? (
          <>
            <Lucide.Check className="size-3.5 stroke-brand-primary" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Lucide.Share2 className="size-3.5" />
            <span className="hidden sm:inline">Share</span>
          </>
        )}
      </Button>
    </PageHeader.Actions>
  );
}

function DestinationHeroHeader({ country }: { readonly country: CountryT }) {
  return (
    <PageHeader.Root className="lg:flex-row lg:items-end lg:justify-between">
      <DestinationHeroHeading country={country} />
      <DestinationHeroActions country={country} />
    </PageHeader.Root>
  );
}

function sortResourcesForCountry(countryId: string): readonly ResourceT[] {
  return [...findResourcesForTargetId(countryId)].toSorted((first, second) => {
    if (first.platform === "YouTube" && second.platform !== "YouTube") {
      return -1;
    }

    if (second.platform === "YouTube" && first.platform !== "YouTube") {
      return 1;
    }

    return 0;
  });
}

type DestinationMatchSummary = {
  readonly matchResult: MatchScore;
  readonly rank: number | undefined;
  readonly totalRanked: number;
};

function computeDestinationMatchSummary(
  country: CountryT,
  criteria: MatchCriteria,
): DestinationMatchSummary | undefined {
  if (!hasAnyMatchCriteria(criteria)) {
    return undefined;
  }

  const ranked = getAllCountries()
    .map((item) => scoreCountryByCriteria(item, criteria))
    .filter((entry) => entry.score > 0)
    .toSorted((first, second) => second.score - first.score);

  const matchResult = scoreCountryByCriteria(country, criteria);
  const rankIndex = ranked.findIndex((entry) => entry.country.id === country.id);

  return {
    matchResult,
    rank: rankIndex === -1 ? undefined : rankIndex + 1,
    totalRanked: ranked.length,
  };
}

function DestinationMainColumns({
  country,
  matchSummary,
}: {
  readonly country: CountryT;
  readonly matchSummary: DestinationMatchSummary | undefined;
}) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
      <div className="flex min-w-0 flex-col gap-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-brand-base/20 bg-brand-surface">
          <img
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            alt={country.name}
            className="size-full object-cover object-center"
          />
        </div>

        <DestinationOverviewSection country={country} />

        <div className="lg:hidden">
          <DestinationCostSidebar country={country} />
        </div>

        {matchSummary !== undefined && (
          <DestinationMatchAnalysisSection
            country={country}
            matchResult={matchSummary.matchResult}
            rank={matchSummary.rank}
            totalRanked={matchSummary.totalRanked}
          />
        )}

        <DestinationProsConsSection country={country} />
        <DestinationVisasTaxSection country={country} />
        <DestinationCitiesSection country={country} />
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-(--frame-sticky-offset)">
          <DestinationCostSidebar country={country} />
        </div>
      </aside>
    </div>
  );
}

function DestinationSpecialistsSection({
  countryName,
  countrySlug,
  specialists,
}: {
  readonly countryName: string;
  readonly countrySlug: string;
  readonly specialists: readonly SpecialistT[];
}) {
  return (
    <section
      id="specialists"
      className="mt-14 scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Local Experts</Eyebrow>
          <SectionTitle className="mt-1">
            Specialists in {countryName}
          </SectionTitle>
        </div>
        <Wouter.Link
          href={paths.explore.specialists.getHref(countrySlug)}
          className="inline-flex items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          View in specialists directory
          <Lucide.ArrowRight className="size-3.5" />
        </Wouter.Link>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {specialists.map((specialist) => (
          <li key={specialist.id}>
            <ExploreSpecialistCard
              specialist={specialist}
              hasCountryBadge={false}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

function DestinationResourcesSection({
  resources,
}: {
  readonly resources: readonly ResourceT[];
}) {
  return (
    <section
      id="resources"
      className="mt-14 scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <Eyebrow>Research & Media</Eyebrow>
      <SectionTitle className="mt-1">Useful Resources & Reviews</SectionTitle>

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <li key={resource.id}>
            <ExploreResourceCard resource={resource} canEmbedVideo />
          </li>
        ))}
      </ul>
    </section>
  );
}

function buildDestinationAnchorLinks({
  country,
  hasMatchAnalysis,
  hasSpecialists,
  hasResources,
}: {
  readonly country: CountryT;
  readonly hasMatchAnalysis: boolean;
  readonly hasSpecialists: boolean;
  readonly hasResources: boolean;
}): ReadonlyArray<{ readonly href: string; readonly label: string }> {
  const hasVisasOrTax =
    (country.visas !== undefined && country.visas.length > 0) ||
    country.taxRates !== undefined;

  return [
    { href: "#overview", label: "Overview" },
    ...(hasMatchAnalysis
      ? [
          {
            href: `#${paths.explore.destination.sections.matchAnalysis}`,
            label: "Match Analysis",
          },
        ]
      : []),
    { href: "#pros-cons", label: "Pros & Cons" },
    ...(hasVisasOrTax ? [{ href: "#visas-tax", label: "Visas & Tax" }] : []),
    { href: "#cities", label: "Cities" },
    ...(hasSpecialists ? [{ href: "#specialists", label: "Specialists" }] : []),
    ...(hasResources ? [{ href: "#resources", label: "Resources" }] : []),
  ];
}

function DestinationSectionNav({
  anchorLinks,
}: {
  readonly anchorLinks: ReadonlyArray<{
    readonly href: string;
    readonly label: string;
  }>;
}) {
  return (
    <nav
      aria-label="Page sections"
      className="mt-4 flex items-center gap-5 overflow-x-auto border-b border-brand-base/15 pb-3"
    >
      {anchorLinks.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="shrink-0 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:text-brand-primary"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

function useScrollToLocationHash(
  countrySlug: string,
  hasMatchAnalysis: boolean,
) {
  React.useEffect(() => {
    const hashId = globalThis.location.hash.slice(1);
    if (hashId.length === 0) {
      return;
    }

    const element = document.querySelector(`#${CSS.escape(hashId)}`);
    element?.scrollIntoView({ behavior: "smooth" });
  }, [countrySlug, hasMatchAnalysis]);
}

function DestinationDetailBody({ country }: { readonly country: CountryT }) {
  const [, navigate] = Wouter.useLocation();
  const [criteria] = useMatcher();

  const matchSummary = React.useMemo(
    () => computeDestinationMatchSummary(country, criteria),
    [country, criteria],
  );
  const relatedSpecialists = React.useMemo(
    () => findSpecialistsForCountrySlug(country.slug),
    [country.slug],
  );
  const relatedResources = React.useMemo(
    () => sortResourcesForCountry(country.id),
    [country.id],
  );
  const anchorLinks = buildDestinationAnchorLinks({
    country,
    hasMatchAnalysis: matchSummary !== undefined,
    hasSpecialists: relatedSpecialists.length > 0,
    hasResources: relatedResources.length > 0,
  });

  useScrollToLocationHash(country.slug, matchSummary !== undefined);

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            navigate(paths.explore.hub.getHref());
          },
        },
        {
          label: "Destinations",
          onClick() {
            navigate(paths.explore.destinations.getHref());
          },
        },
        { label: country.name },
      ]}
      isWide
    >
      <DestinationHeroHeader country={country} />
      <DestinationSectionNav anchorLinks={anchorLinks} />
      <DestinationMainColumns country={country} matchSummary={matchSummary} />

      {relatedSpecialists.length > 0 && (
        <DestinationSpecialistsSection
          countryName={country.name}
          countrySlug={country.slug}
          specialists={relatedSpecialists}
        />
      )}

      {relatedResources.length > 0 && (
        <DestinationResourcesSection resources={relatedResources} />
      )}
    </AppFrame>
  );
}

export function DestinationDetailView({ slug }: { readonly slug: string }) {
  const [, navigate] = Wouter.useLocation();

  return Result.match(getCountryBySlugResult(slug), {
    onFailure: () => (
      <AppFrame
        activeSection="Explore"
        crumbs={[
          {
            label: "Explore",
            onClick() {
              navigate(paths.explore.hub.getHref());
            },
          },
          {
            label: "Destinations",
            onClick() {
              navigate(paths.explore.destinations.getHref());
            },
          },
          { label: "Not found" },
        ]}
      >
        <EmptyState.Root>
          <EmptyState.Title>Destination not found</EmptyState.Title>
          <EmptyState.Description>
            We could not find a retirement guide matching &ldquo;{slug}&rdquo;.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Wouter.Link
              href={paths.explore.destinations.getHref()}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Browse destinations
            </Wouter.Link>
          </EmptyState.Actions>
        </EmptyState.Root>
      </AppFrame>
    ),
    onSuccess: (country) => <DestinationDetailBody country={country} />,
  });
}
