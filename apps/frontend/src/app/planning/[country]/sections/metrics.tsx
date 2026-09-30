import type { CountryT } from "#/types/country";

type MetricsProps = {
  readonly country: CountryT;
};

export function Metrics({ country }: MetricsProps) {
  return (
    <section id="benchmarks" className="mx-auto max-w-310 px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-brand-base/10 bg-brand-base/10 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          title="EST. MONTHLY BUDGET"
          value={`$${country.expenditure.single.toLocaleString()} / mo`}
          subtitle={`Couple: ~$${country.expenditure.couple.toLocaleString()}/mo`}
        />
        <Card
          title="HEALTHCARE"
          value={`Grade ${country.ratings.healthcareQuality.grade} · ${country.ratings.healthcareQuality.label}`}
          subtitle="Public & private facility network"
        />
        <Card
          title="VISA & RESIDENCY"
          value={`Grade ${country.ratings.visaEase.grade} · ${country.ratings.visaEase.label}`}
          subtitle="Retirement & passive income pathways"
        />
        <Card
          title="SAFETY & STABILITY"
          value={`Grade ${country.ratings.personalSafety.grade} · ${country.ratings.personalSafety.label}`}
          subtitle={`${country.ratings.politicalStability.label} governance`}
        />
      </div>
    </section>
  );
}

function Card({
  title,
  value,
  subtitle,
}: {
  readonly title: string;
  readonly value: string;
  readonly subtitle: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 bg-brand-surface-light px-6 py-7">
      <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
        {title}
      </span>
      <span className="text-base font-semibold tracking-tight text-brand-text lg:text-lg">
        {value}
      </span>
      <span className="text-xs text-brand-text-muted">{subtitle}</span>
    </div>
  );
}
