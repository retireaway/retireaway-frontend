import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useCompare } from "#/contexts/compare";
import { useCurrency } from "#/contexts/currency";
import type { MatchScore } from "#/types/match-score";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";

type TopMatchSpotlightProps = {
  readonly top: MatchScore;
  readonly isLocked: boolean;
};

export function TopMatchSpotlight({ top, isLocked }: TopMatchSpotlightProps) {
  const compare = useCompare();
  const [currency] = useCurrency();
  const { country, score, pass, fail } = top;

  const isComparing = compare.isCountrySelected(country.id);
  const startPlanHref = isLocked
    ? `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`
    : `/plans?create=${country.slug}`;
  const est30yr = calculate30yr(country).couple.inflated;

  return (
    <section className="border border-brand-base/20 bg-brand-surface-light">
      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr]">
        {/* Scenic image */}
        <div className="relative min-h-60 overflow-hidden border-b border-brand-base/15 bg-brand-surface lg:border-r lg:border-b-0">
          <img
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            alt={country.name}
            className="size-full object-cover object-center"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="rounded-full bg-brand-primary px-3 py-1 font-roboto-mono text-[10px] font-medium text-white">
              #1 Top Match
            </span>
            <span className="rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2.5 py-1 font-roboto-mono text-[10px] font-medium text-brand-primary">
              {score}% Match
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={`https://flagcdn.com/${country.code}.svg`}
                alt={`Flag of ${country.name}`}
                className="size-8 shrink-0 rounded-full border border-brand-base/25 object-cover"
              />
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-brand-text sm:text-2xl">
                  {country.name}
                </h2>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-roboto-mono text-[11px] text-brand-text-light">
                  <span>{country.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{country.climate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{country.englishUsage} English</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                compare.toggleCountry(country);
              }}
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-roboto-mono text-[10px] font-medium transition-colors ${
                isComparing
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-brand-base/25 bg-brand-surface-light text-brand-text-muted hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              <Lucide.GitCompareArrows className="size-3" />
              {isComparing ? "Comparing" : "Compare"}
            </button>
          </div>

          <p className="mt-3.5 text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            {country.description}
          </p>

          {/* Dashed metrics grid */}
          <dl className="mt-5 grid grid-cols-3 border border-dashed border-brand-base/30 bg-brand-surface/40">
            <div className="border-r border-dashed border-brand-base/25 px-3 py-2.5">
              <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Single / mo
              </dt>
              <dd className="mt-0.5 font-roboto-mono text-sm font-medium text-brand-text">
                {formatFromUsd(country.expenditure.single, currency, "Exact")}
              </dd>
            </div>

            <div className="border-r border-dashed border-brand-base/25 px-3 py-2.5">
              <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Couple / mo
              </dt>
              <dd className="mt-0.5 font-roboto-mono text-sm font-medium text-brand-text">
                {formatFromUsd(country.expenditure.couple, currency, "Exact")}
              </dd>
            </div>

            <div className="px-3 py-2.5">
              <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                30-yr Couple
              </dt>
              <dd className="mt-0.5 font-roboto-mono text-sm font-medium text-brand-text">
                {formatFromUsd(est30yr, currency, "Compact")}
              </dd>
            </div>
          </dl>

          {/* Match breakdown */}
          {(pass.length > 0 || fail.length > 0) && (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pass.length > 0 && (
                <div>
                  <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-primary uppercase">
                    Why it fits ({pass.length})
                  </span>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {pass.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2 text-xs text-brand-text-muted"
                      >
                        <Lucide.Check className="mt-0.5 size-3.5 shrink-0 stroke-brand-primary" />
                        <span>{item.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {fail.length > 0 && (
                <div>
                  <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-accent uppercase">
                    Trade-offs ({fail.length})
                  </span>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {fail.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2 text-xs text-brand-text-muted"
                      >
                        <Lucide.Minus className="mt-0.5 size-3.5 shrink-0 stroke-brand-accent" />
                        <span>{item.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Primary actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-base/15 pt-4">
            <div className="flex items-center gap-4 font-roboto-mono text-xs">
              <Wouter.Link
                href={`/explore/destinations/${country.slug}`}
                className="text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
              >
                View country guide
              </Wouter.Link>
              <span aria-hidden="true" className="text-brand-text-lighter">
                ·
              </span>
              <Wouter.Link
                href={`/calculator/${country.slug}`}
                className="text-brand-text-muted underline underline-offset-4 transition-colors hover:text-brand-text"
              >
                Cost calculator
              </Wouter.Link>
            </div>

            <Wouter.Link
              href={startPlanHref}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              {isLocked ? (
                <Lucide.Lock className="size-3.5" />
              ) : (
                <Lucide.Plus className="size-3.5" />
              )}
              Start {country.name} Plan
            </Wouter.Link>
          </div>
        </div>
      </div>
    </section>
  );
}
