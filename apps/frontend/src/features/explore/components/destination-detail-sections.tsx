import * as Lucide from "lucide-react";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { DestinationRatingsRadar } from "#/features/explore/components/destination-ratings-radar";
import type { CountryT, RatingKey } from "#/types/country";

const RATING_MATRIX_ITEMS: ReadonlyArray<{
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

function DestinationRatingsMatrix({
  country,
}: {
  readonly country: CountryT;
}) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[240px_1fr] md:items-center">
      <div className="border border-brand-base/20 bg-brand-surface/35 p-3">
        <DestinationRatingsRadar country={country} />
      </div>

      <MetricGrid.Root className="grid-cols-2">
        {RATING_MATRIX_ITEMS.map((item, index) => {
          const rating = country.ratings[item.key];
          return (
            <MetricGrid.Cell
              key={item.key}
              className={`flex items-center justify-between gap-2 ${index % 2 === 1 ? "" : "border-r"} ${index >= RATING_MATRIX_ITEMS.length - 2 ? "" : "border-b"}`}
            >
              <div className="min-w-0">
                <MetricGrid.Label className="text-[10px]">
                  {item.label}
                </MetricGrid.Label>
                <dd className="mt-0.5 truncate text-xs text-brand-text-muted">
                  {rating?.label ?? "—"}
                </dd>
              </div>
              <span className="shrink-0 font-roboto-mono text-sm font-semibold text-brand-text">
                {rating?.grade ?? "—"}
              </span>
            </MetricGrid.Cell>
          );
        })}
      </MetricGrid.Root>
    </div>
  );
}

export function DestinationOverviewSection({
  country,
}: {
  readonly country: CountryT;
}) {
  const quickFacts: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
  }> = [
    { label: "Climate", value: country.climate },
    { label: "English Usage", value: country.englishUsage },
    { label: "Expat Community", value: country.retirementCommunity },
    {
      label: "Life Expectancy",
      value: `${String(country.lifeExpectancy)} yrs`,
    },
    { label: "Density", value: country.populationDensity },
    {
      label:
        country.averageTemperature === undefined
          ? "Official Languages"
          : "Avg Temperature",
      value:
        country.averageTemperature === undefined
          ? (country.languages?.official.join(", ") ?? "—")
          : `${String(country.averageTemperature)}°C`,
    },
  ];

  return (
    <section id="overview" className="scroll-mt-8">
      <Eyebrow>Overview</Eyebrow>
      <SectionTitle className="mt-1">Retiring in {country.name}</SectionTitle>
      <p className="mt-3 text-sm leading-relaxed text-brand-text-muted">
        {country.description}
      </p>

      <MetricGrid.Root className="mt-6 grid-cols-2 sm:grid-cols-3">
        {quickFacts.map((fact, index) => (
          <MetricGrid.Cell
            key={fact.label}
            className={`px-3.5 py-3 ${index % 2 === 1 ? "" : "border-r"} ${index % 3 === 2 ? "sm:border-r-0" : "sm:border-r"} ${index >= 4 ? "" : "border-b"} ${index >= 3 ? "sm:border-b-0" : "sm:border-b"}`}
          >
            <MetricGrid.Label>{fact.label}</MetricGrid.Label>
            <MetricGrid.Value className="mt-1">{fact.value}</MetricGrid.Value>
          </MetricGrid.Cell>
        ))}
      </MetricGrid.Root>

      <DestinationRatingsMatrix country={country} />
    </section>
  );
}

export function DestinationProsConsSection({
  country,
}: {
  readonly country: CountryT;
}) {
  return (
    <section
      id="pros-cons"
      className="scroll-mt-8 border-t border-brand-base/15 pt-10"
    >
      <Eyebrow>Trade-offs</Eyebrow>
      <SectionTitle className="mt-1">Pros & Cons</SectionTitle>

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
  );
}

function DestinationVisasList({
  visas,
}: {
  readonly visas: NonNullable<CountryT["visas"]>;
}) {
  return (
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
          {visa.requirements !== undefined && visa.requirements.length > 0 && (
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
  );
}

function DestinationTaxRatesGrid({
  taxRates,
}: {
  readonly taxRates: NonNullable<CountryT["taxRates"]>;
}) {
  const taxCells = [
    { label: "Personal Income", value: taxRates.personalIncomeTax },
    { label: "Capital Gains", value: taxRates.capitalGainsTax },
    { label: "Property Tax", value: taxRates.propertyTax },
    { label: "VAT / Sales", value: taxRates.vat },
  ];

  return (
    <div className="mt-6">
      <Eyebrow className="text-[11px] font-medium">Tax Rates</Eyebrow>
      <MetricGrid.Root className="mt-3 grid-cols-1 sm:grid-cols-2">
        {taxCells.map((cell) => (
          <MetricGrid.Cell
            key={cell.label}
            className="border-b px-3.5 last:border-b-0 sm:odd:border-r"
          >
            <MetricGrid.Label>{cell.label}</MetricGrid.Label>
            <MetricGrid.Value className="mt-1">
              {cell.value ?? "—"}
            </MetricGrid.Value>
          </MetricGrid.Cell>
        ))}
      </MetricGrid.Root>
      {taxRates.description !== undefined && (
        <p className="mt-3 text-xs leading-relaxed text-brand-text-muted">
          {taxRates.description}
        </p>
      )}
    </div>
  );
}

export function DestinationVisasTaxSection({
  country,
}: {
  readonly country: CountryT;
}) {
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
      <Eyebrow>Residency & Fiscal Rules</Eyebrow>
      <SectionTitle className="mt-1">Visas & Tax Overview</SectionTitle>

      {visas.length > 0 && <DestinationVisasList visas={visas} />}
      {taxRates !== undefined && (
        <DestinationTaxRatesGrid taxRates={taxRates} />
      )}
    </section>
  );
}

export function DestinationCitiesSection({
  country,
}: {
  readonly country: CountryT;
}) {
  const mapsApiKey = "AIzaSyBrz6B9dpe6eDvFL1u60FTogOeqOknozYU";
  const encodedQuery = encodeURIComponent(
    `${country.name}, ${country.region}`,
  );
  const mapsUrl = `https://www.google.com/maps/embed/v1/place?key=${mapsApiKey}&q=${encodedQuery}`;

  return (
    <section
      id="cities"
      className="scroll-mt-8 border-t border-brand-base/15 pt-10"
    >
      <Eyebrow>Locations</Eyebrow>
      <SectionTitle className="mt-1">Popular Retirement Cities</SectionTitle>

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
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
  );
}
