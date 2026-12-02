import { gradeToScore } from "./compare-radar";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import type { CountryT, RatingKey } from "#/types/country";

const LIVABILITY_METRICS: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "healthcareQuality", label: "Healthcare Quality" },
  { key: "healthcareCost", label: "Healthcare Cost" },
  { key: "personalSafety", label: "Personal Safety" },
  { key: "politicalStability", label: "Political Stability" },
  { key: "infrastructure", label: "Infrastructure" },
];

const VALUE_ACCESS_METRICS: ReadonlyArray<{
  readonly key: RatingKey;
  readonly label: string;
}> = [
  { key: "affordability", label: "Affordability" },
  { key: "taxEnvironment", label: "Tax Environment" },
  { key: "visaEase", label: "Visa Ease" },
  { key: "weatherComfort", label: "Weather Comfort" },
  { key: "economy", label: "Economy" },
];

function RatingCellBox({
  countryName,
  label,
  grade,
  isLeading,
  isPrimaryTone,
}: {
  readonly countryName: string;
  readonly label: string | undefined;
  readonly grade: string | undefined;
  readonly isLeading: boolean;
  readonly isPrimaryTone: boolean;
}) {
  const containerTone = isLeading
    ? isPrimaryTone
      ? "border-brand-primary/40 bg-brand-primary/5"
      : "border-brand-accent/40 bg-brand-accent/5"
    : "border-brand-base/15 bg-brand-surface/30";

  const gradeTone = isLeading
    ? isPrimaryTone
      ? "text-brand-primary"
      : "text-brand-accent"
    : "text-brand-text";

  return (
    <div
      className={`flex items-center justify-between gap-2 border px-2.5 py-2 ${containerTone}`}
    >
      <div className="min-w-0">
        <span className="block truncate font-roboto-mono text-[10px] text-brand-text-light">
          {countryName}
        </span>
        <span className="block truncate text-xs text-brand-text-muted">
          {label ?? "—"}
        </span>
      </div>
      <span className={`shrink-0 font-roboto-mono text-sm font-semibold ${gradeTone}`}>
        {grade ?? "—"}
      </span>
    </div>
  );
}

function RatingGroupCard({
  title,
  metrics,
  left,
  right,
}: {
  readonly title: string;
  readonly metrics: ReadonlyArray<{
    readonly key: RatingKey;
    readonly label: string;
  }>;
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  return (
    <div className="border border-brand-base/20 bg-brand-surface-light">
      <div className="border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3">
        <h3 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text uppercase">
          {title}
        </h3>
      </div>

      <div className="divide-y divide-dashed divide-brand-base/25">
        {metrics.map((metric) => {
          const leftRating = left.ratings[metric.key];
          const rightRating = right.ratings[metric.key];
          const leftPoints = gradeToScore(leftRating?.grade);
          const rightPoints = gradeToScore(rightRating?.grade);

          return (
            <div key={metric.key} className="px-4 py-3">
              <Eyebrow className="block">{metric.label}</Eyebrow>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <RatingCellBox
                  countryName={left.name}
                  label={leftRating?.label}
                  grade={leftRating?.grade}
                  isLeading={leftPoints > rightPoints}
                  isPrimaryTone={true}
                />
                <RatingCellBox
                  countryName={right.name}
                  label={rightRating?.label}
                  grade={rightRating?.grade}
                  isLeading={rightPoints > leftPoints}
                  isPrimaryTone={false}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CompareRatingsSection({
  left,
  right,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  return (
    <section
      id="ratings"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <Eyebrow>03 · Scorecard</Eyebrow>
        <SectionTitle className="mt-1">
          Quality of Life & Ratings
        </SectionTitle>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RatingGroupCard
          title="Livability, Healthcare & Safety"
          metrics={LIVABILITY_METRICS}
          left={left}
          right={right}
        />
        <RatingGroupCard
          title="Value, Visas & Environment"
          metrics={VALUE_ACCESS_METRICS}
          left={left}
          right={right}
        />
      </div>
    </section>
  );
}

function TaxSnapshotBlock({ country }: { readonly country: CountryT }) {
  const { taxRates } = country;
  if (taxRates === undefined) {
    return (
      <p className="mt-2 text-xs text-brand-text-muted">
        Tax environment rated {country.ratings.taxEnvironment.label} (
        {country.ratings.taxEnvironment.grade}).
      </p>
    );
  }

  return (
    <>
      <MetricGrid.Root className="mt-2.5 grid-cols-2 bg-transparent">
        <MetricGrid.Cell className="border-r border-b px-3 py-2">
          <MetricGrid.Label>Income Tax</MetricGrid.Label>
          <MetricGrid.Value className="text-xs font-normal">
            {taxRates.personalIncomeTax ?? "—"}
          </MetricGrid.Value>
        </MetricGrid.Cell>
        <MetricGrid.Cell className="border-b px-3 py-2">
          <MetricGrid.Label>Capital Gains</MetricGrid.Label>
          <MetricGrid.Value className="text-xs font-normal">
            {taxRates.capitalGainsTax ?? "—"}
          </MetricGrid.Value>
        </MetricGrid.Cell>
        <MetricGrid.Cell className="border-r px-3 py-2">
          <MetricGrid.Label>Property Tax</MetricGrid.Label>
          <MetricGrid.Value className="text-xs font-normal">
            {taxRates.propertyTax ?? "—"}
          </MetricGrid.Value>
        </MetricGrid.Cell>
        <MetricGrid.Cell className="px-3 py-2">
          <MetricGrid.Label>VAT / Sales</MetricGrid.Label>
          <MetricGrid.Value className="text-xs font-normal">
            {taxRates.vat ?? "—"}
          </MetricGrid.Value>
        </MetricGrid.Cell>
      </MetricGrid.Root>
      {taxRates.description !== undefined && (
        <p className="mt-2.5 text-xs leading-relaxed text-brand-text-muted">
          {taxRates.description}
        </p>
      )}
    </>
  );
}

function CountryVisaTaxColumn({
  country,
  dotClass,
}: {
  readonly country: CountryT;
  readonly dotClass: string;
}) {
  const visas = country.visas ?? [];

  return (
    <div className="flex flex-col gap-5 border border-brand-base/20 bg-brand-surface-light p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-base/15 pb-3">
        <div className="flex items-center gap-2">
          <span className={`size-2.5 rounded-full ${dotClass}`} />
          <h3 className="text-base font-semibold tracking-tight text-brand-text">
            {country.name}
          </h3>
        </div>
        <span className="font-roboto-mono text-[11px] text-brand-text-muted">
          Visa {country.ratings.visaEase.grade} · Tax{" "}
          {country.ratings.taxEnvironment.grade}
        </span>
      </div>

      <div>
        <Eyebrow>Residency & Visa Pathways</Eyebrow>
        {visas.length === 0 ? (
          <p className="mt-2 text-xs text-brand-text-muted">
            Visa ease rated {country.ratings.visaEase.label} (
            {country.ratings.visaEase.grade}). See the full destination guide
            for current consular requirements.
          </p>
        ) : (
          <ul className="mt-2.5 flex flex-col gap-3">
            {visas.slice(0, 3).map((visa) => (
              <li
                key={visa.name}
                className="border border-brand-base/15 bg-brand-surface/35 p-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-brand-text">
                    {visa.name}
                  </p>
                  <span className="font-roboto-mono text-[10px] text-brand-primary">
                    {visa.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
                  {visa.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-auto border-t border-brand-base/15 pt-4">
        <Eyebrow>
          Tax Snapshot ({country.ratings.taxEnvironment.label})
        </Eyebrow>
        <TaxSnapshotBlock country={country} />
      </div>
    </div>
  );
}

export function CompareVisasTaxSection({
  left,
  right,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  return (
    <section
      id="visas-tax"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <Eyebrow>04 · Residency & Fiscal Rules</Eyebrow>
        <SectionTitle className="mt-1">Visas & Tax Environment</SectionTitle>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CountryVisaTaxColumn country={left} dotClass="bg-brand-primary" />
        <CountryVisaTaxColumn country={right} dotClass="bg-brand-accent" />
      </div>
    </section>
  );
}
