import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { ExploreResourceCard } from "../../components/resource-card";
import { ExploreSpecialistCard } from "../../components/specialist-card";
import { AppFrame } from "#/components/app-frame";
import { useCurrency } from "#/contexts/currency";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import RESOURCES from "#/data/resources.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import { useToggleSave } from "#/hooks";
import type { CountryT } from "#/types/country";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import { formatFromUsd } from "#/utils/currency";

export function SpecialistDetail() {
  const parameters = Wouter.useParams();
  const slug = parameters["specialist"] ?? parameters["slug"];
  const [, setLocation] = Wouter.useLocation();

  const specialist = React.useMemo(
    () =>
      (SPECIALISTS as readonly SpecialistT[]).find(
        (item) => item.slug === slug,
      ),
    [slug],
  );

  if (specialist === undefined) {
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
          {
            label: "Specialists",
            onClick() {
              setLocation("/explore/specialists");
            },
          },
          { label: "Not found" },
        ]}
      >
        <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center">
          <p className="text-base font-medium text-brand-text">
            Specialist not found
          </p>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
            We could not find a specialist profile matching &ldquo;{slug ?? ""}
            &rdquo;.
          </p>
          <Wouter.Link
            href="/explore/specialists"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Browse specialists
          </Wouter.Link>
        </div>
      </AppFrame>
    );
  }

  return <SpecialistDetailContent specialist={specialist} />;
}

function SpecialistDetailContent({
  specialist,
}: {
  readonly specialist: SpecialistT;
}) {
  const [, setLocation] = Wouter.useLocation();
  const [currency] = useCurrency();
  const session = useSession();
  const [isCopied, setIsCopied] = React.useState(false);

  const country = React.useMemo(
    () =>
      (COUNTRIES as readonly CountryT[]).find(
        (item) => item.slug === specialist.country,
      ),
    [specialist.country],
  );

  const relatedResources = React.useMemo(
    () =>
      (RESOURCES as readonly ResourceT[]).filter(
        (resource) => resource.target.id === specialist.id,
      ),
    [specialist.id],
  );

  const relatedSpecialists = React.useMemo(
    () =>
      (SPECIALISTS as readonly SpecialistT[]).filter(
        (item) =>
          item.id !== specialist.id && item.country === specialist.country,
      ),
    [specialist.id, specialist.country],
  );

  const startPlanHref =
    country === undefined
      ? "/plans"
      : session.tag === "Authenticated"
        ? `/plans?create=${country.slug}`
        : `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`;

  function handleShare() {
    if (navigator.clipboard === undefined) {
      return;
    }

    navigator.clipboard
      .writeText(globalThis.location.href)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => {
          setIsCopied(false);
        }, 2000);
      })
      .catch(() => undefined);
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
        {
          label: "Specialists",
          onClick() {
            setLocation("/explore/specialists");
          },
        },
        { label: specialist.name },
      ]}
      wide
    >
      {/* Header */}
      <header className="flex flex-col gap-5 border-b border-dashed border-brand-base/30 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="relative hidden size-16 shrink-0 overflow-hidden border border-brand-base/20 bg-white p-2 sm:block">
            <img
              src={specialist.logo}
              alt={`${specialist.name} logo`}
              className="size-full object-contain object-center"
            />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              {country !== undefined && (
                <>
                  <Wouter.Link
                    href={`/explore/destinations/${country.slug}`}
                    className="inline-flex items-center gap-1.5 text-brand-primary hover:underline"
                  >
                    <img
                      src={`https://flagcdn.com/${country.code}.svg`}
                      alt={country.name}
                      className="size-3.5 rounded-full object-cover"
                    />
                    <span>{country.name}</span>
                  </Wouter.Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
              <span>{specialist.location}</span>
            </div>

            <h1 className="mt-2 text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              {specialist.name}
            </h1>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {specialist.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-brand-base/15 bg-brand-surface/70 px-2 py-0.5 font-roboto-mono text-[10px] text-brand-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={specialist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <span>Visit website</span>
            <Lucide.ArrowUpRight className="size-3.5" />
          </a>

          <SaveSpecialistAction id={specialist.id} />

          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy link"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text-muted transition-colors hover:border-brand-base/50 hover:text-brand-text"
          >
            {isCopied ? (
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
          </button>
        </div>
      </header>

      {/* Main 2-column split */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        {/* Editorial Column */}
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

        {/* Contact & Context Sidebar */}
        <aside className="flex flex-col gap-5">
          {/* Contact details dashed grid */}
          <section className="border border-brand-base/20 bg-brand-surface-light">
            <div className="border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3">
              <h2 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text uppercase">
                Contact & Details
              </h2>
            </div>

            <dl className="divide-y divide-dashed divide-brand-base/25 px-4">
              <div className="py-3">
                <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                  Location
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 text-xs text-brand-text">
                  <Lucide.MapPin className="size-3.5 shrink-0 stroke-brand-text-light" />
                  <span>{specialist.location}</span>
                </dd>
              </div>

              <div className="py-3">
                <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                  Telephone
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${specialist.telephone}`}
                    className="inline-flex items-center gap-1.5 font-roboto-mono text-xs text-brand-text underline-offset-4 hover:text-brand-primary hover:underline"
                  >
                    <Lucide.Phone className="size-3.5 shrink-0 stroke-brand-text-light" />
                    <span>{specialist.telephone}</span>
                  </a>
                </dd>
              </div>

              <div className="py-3">
                <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                  Website
                </dt>
                <dd className="mt-1">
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
                </dd>
              </div>

              <div className="py-3">
                <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                  Languages
                </dt>
                <dd className="mt-1 font-roboto-mono text-xs text-brand-text">
                  {specialist.languages.join(" · ")}
                </dd>
              </div>
            </dl>
          </section>

          {/* Associated destination card */}
          {country !== undefined && (
            <section className="border border-brand-base/20 bg-brand-surface/50 p-4">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Destination Focus
              </span>

              <div className="mt-3 flex items-center gap-3">
                <img
                  src={`https://flagcdn.com/${country.code}.svg`}
                  alt={country.name}
                  className="size-7 shrink-0 rounded-full border border-brand-base/25 object-cover"
                />
                <div className="min-w-0">
                  <Wouter.Link
                    href={`/explore/destinations/${country.slug}`}
                    className="block truncate text-sm font-semibold text-brand-text hover:text-brand-primary"
                  >
                    {country.name}
                  </Wouter.Link>
                  <p className="font-roboto-mono text-[10px] text-brand-text-light">
                    From{" "}
                    {formatFromUsd(country.expenditure.single, currency, "Exact")}
                    /mo single
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-brand-base/15 pt-3.5">
                <Wouter.Link
                  href={`/explore/destinations/${country.slug}`}
                  className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
                >
                  Country guide
                </Wouter.Link>
                <Wouter.Link
                  href={startPlanHref}
                  className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-3.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
                >
                  <Lucide.Plus className="size-3.5" />
                  Start plan
                </Wouter.Link>
              </div>
            </section>
          )}
        </aside>
      </div>

      {/* Resources */}
      {relatedResources.length > 0 && (
        <section className="mt-14 border-t border-dashed border-brand-base/30 pt-10">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Reviews & Publications
            </span>
            <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
              Useful Resources
            </h2>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedResources.map((resource) => (
              <li key={resource.id}>
                <ExploreResourceCard resource={resource} allowVideoEmbed />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related Specialists */}
      {relatedSpecialists.length > 0 && (
        <section className="mt-14 border-t border-dashed border-brand-base/30 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Same Destination
              </span>
              <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
                Similar Specialists
              </h2>
            </div>

            <Wouter.Link
              href="/explore/specialists"
              className="inline-flex items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
            >
              All specialists
              <Lucide.ArrowRight className="size-3.5" />
            </Wouter.Link>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedSpecialists.map((item) => (
              <li key={item.id}>
                <ExploreSpecialistCard
                  specialist={item}
                  showCountryBadge={false}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </AppFrame>
  );
}

function SaveSpecialistAction({ id }: { readonly id: string }) {
  const [isSaved, isLoading, toggle] = useToggleSave(id, "Specialist");

  if (isLoading) {
    return (
      <button
        disabled
        type="button"
        aria-label="Updating bookmark"
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-xs text-brand-text-muted"
      >
        <Lucide.LoaderCircle className="size-3.5 animate-spin" />
        <span>Saving</span>
      </button>
    );
  }

  if (isSaved === undefined) {
    return undefined;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 font-roboto-mono text-xs transition-colors ${
        isSaved
          ? "border-brand-accent bg-brand-accent text-white"
          : "border-brand-base/25 bg-brand-surface-light text-brand-text hover:border-brand-accent hover:text-brand-accent"
      }`}
    >
      <Lucide.Bookmark
        className={`size-3.5 ${isSaved ? "fill-current" : ""}`}
      />
      <span>{isSaved ? "Saved" : "Save"}</span>
    </button>
  );
}
