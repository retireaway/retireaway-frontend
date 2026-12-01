import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { ExploreResourceCard } from "../../components/resource-card";
import { ExploreSpecialistCard } from "../../components/specialist-card";
import { DestinationCostSidebar } from "./cost-sidebar";
import { DestinationRatingsRadar } from "./ratings-radar";
import { AppFrame } from "#/components/app-frame";
import { useCompare } from "#/contexts/compare";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import RESOURCES from "#/data/resources.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import { useToggleSave } from "#/hooks";
import type { CountryT, RatingKey } from "#/types/country";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";

const RATING_LABELS: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "affordability", label: "Affordability" },
  { key: "healthcareQuality", label: "Healthcare" },
  { key: "healthcareCost", label: "Health Cost" },
  { key: "personalSafety", label: "Safety" },
  { key: "politicalStability", label: "Stability" },
  { key: "visaEase", label: "Visa Ease" },
  { key: "taxEnvironment", label: "Tax" },
  { key: "infrastructure", label: "Infrastructure" },
  { key: "weatherComfort", label: "Weather" },
  { key: "economy", label: "Economy" },
];

export function DestinationDetail() {
  const { country: slug } = Wouter.useParams();
  const [, setLocation] = Wouter.useLocation();

  const country = React.useMemo(
    () => (COUNTRIES as readonly CountryT[]).find((item) => item.slug === slug),
    [slug],
  );

  if (country === undefined) {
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
            label: "Destinations",
            onClick() {
              setLocation("/explore/destinations");
            },
          },
          { label: "Not found" },
        ]}
      >
        <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center">
          <p className="text-base font-medium text-brand-text">
            Destination not found
          </p>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
            We could not find a retirement guide matching &ldquo;{slug ?? ""}
            &rdquo;.
          </p>
          <Wouter.Link
            href="/explore/destinations"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Browse destinations
          </Wouter.Link>
        </div>
      </AppFrame>
    );
  }

  return <DestinationDetailContent country={country} />;
}

function DestinationDetailContent({ country }: { readonly country: CountryT }) {
  const [, setLocation] = Wouter.useLocation();
  const compare = useCompare();
  const session = useSession();
  const [isCopied, setIsCopied] = React.useState(false);

  const isSelected = compare.isCountrySelected(country.id);
  const startPlanHref =
    session.tag === "Authenticated"
      ? `/plans?create=${country.slug}`
      : `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`;

  const relatedSpecialists = React.useMemo(
    () =>
      (SPECIALISTS as readonly SpecialistT[]).filter(
        (specialist) => specialist.country === country.slug,
      ),
    [country.slug],
  );

  const relatedResources = React.useMemo(
    () =>
      (RESOURCES as readonly ResourceT[])
        .filter((resource) => resource.target.id === country.id)
        .toSorted((itemA, itemB) => {
          if (itemA.platform === "YouTube" && itemB.platform !== "YouTube") {
            return -1;
          }

          if (itemB.platform === "YouTube" && itemA.platform !== "YouTube") {
            return 1;
          }

          if (
            itemA.platform === "International Living" &&
            itemB.platform !== "International Living"
          ) {
            return -1;
          }

          if (
            itemB.platform === "International Living" &&
            itemA.platform !== "International Living"
          ) {
            return 1;
          }

          return 0;
        }),
    [country.id],
  );

  const hasVisas = country.visas !== undefined && country.visas.length > 0;
  const hasTaxRates = country.taxRates !== undefined;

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

  const anchorLinks: Array<{ readonly href: string; readonly label: string }> =
    [
      { href: "#overview", label: "Overview" },
      { href: "#pros-cons", label: "Pros & Cons" },
      ...(hasVisas || hasTaxRates
        ? [{ href: "#visas-tax", label: "Visas & Tax" }]
        : []),
      { href: "#cities", label: "Cities" },
      ...(relatedSpecialists.length > 0
        ? [{ href: "#specialists", label: "Specialists" }]
        : []),
      ...(relatedResources.length > 0
        ? [{ href: "#resources", label: "Resources" }]
        : []),
    ];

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
          label: "Destinations",
          onClick() {
            setLocation("/explore/destinations");
          },
        },
        { label: country.name },
      ]}
      wide
    >
      {/* Hero Header */}
      <header className="flex flex-col gap-5 border-b border-dashed border-brand-base/30 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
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
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`Flag of ${country.name}`}
              className="size-8 shrink-0 rounded-full border border-brand-base/25 bg-brand-surface object-cover"
            />
            <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              {country.name}
            </h1>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {country.tags.map((tag) => (
              <span
                key={tag}
                className="border border-brand-base/15 bg-brand-surface/70 px-2 py-0.5 font-roboto-mono text-[10px] text-brand-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action controls */}
        <div className="flex flex-wrap items-center gap-2">
          <Wouter.Link
            href={startPlanHref}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.Plus className="size-3.5" />
            Start plan
          </Wouter.Link>

          <button
            type="button"
            onClick={() => {
              compare.toggleCountry(country);
            }}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 font-roboto-mono text-xs transition-colors ${
              isSelected
                ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                : "border-brand-base/25 bg-brand-surface-light text-brand-text hover:border-brand-primary hover:text-brand-primary"
            }`}
          >
            <Lucide.GitCompareArrows className="size-3.5" />
            <span>{isSelected ? "Comparing" : "Compare"}</span>
          </button>

          <SaveCountryAction id={country.id} />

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

      {/* Section jump navigation */}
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

      {/* Main 2-column content + sticky cost/matchmaker rail */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        {/* Primary Editorial Column */}
        <div className="flex min-w-0 flex-col gap-12">
          {/* Editorial hero photo */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-brand-base/20 bg-brand-surface">
            <img
              src={`/images/countries/${country.slug}/${country.slug}.webp`}
              alt={country.name}
              className="size-full object-cover object-center"
            />
          </div>

          {/* Overview & Ratings */}
          <section id="overview" className="scroll-mt-8">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Overview
            </span>
            <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
              Retiring in {country.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-brand-text-muted">
              {country.description}
            </p>

            {/* Quick facts dashed grid */}
            <dl className="mt-6 grid grid-cols-2 border border-dashed border-brand-base/30 sm:grid-cols-3">
              <FactCell label="Climate" value={country.climate} index={0} />
              <FactCell
                label="English Usage"
                value={country.englishUsage}
                index={1}
              />
              <FactCell
                label="Expat Community"
                value={country.retirementCommunity}
                index={2}
              />
              <FactCell
                label="Life Expectancy"
                value={`${String(country.lifeExpectancy)} yrs`}
                index={3}
              />
              <FactCell
                label="Density"
                value={country.populationDensity}
                index={4}
              />
              <FactCell
                label={
                  country.averageTemperature === undefined
                    ? "Official Languages"
                    : "Avg Temperature"
                }
                value={
                  country.averageTemperature === undefined
                    ? (country.languages?.official.join(", ") ?? "—")
                    : `${String(country.averageTemperature)}°C`
                }
                index={5}
              />
            </dl>

            {/* Ratings Radar + Full 10-metric Ratings Matrix */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[240px_1fr] md:items-center">
              <div className="border border-brand-base/20 bg-brand-surface/35 p-3">
                <DestinationRatingsRadar country={country} />
              </div>

              <dl className="grid grid-cols-2 border border-dashed border-brand-base/30">
                {RATING_LABELS.map((item, index) => {
                  const rating = country.ratings[item.key];
                  const isRightColumn = index % 2 === 1;
                  const isLastRow = index >= RATING_LABELS.length - 2;
                  return (
                    <div
                      key={item.key}
                      className={`flex items-center justify-between gap-2 border-dashed border-brand-base/25 px-3 py-2.5 ${
                        isRightColumn ? "" : "border-r"
                      } ${isLastRow ? "" : "border-b"}`}
                    >
                      <div className="min-w-0">
                        <dt className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 truncate text-xs text-brand-text-muted">
                          {rating?.label ?? "—"}
                        </dd>
                      </div>
                      <span className="shrink-0 font-roboto-mono text-sm font-semibold text-brand-text">
                        {rating?.grade ?? "—"}
                      </span>
                    </div>
                  );
                })}
              </dl>
            </div>
          </section>

          {/* Mobile cost sidebar placement */}
          <div className="lg:hidden">
            <DestinationCostSidebar country={country} />
          </div>

          {/* Pros & Cons */}
          <section
            id="pros-cons"
            className="scroll-mt-8 border-t border-brand-base/15 pt-10"
          >
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Trade-offs
            </span>
            <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
              Pros & Cons
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="border border-brand-base/20 bg-brand-surface-light p-5">
                <h3 className="flex items-center gap-2 font-roboto-mono text-[11px] font-medium tracking-wider text-brand-primary uppercase">
                  <Lucide.CircleCheck className="size-4" />
                  Key Strengths
                </h3>
                <ul className="mt-4 flex flex-col gap-4">
                  {country.pros.map((pro) => (
                    <li key={pro.title}>
                      <p className="text-sm font-medium text-brand-text">
                        {pro.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                        {pro.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-brand-base/20 bg-brand-surface-light p-5">
                <h3 className="flex items-center gap-2 font-roboto-mono text-[11px] font-medium tracking-wider text-brand-accent uppercase">
                  <Lucide.AlertCircle className="size-4" />
                  Considerations
                </h3>
                <ul className="mt-4 flex flex-col gap-4">
                  {country.cons.map((con) => (
                    <li key={con.title}>
                      <p className="text-sm font-medium text-brand-text">
                        {con.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                        {con.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Visas & Tax Environment */}
          <VisasAndTaxSection country={country} />

          {/* Top Cities & Map */}
          <section
            id="cities"
            className="scroll-mt-8 border-t border-brand-base/15 pt-10"
          >
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Locations
            </span>
            <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
              Popular Retirement Cities
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
              <LocationMap country={country} />

              <ul className="divide-y divide-brand-base/15 border-y border-brand-base/15">
                {country.cities.map((city) => (
                  <li key={city.name} className="py-4 first:pt-3 last:pb-3">
                    <p className="text-sm font-semibold text-brand-text">
                      {city.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
                      {city.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Sticky Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <DestinationCostSidebar country={country} />
          </div>
        </aside>
      </div>

      {/* Related Specialists */}
      {relatedSpecialists.length > 0 && (
        <section
          id="specialists"
          className="mt-14 scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Local Experts
              </span>
              <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
                Specialists in {country.name}
              </h2>
            </div>

            <Wouter.Link
              href={`/explore/specialists?country=${country.slug}`}
              className="inline-flex items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
            >
              View in specialists directory
              <Lucide.ArrowRight className="size-3.5" />
            </Wouter.Link>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedSpecialists.map((specialist) => (
              <li key={specialist.id}>
                <ExploreSpecialistCard
                  specialist={specialist}
                  showCountryBadge={false}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related Resources */}
      {relatedResources.length > 0 && (
        <section
          id="resources"
          className="mt-14 scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
        >
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Research & Media
            </span>
            <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
              Useful Resources & Reviews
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
    </AppFrame>
  );
}

function VisasAndTaxSection({ country }: { readonly country: CountryT }) {
  const visas = country.visas ?? [];
  const { taxRates } = country;

  if (visas.length === 0 && taxRates === undefined) {
    return undefined;
  }

  return (
    <section
      id="visas-tax"
      className="scroll-mt-8 border-t border-brand-base/15 pt-10"
    >
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        Residency & Fiscal Rules
      </span>
      <h2 className="mt-1 text-lg font-medium tracking-tight text-brand-text sm:text-xl">
        Visas & Tax Overview
      </h2>

      {visas.length > 0 && (
        <div className="mt-5 flex flex-col gap-3">
          {visas.map((visa) => (
            <article
              key={visa.name}
              className="border border-brand-base/20 bg-brand-surface-light p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-brand-text">
                  {visa.name}
                </h3>
                <span className="font-roboto-mono text-[10px] text-brand-primary">
                  {visa.duration}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-brand-text-muted">
                {visa.description}
              </p>
              {visa.requirements !== undefined &&
                visa.requirements.length > 0 && (
                  <ul className="mt-2.5 flex flex-col gap-1 border-t border-brand-base/15 pt-2.5">
                    {visa.requirements.map((requirement) => (
                      <li
                        key={requirement}
                        className="flex items-start gap-2 text-xs text-brand-text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-base/50"
                        />
                        <span>{requirement}</span>
                      </li>
                    ))}
                  </ul>
                )}
            </article>
          ))}
        </div>
      )}

      {taxRates !== undefined && (
        <div className="mt-6">
          <h3 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text-light uppercase">
            Tax Rates
          </h3>
          <dl className="mt-3 grid grid-cols-1 border border-dashed border-brand-base/30 sm:grid-cols-2">
            <TaxCell
              label="Personal Income"
              value={taxRates.personalIncomeTax}
            />
            <TaxCell label="Capital Gains" value={taxRates.capitalGainsTax} />
            <TaxCell label="Property Tax" value={taxRates.propertyTax} />
            <TaxCell label="VAT / Sales" value={taxRates.vat} />
          </dl>
          {taxRates.description !== undefined && (
            <p className="mt-3 text-xs leading-relaxed text-brand-text-muted">
              {taxRates.description}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

function FactCell({
  label,
  value,
  index,
}: {
  readonly label: string;
  readonly value: string;
  readonly index: number;
}) {
  const isMobileRight = index % 2 === 1;
  const isDesktopRight = index % 3 === 2;
  const isMobileBottom = index >= 4;
  const isDesktopBottom = index >= 3;

  return (
    <div
      className={`border-dashed border-brand-base/25 px-3.5 py-3 ${
        isMobileRight ? "" : "border-r"
      } ${isDesktopRight ? "sm:border-r-0" : "sm:border-r"} ${
        isMobileBottom ? "" : "border-b"
      } ${isDesktopBottom ? "sm:border-b-0" : "sm:border-b"}`}
    >
      <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
        {label}
      </dt>
      <dd className="mt-1 font-roboto-mono text-xs font-medium text-brand-text">
        {value}
      </dd>
    </div>
  );
}

function TaxCell({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string | undefined;
}) {
  return (
    <div className="border-b border-dashed border-brand-base/25 px-3.5 py-2.5 last:border-b-0 sm:odd:border-r">
      <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
        {label}
      </dt>
      <dd className="mt-1 font-roboto-mono text-xs font-medium text-brand-text">
        {value ?? "—"}
      </dd>
    </div>
  );
}

function LocationMap({ country }: { readonly country: CountryT }) {
  const apiKey = "AIzaSyBrz6B9dpe6eDvFL1u60FTogOeqOknozYU";
  const encodedAddress = encodeURIComponent(
    `${country.name}, ${country.region}`,
  );
  const mapsUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}`;

  return (
    <div className="overflow-hidden border border-brand-base/20 bg-brand-surface">
      <iframe
        // eslint-disable-next-line @eslint-react/dom-no-unsafe-iframe-sandbox
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        src={mapsUrl}
        title={`Map of ${country.name}`}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-64 w-full border-0 md:h-full md:min-h-64"
      />
    </div>
  );
}

function SaveCountryAction({ id }: { readonly id: string }) {
  const [isSaved, isLoading, toggle] = useToggleSave(id, "Country");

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
