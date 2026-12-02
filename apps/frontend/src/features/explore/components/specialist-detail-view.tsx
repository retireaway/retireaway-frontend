import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { SaveActionButton } from "#/components/layouts/save-button";
import { Badge } from "#/components/ui/badge";
import { Button, buttonVariants } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { EmptyState } from "#/components/ui/empty-state";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import {
  findCountryBySlug,
  findResourcesForTargetId,
  findSpecialistsForCountrySlug,
  getSpecialistBySlugResult,
} from "#/data/catalog";
import { ExploreResourceCard } from "#/features/explore/components/resource-card";
import { ExploreSpecialistCard } from "#/features/explore/components/specialist-card";
import { useShareLink } from "#/hooks/use-share-link";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import { formatFromUsd } from "#/utils/currency";

function SpecialistContactRow({
  label,
  ddClassName = "mt-1",
  children,
}: React.PropsWithChildren<{
  readonly label: string;
  readonly ddClassName?: string | undefined;
}>) {
  return (
    <div className="py-3">
      <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
        {label}
      </dt>
      <dd className={ddClassName}>{children}</dd>
    </div>
  );
}

function SpecialistContactDetailsCard({
  specialist,
}: {
  readonly specialist: SpecialistT;
}) {
  return (
    <Card.Root>
      <Card.Header>
        <h2 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text uppercase">
          Contact & Details
        </h2>
      </Card.Header>

      <dl className="divide-y divide-dashed divide-brand-base/25 px-4">
        <SpecialistContactRow
          label="Location"
          ddClassName="mt-1 flex items-center gap-1.5 text-xs text-brand-text"
        >
          <Lucide.MapPin className="size-3.5 shrink-0 stroke-brand-text-light" />
          <span>{specialist.location}</span>
        </SpecialistContactRow>

        <SpecialistContactRow label="Telephone">
          <a
            href={`tel:${specialist.telephone}`}
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs text-brand-text underline-offset-4 hover:text-brand-primary hover:underline"
          >
            <Lucide.Phone className="size-3.5 shrink-0 stroke-brand-text-light" />
            <span>{specialist.telephone}</span>
          </a>
        </SpecialistContactRow>

        <SpecialistContactRow label="Website">
          <a
            href={specialist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center gap-1.5 font-roboto-mono text-xs text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <Lucide.Globe className="size-3.5 shrink-0" />
            <span className="truncate">
              {specialist.url.replace(/^https?:\/\//v, "")}
            </span>
          </a>
        </SpecialistContactRow>

        <SpecialistContactRow
          label="Languages"
          ddClassName="mt-1 font-roboto-mono text-xs text-brand-text"
        >
          {specialist.languages.join(" · ")}
        </SpecialistContactRow>
      </dl>
    </Card.Root>
  );
}

function SpecialistDestinationFocusCard({
  country,
}: {
  readonly country: CountryT;
}) {
  const [currency] = useCurrency();
  const session = useSession();

  const planTarget = paths.plans.getHref({ createSlug: country.slug });
  const startPlanHref =
    session.tag === "Authenticated"
      ? planTarget
      : paths.auth.login.getHref(planTarget);

  return (
    <Card.Root variant="muted" className="p-4">
      <Eyebrow>Destination Focus</Eyebrow>

      <div className="mt-3 flex items-center gap-3">
        <Flag code={country.code} label={country.name} size="lg" />
        <div className="min-w-0">
          <Wouter.Link
            href={paths.explore.destination.getHref(country.slug)}
            className="block truncate text-sm font-semibold text-brand-text hover:text-brand-primary"
          >
            {country.name}
          </Wouter.Link>
          <p className="font-roboto-mono text-[10px] text-brand-text-light">
            From {formatFromUsd(country.expenditure.single, currency, "Exact")}
            /mo single
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-brand-base/15 pt-3.5">
        <Wouter.Link
          href={paths.explore.destination.getHref(country.slug)}
          className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          Country guide
        </Wouter.Link>
        <Wouter.Link
          href={startPlanHref}
          className={`${buttonVariants({ variant: "primary", size: "sm" })} ml-auto`}
        >
          <Lucide.Plus className="size-3.5" />
          Start plan
        </Wouter.Link>
      </div>
    </Card.Root>
  );
}

function SpecialistContactSidebar({
  specialist,
  country,
}: {
  readonly specialist: SpecialistT;
  readonly country: CountryT | undefined;
}) {
  return (
    <aside className="flex flex-col gap-5">
      <SpecialistContactDetailsCard specialist={specialist} />
      {country !== undefined && (
        <SpecialistDestinationFocusCard country={country} />
      )}
    </aside>
  );
}

function SpecialistHeroHeading({
  specialist,
  country,
}: {
  readonly specialist: SpecialistT;
  readonly country: CountryT | undefined;
}) {
  return (
    <div className="flex min-w-0 items-start gap-4">
      <div className="relative hidden size-16 shrink-0 overflow-hidden border border-brand-base/20 bg-white p-2 sm:block">
        <img
          src={specialist.logo}
          alt={`${specialist.name} logo`}
          className="size-full object-contain object-center"
        />
      </div>

      <PageHeader.Heading>
        <div className="flex flex-wrap items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          {country !== undefined && (
            <>
              <Wouter.Link
                href={paths.explore.destination.getHref(country.slug)}
                className="inline-flex items-center gap-1.5 text-brand-primary hover:underline"
              >
                <Flag code={country.code} label={country.name} size="xs" />
                <span>{country.name}</span>
              </Wouter.Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span>{specialist.location}</span>
        </div>

        <PageHeader.Title className="mt-2">{specialist.name}</PageHeader.Title>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {specialist.tags.map((tag) => (
            <Badge key={tag} variant="tag">
              {tag}
            </Badge>
          ))}
        </div>
      </PageHeader.Heading>
    </div>
  );
}

function SpecialistHeroActions({
  specialist,
}: {
  readonly specialist: SpecialistT;
}) {
  const { status: shareStatus, copyUrl } = useShareLink();

  return (
    <PageHeader.Actions>
      <a
        href={specialist.url}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ variant: "primary", size: "md" })}
      >
        <span>Visit website</span>
        <Lucide.ArrowUpRight className="size-3.5" />
      </a>

      <SaveActionButton itemId={specialist.id} kind="Specialist" size="md" />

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

function SpecialistRelatedResourcesSection({
  resources,
}: {
  readonly resources: readonly ResourceT[];
}) {
  return (
    <section className="mt-14 border-t border-dashed border-brand-base/30 pt-10">
      <Eyebrow>Reviews & Publications</Eyebrow>
      <SectionTitle className="mt-1">Useful Resources</SectionTitle>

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

function SpecialistSimilarSection({
  specialists,
}: {
  readonly specialists: readonly SpecialistT[];
}) {
  return (
    <section className="mt-14 border-t border-dashed border-brand-base/30 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Same Destination</Eyebrow>
          <SectionTitle className="mt-1">Similar Specialists</SectionTitle>
        </div>
        <Wouter.Link
          href={paths.explore.specialists.getHref()}
          className="inline-flex items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          All specialists
          <Lucide.ArrowRight className="size-3.5" />
        </Wouter.Link>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {specialists.map((item) => (
          <li key={item.id}>
            <ExploreSpecialistCard specialist={item} hasCountryBadge={false} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpecialistOverviewColumn({
  specialist,
}: {
  readonly specialist: SpecialistT;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-10">
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-brand-base/20 bg-brand-surface">
        <img
          src={specialist.coverImage}
          alt={`${specialist.name} cover`}
          className="size-full object-cover object-center"
        />
      </div>

      <div className="flex flex-col gap-8">
        {specialist.overview.contents.map((section) => (
          <section key={section.title}>
            <h2 className="text-base font-semibold tracking-tight text-brand-text sm:text-lg">
              {section.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-brand-text-muted">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

function SpecialistDetailBody({
  specialist,
}: {
  readonly specialist: SpecialistT;
}) {
  const [, navigate] = Wouter.useLocation();

  const country = Option.getOrUndefined(findCountryBySlug(specialist.country));
  const relatedResources = React.useMemo(
    () => findResourcesForTargetId(specialist.id),
    [specialist.id],
  );
  const relatedSpecialists = React.useMemo(
    () =>
      findSpecialistsForCountrySlug(specialist.country).filter(
        (item) => item.id !== specialist.id,
      ),
    [specialist.country, specialist.id],
  );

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
          label: "Specialists",
          onClick() {
            navigate(paths.explore.specialists.getHref());
          },
        },
        { label: specialist.name },
      ]}
      isWide
    >
      <PageHeader.Root className="lg:flex-row lg:items-end lg:justify-between">
        <SpecialistHeroHeading specialist={specialist} country={country} />
        <SpecialistHeroActions specialist={specialist} />
      </PageHeader.Root>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <SpecialistOverviewColumn specialist={specialist} />
        <SpecialistContactSidebar specialist={specialist} country={country} />
      </div>

      {relatedResources.length > 0 && (
        <SpecialistRelatedResourcesSection resources={relatedResources} />
      )}

      {relatedSpecialists.length > 0 && (
        <SpecialistSimilarSection specialists={relatedSpecialists} />
      )}
    </AppFrame>
  );
}

export function SpecialistDetailView({ slug }: { readonly slug: string }) {
  const [, navigate] = Wouter.useLocation();

  return Result.match(getSpecialistBySlugResult(slug), {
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
            label: "Specialists",
            onClick() {
              navigate(paths.explore.specialists.getHref());
            },
          },
          { label: "Not found" },
        ]}
      >
        <EmptyState.Root>
          <EmptyState.Title>Specialist not found</EmptyState.Title>
          <EmptyState.Description>
            We could not find a specialist profile matching &ldquo;{slug}&rdquo;.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Wouter.Link
              href={paths.explore.specialists.getHref()}
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Browse specialists
            </Wouter.Link>
          </EmptyState.Actions>
        </EmptyState.Root>
      </AppFrame>
    ),
    onSuccess: (specialist) => <SpecialistDetailBody specialist={specialist} />,
  });
}
