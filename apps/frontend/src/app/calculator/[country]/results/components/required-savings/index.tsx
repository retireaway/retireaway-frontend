import * as Lucide from "lucide-react";
import { useCurrency } from "#/contexts/currency";
import { formatFromUsd } from "#/utils/currency";

type RequiredSavingsProps = {
  readonly totalCost: number;
  readonly retirementAge: number;
  readonly currentAge: number;
  readonly currentSavings: number;
  readonly targetCountryName: string;
};

export function RequiredSavingsCard({
  totalCost,
  retirementAge,
  currentAge,
  currentSavings,
  targetCountryName,
}: RequiredSavingsProps) {
  const [currency] = useCurrency();

  const yearsToRetire = Math.max(0, retirementAge - currentAge);
  const annualReturnRate = 0.06;

  const futureNestEgg =
    currentSavings * (1 + annualReturnRate) ** yearsToRetire;
  const deficit = totalCost - futureNestEgg;
  const isFullyFunded = deficit <= 0;

  if (isFullyFunded) {
    const surplus = Math.abs(deficit);
    return (
      <section className="border border-brand-primary bg-brand-primary p-6 text-brand-surface sm:p-8">
        <div className="flex items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-primary-light uppercase">
          <Lucide.CheckCircle2 className="size-3.5" />
          <span>Savings Goal Met</span>
        </div>

        <h2 className="mt-2 text-xl font-normal tracking-tight text-brand-surface sm:text-2xl">
          Your current savings are on track for {targetCountryName}
        </h2>

        <p className="mt-2.5 text-xs leading-relaxed text-brand-surface/80 sm:text-sm">
          With{" "}
          <strong className="font-medium text-white">
            {formatFromUsd(currentSavings, currency, "Exact")}
          </strong>{" "}
          saved today growing at an assumed 6% annual return over{" "}
          {yearsToRetire} {yearsToRetire === 1 ? "year" : "years"}, your
          projected nest egg reaches{" "}
          <strong className="font-medium text-white">
            {formatFromUsd(futureNestEgg, currency, "Compact")}
          </strong>
          —leaving a projected buffer of{" "}
          <strong className="font-medium text-white">
            {formatFromUsd(surplus, currency, "Compact")}
          </strong>
          .
        </p>
      </section>
    );
  }

  let monthlySavings = deficit;
  if (yearsToRetire > 0) {
    const annualSavings =
      (deficit * annualReturnRate) /
      ((1 + annualReturnRate) ** yearsToRetire - 1);
    monthlySavings = annualSavings / 12;
  }

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="p-6 text-center sm:p-8">
        <span className="font-roboto-mono text-[10px] tracking-wider text-brand-accent uppercase">
          Savings Target
        </span>
        <p className="mt-2 text-sm text-brand-text-muted">
          {yearsToRetire > 0
            ? `To reach your ${targetCountryName} goal in ${String(yearsToRetire)} ${yearsToRetire === 1 ? "year" : "years"}, plan to save approximately`
            : `Based on retiring today in ${targetCountryName}, your estimated funding gap is`}
        </p>

        <p className="mt-5 flex items-baseline justify-center gap-2">
          <span className="font-roboto-mono text-4xl font-medium tracking-tight text-brand-text sm:text-5xl">
            {formatFromUsd(monthlySavings, currency, "Exact")}
          </span>
          {yearsToRetire > 0 && (
            <span className="font-roboto-mono text-xs text-brand-text-muted uppercase">
              / month
            </span>
          )}
        </p>

        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-brand-text-muted">
          Assumes your current savings of{" "}
          <strong className="font-medium text-brand-text">
            {formatFromUsd(currentSavings, currency, "Exact")}
          </strong>{" "}
          and future contributions compound at 6% annually before retirement.
        </p>
      </div>

      <dl className="grid grid-cols-1 divide-y divide-dashed divide-brand-base/25 border-t border-dashed border-brand-base/30 bg-brand-surface/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-4 py-3">
          <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Current Savings
          </dt>
          <dd className="mt-1 font-roboto-mono text-xs font-medium text-brand-text">
            {formatFromUsd(currentSavings, currency, "Exact")}
          </dd>
        </div>
        <div className="px-4 py-3">
          <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Projected at Age {retirementAge}
          </dt>
          <dd className="mt-1 font-roboto-mono text-xs font-medium text-brand-text">
            {formatFromUsd(futureNestEgg, currency, "Compact")}
          </dd>
        </div>
        <div className="px-4 py-3">
          <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
            Remaining Gap
          </dt>
          <dd className="mt-1 font-roboto-mono text-xs font-medium text-brand-accent">
            {formatFromUsd(deficit, currency, "Compact")}
          </dd>
        </div>
      </dl>
    </section>
  );
}
