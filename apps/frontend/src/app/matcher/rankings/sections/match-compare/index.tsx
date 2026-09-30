import * as React from "react";
import * as Lucide from "lucide-react";
import type { MatchScore } from "#/types/match-score";
import { ICONS } from "#/config";
import { formatCurrency } from "#/utils/currency";
import { useCurrency } from "#/contexts/currency";
import { calculate30yr } from "#/utils/country";
import { useCompare } from "#/contexts/compare";

export type MatchCompareProps = {
  rankings: readonly MatchScore[];
  isLocked?: boolean;
};

export function MatchCompare({ rankings, isLocked = true }: MatchCompareProps) {
  const compare = useCompare();
  const [currency] = useCurrency();

  if (isLocked) {
    return undefined;
  }

  return (
    <section className="mx-auto max-w-310 px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-1">
        <h3 className="text-2xl font-bold tracking-tight text-brand-text">
          How Your Top 10 Stack Up
        </h3>
        <p className="text-sm text-brand-text-muted">
          Weigh key tradeoffs across cost of living, climate, and match ratings
          to find your ideal destination.
        </p>
      </header>

      <div className="overflow-x-auto">
        <div className="grid w-full min-w-160 grid-cols-[max-content_1fr_1fr_1fr_1fr_1fr_1fr] *:border-b *:border-neutral-200 *:px-4 *:py-3">
          {rankings.map(({ country, score }, index) => {
            const Icon = ICONS.get(country.climate) ?? ICONS.get("Default");

            const rank = index + 1;
            return (
              <React.Fragment key={country.id}>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-semibold text-brand-text-muted">
                    #{rank}
                  </p>

                  <div className="shadow-2x relative size-7 shrink-0 overflow-hidden rounded-full border border-neutral-300">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                      alt={country.name}
                      className="size-full object-cover object-center"
                    />
                  </div>

                  <p className="text-sm font-semibold whitespace-nowrap text-brand-text">
                    {country.name}
                  </p>
                </div>

                <div className="flex items-center justify-start gap-1">
                  <p className="text-sm font-medium text-brand-primary">
                    {country.region}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  {Icon !== undefined && (
                    <Icon className="size-4 stroke-brand-primary" />
                  )}
                  <p className="text-sm font-medium text-brand-primary">
                    {country.climate}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Lucide.UsersRound className="size-4 stroke-brand-primary" />
                  <p className="font-roboto-mono text-sm font-medium text-brand-primary">
                    {formatCurrency(
                      country.expenditure.couple,
                      currency,
                      "Exact",
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Lucide.PiggyBank className="size-4 stroke-brand-primary" />
                  <p className="font-roboto-mono text-sm font-medium text-brand-primary">
                    {formatCurrency(
                      calculate30yr(country).couple.inflated,
                      currency,
                      "Compact",
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <p className="font-roboto-mono text-sm font-bold text-brand-primary">
                    {score}%
                  </p>
                  <p className="text-xs font-medium text-brand-text-muted">
                    Match
                  </p>
                </div>

                <div className="flex items-center justify-end">
                  {compare.isCountrySelected(country.id) && (
                    <button
                      type="button"
                      onClick={() => {
                        compare.toggleCountry(country);
                      }}
                    >
                      <span className="inline-flex cursor-pointer items-center justify-center rounded-full bg-brand-primary px-4.5 py-2 text-xs font-semibold text-brand-surface-light">
                        Compare
                      </span>
                    </button>
                  )}

                  {!compare.isCountrySelected(country.id) && (
                    <button
                      type="button"
                      onClick={() => {
                        compare.toggleCountry(country);
                      }}
                    >
                      <span className="inline-flex cursor-pointer items-center justify-center rounded-full bg-brand-primary-light/40 px-4.5 py-2 text-xs font-semibold text-brand-text">
                        Compare
                      </span>
                    </button>
                  )}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
