import { useCurrency } from "#/contexts/currency";
import { formatFromUsd } from "#/utils/currency";

type SummaryCardProps = {
  readonly total: number;
  readonly monthlyAdjusted: number;
  readonly currentMonthly: number;
  readonly retirementDuration: number;
  readonly targetCountryName: string;
  readonly sourceCountryName: string;
  readonly targetCountryInflationRate: number;
};

export function SummaryCard({
  total,
  monthlyAdjusted,
  currentMonthly,
  retirementDuration,
  targetCountryName,
  sourceCountryName,
  targetCountryInflationRate,
}: SummaryCardProps) {
  const [currency] = useCurrency();
  const inflationPercent = Number((targetCountryInflationRate * 100).toFixed(1));

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="p-6 text-center sm:p-8">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-primary uppercase">
          Estimated Retirement Total · {retirementDuration} Years
        </span>
        <p className="mt-2 text-sm text-brand-text-muted">
          To retire in{" "}
          <strong className="font-medium text-brand-text">
            {targetCountryName}
          </strong>{" "}
          at your current standard of living, you will need approximately
        </p>

        <p className="mt-5 font-roboto-mono text-4xl font-medium tracking-tight text-brand-text sm:text-6xl">
          {formatFromUsd(total, currency, "Compact")}
        </p>

        <p className="mt-2 font-roboto-mono text-xs text-brand-text-light">
          {formatFromUsd(total, currency, "Exact")} total across{" "}
          {retirementDuration} years ({inflationPercent}% annual inflation)
        </p>
      </div>

      {/* Dashed breakdown strip */}
      <dl className="grid grid-cols-1 divide-y divide-dashed divide-brand-base/25 border-t border-dashed border-brand-base/30 bg-brand-surface/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-4 py-3.5">
          <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Current spend ({sourceCountryName})
          </dt>
          <dd className="mt-1 font-roboto-mono text-sm font-medium text-brand-text">
            {formatFromUsd(currentMonthly, currency, "Exact")}/mo
          </dd>
        </div>

        <div className="px-4 py-3.5">
          <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Equivalent in {targetCountryName}
          </dt>
          <dd className="mt-1 font-roboto-mono text-sm font-medium text-brand-primary">
            {formatFromUsd(monthlyAdjusted, currency, "Exact")}/mo
          </dd>
        </div>

        <div className="px-4 py-3.5">
          <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Local Inflation
          </dt>
          <dd className="mt-1 font-roboto-mono text-sm font-medium text-brand-text">
            {inflationPercent}% / yr
          </dd>
        </div>
      </dl>
    </section>
  );
}
