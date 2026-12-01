import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useCompare } from "#/contexts/compare";
import { useCurrency } from "#/contexts/currency";
import type { MatchScore } from "#/types/match-score";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

type RankingsTableProps = {
  readonly rankings: readonly MatchScore[];
  readonly isLocked: boolean;
};

export function RankingsTable({ rankings, isLocked }: RankingsTableProps) {
  const compare = useCompare();
  const [currency] = useCurrency();

  const rows = rankings.slice(0, isLocked ? 3 : 10);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Top {rows.length} Comparison
          </h2>
          <p className="mt-1 text-xs text-brand-text-muted">
            Side-by-side costs, climate, and match scores across your highest
            ranked destinations.
          </p>
        </div>

        <Wouter.Link
          href="/compare"
          className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
        >
          Open Compare ({compare.selectedCountries.length})
        </Wouter.Link>
      </div>

      <div className="mt-4 overflow-x-auto border border-dashed border-brand-base/30">
        <table className="w-full min-w-170 border-collapse text-left">
          <thead>
            <tr className="border-b border-dashed border-brand-base/25 bg-brand-surface/50 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              <th className="px-3.5 py-2.5 font-medium">Rank</th>
              <th className="px-3.5 py-2.5 font-medium">Destination</th>
              <th className="px-3.5 py-2.5 font-medium">Region</th>
              <th className="px-3.5 py-2.5 font-medium">Climate</th>
              <th className="px-3.5 py-2.5 font-medium">Couple / mo</th>
              <th className="px-3.5 py-2.5 font-medium">30-yr Est.</th>
              <th className="px-3.5 py-2.5 font-medium">Match</th>
              <th className="px-3.5 py-2.5 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-brand-base/15 text-xs">
            {rows.map(({ country, score }, index) => {
              const isSelected = compare.isCountrySelected(country.id);
              const startPlanHref = isLocked
                ? `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`
                : `/plans?create=${country.slug}`;

              return (
                <tr
                  key={country.id}
                  className="transition-colors hover:bg-brand-surface/40"
                >
                  <td className="px-3.5 py-3 font-roboto-mono text-brand-text-light">
                    #{index + 1}
                  </td>

                  <td className="px-3.5 py-3">
                    <Wouter.Link
                      href={`/explore/destinations/${country.slug}`}
                      className="inline-flex items-center gap-2.5 font-medium text-brand-text hover:text-brand-primary"
                    >
                      <img
                        src={`https://flagcdn.com/${country.code}.svg`}
                        alt={`Flag of ${country.name}`}
                        loading="lazy"
                        className="size-5 shrink-0 rounded-full border border-brand-base/25 object-cover"
                      />
                      <span className="whitespace-nowrap">{country.name}</span>
                    </Wouter.Link>
                  </td>

                  <td className="px-3.5 py-3 whitespace-nowrap text-brand-text-muted">
                    {country.region}
                  </td>

                  <td className="px-3.5 py-3 whitespace-nowrap text-brand-text-muted">
                    {country.climate}
                  </td>

                  <td className="px-3.5 py-3 font-roboto-mono whitespace-nowrap text-brand-text">
                    {formatFromUsd(country.expenditure.couple, currency, "Exact")}
                  </td>

                  <td className="px-3.5 py-3 font-roboto-mono whitespace-nowrap text-brand-text-muted">
                    {formatFromUsd(
                      calculate30yr(country).couple.inflated,
                      currency,
                      "Compact",
                    )}
                  </td>

                  <td className="px-3.5 py-3 font-roboto-mono font-medium whitespace-nowrap text-brand-primary">
                    {score}%
                  </td>

                  <td className="px-3.5 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-3 font-roboto-mono text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          compare.toggleCountry(country);
                        }}
                        className={`cursor-pointer underline underline-offset-4 transition-colors ${
                          isSelected
                            ? "font-medium text-brand-primary"
                            : "text-brand-text-muted hover:text-brand-text"
                        }`}
                      >
                        {isSelected ? "Comparing" : "Compare"}
                      </button>

                      <span
                        aria-hidden="true"
                        className="text-brand-text-lighter"
                      >
                        ·
                      </span>

                      <Wouter.Link
                        href={startPlanHref}
                        className="inline-flex items-center gap-1 text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
                      >
                        <Lucide.Plus className="size-3" />
                        Plan
                      </Wouter.Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type MatchGridProps = {
  readonly rankings: readonly MatchScore[];
  readonly isLocked: boolean;
};

export function MatchGrid({ rankings, isLocked }: MatchGridProps) {
  const compare = useCompare();
  const [currency] = useCurrency();

  const runnerUps = rankings.slice(1, isLocked ? 4 : undefined);

  if (runnerUps.length === 0) return undefined;

  const hiddenCount = Math.max(0, rankings.length - 4);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-roboto-mono text-xs font-medium tracking-wider text-brand-text uppercase">
            Runner-up Destinations ({rankings.length - 1})
          </h2>
          <p className="mt-1 text-xs text-brand-text-muted">
            Additional countries scored against your retirement persona.
          </p>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {runnerUps.map((entry, index) => {
          const { country, score, pass, fail } = entry;
          const rank = index + 2;
          const isSelected = compare.isCountrySelected(country.id);
          const startPlanHref = isLocked
            ? `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`
            : `/plans?create=${country.slug}`;

          return (
            <li key={country.id}>
              <article
                className={`flex h-full flex-col border bg-brand-surface-light ${
                  isSelected
                    ? "border-brand-primary ring-1 ring-brand-primary/30"
                    : "border-brand-base/20"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
                  <Wouter.Link
                    href={`/explore/destinations/${country.slug}`}
                    className="block size-full"
                  >
                    <img
                      loading="lazy"
                      src={`/images/countries/${country.slug}/${country.slug}.webp`}
                      alt={country.name}
                      className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </Wouter.Link>

                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2.5 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-text">
                      #{rank}
                    </span>
                    <span className="rounded-full bg-brand-primary px-2.5 py-0.5 font-roboto-mono text-[10px] font-medium text-white">
                      {score}%
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`https://flagcdn.com/${country.code}.svg`}
                      alt={`Flag of ${country.name}`}
                      loading="lazy"
                      className="size-6 shrink-0 rounded-full border border-brand-base/25 object-cover"
                    />
                    <div className="min-w-0">
                      <Wouter.Link
                        href={`/explore/destinations/${country.slug}`}
                        className="block truncate text-sm font-semibold tracking-tight text-brand-text hover:text-brand-primary"
                      >
                        {country.name}
                      </Wouter.Link>
                      <div className="font-roboto-mono text-[10px] text-brand-text-light">
                        {country.region} · {country.climate}
                      </div>
                    </div>
                  </div>

                  {/* Dashed cost grid */}
                  <div className="mt-3.5 grid grid-cols-2 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/30 bg-brand-surface/40">
                    <div className="px-2.5 py-1.5">
                      <span className="block font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                        Single / mo
                      </span>
                      <span className="font-roboto-mono text-xs font-medium text-brand-text">
                        {formatFromUsd(
                          country.expenditure.single,
                          currency,
                          "Exact",
                        )}
                      </span>
                    </div>
                    <div className="px-2.5 py-1.5">
                      <span className="block font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                        Couple / mo
                      </span>
                      <span className="font-roboto-mono text-xs font-medium text-brand-text">
                        {formatFromUsd(
                          country.expenditure.couple,
                          currency,
                          "Exact",
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Per-country pass/fail notes */}
                  <ul className="mt-3.5 flex flex-1 flex-col gap-1 text-[11px] text-brand-text-muted">
                    {pass.slice(0, 2).map((item) => (
                      <li key={item.title} className="flex items-start gap-1.5">
                        <Lucide.Check className="mt-0.5 size-3 shrink-0 stroke-brand-primary" />
                        <span className="line-clamp-1">{item.description}</span>
                      </li>
                    ))}
                    {fail.slice(0, 1).map((item) => (
                      <li key={item.title} className="flex items-start gap-1.5">
                        <Lucide.Minus className="mt-0.5 size-3 shrink-0 stroke-brand-accent" />
                        <span className="line-clamp-1">{item.description}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        compare.toggleCountry(country);
                      }}
                      className={`cursor-pointer font-roboto-mono text-[11px] underline underline-offset-4 ${
                        isSelected
                          ? "font-medium text-brand-primary"
                          : "text-brand-text-muted hover:text-brand-text"
                      }`}
                    >
                      {isSelected ? "Comparing" : "Compare"}
                    </button>

                    <div className="flex items-center gap-3">
                      <Wouter.Link
                        href={`/explore/destinations/${country.slug}`}
                        className="font-roboto-mono text-[11px] text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
                      >
                        Guide
                      </Wouter.Link>

                      <Wouter.Link
                        href={startPlanHref}
                        className="inline-flex h-7 items-center gap-1 rounded-full bg-brand-primary px-3 text-[11px] font-medium text-white transition-opacity hover:opacity-90"
                      >
                        <Lucide.Plus className="size-3" />
                        Plan
                      </Wouter.Link>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {isLocked && hiddenCount > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-dashed border-brand-base/35 bg-brand-surface/50 px-5 py-5">
          <div>
            <p className="text-sm font-medium text-brand-text">
              Sign in to unlock {hiddenCount} more matched destinations
            </p>
            <p className="mt-1 text-xs text-brand-text-muted">
              Save your retirement persona, view your full top-10 table, and
              build personalized relocation checklists.
            </p>
          </div>

          <Wouter.Link
            href="/auth/login?resume=/matchmaker"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <Lucide.LockOpen className="size-3.5" />
            Sign in — free
          </Wouter.Link>
        </div>
      )}
    </section>
  );
}
