import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import { useCurrency } from "#/contexts/currency";
import { useMatcher } from "#/contexts/matcher";
import type { CountryT } from "#/types/country";
import { calculate30yr } from "#/utils/country";
import { formatFromUsd } from "#/utils/currency";
import { scoreCountryByCriteria } from "#/utils/matcher";

export function DestinationCostSidebar({
  country,
}: {
  readonly country: CountryT;
}) {
  const [currency] = useCurrency();
  const [criteria] = useMatcher();

  const cost30yr = calculate30yr(country);
  const inflationPercent = Number((country.inflationRate * 100).toFixed(1));

  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((value) => Option.isSome(value));

  const matchResult = hasCriteria
    ? scoreCountryByCriteria(country, criteria)
    : undefined;

  const rentMin = country.propertyRentMin;
  const rentMax = country.propertyRentMax;
  const hasRentRange =
    typeof rentMin === "number" && typeof rentMax === "number";

  return (
    <div className="flex flex-col gap-5">
      {/* Cost breakdown card */}
      <section className="border border-brand-base/20 bg-brand-surface-light">
        <div className="flex items-center justify-between border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3">
          <h2 className="font-roboto-mono text-[11px] font-medium tracking-wider text-brand-text uppercase">
            Cost breakdown
          </h2>
          <span className="inline-flex items-center gap-1 font-roboto-mono text-[10px] text-brand-accent">
            <Lucide.TrendingUp className="size-3" />
            {inflationPercent}% inflation
          </span>
        </div>

        {/* Monthly / Yearly / 30-Year dashed data grid */}
        <div className="divide-y divide-dashed divide-brand-base/25 px-4">
          <div className="py-3.5">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Monthly estimate
            </span>
            <div className="mt-2.5 flex flex-col gap-2">
              <CostRow
                label="Single"
                value={formatFromUsd(
                  country.expenditure.single,
                  currency,
                  "Exact",
                )}
              />
              <CostRow
                label="Couple"
                value={formatFromUsd(
                  country.expenditure.couple,
                  currency,
                  "Exact",
                )}
              />
            </div>
          </div>

          <div className="py-3.5">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Annual estimate
            </span>
            <div className="mt-2.5 flex flex-col gap-2">
              <CostRow
                label="Single"
                value={formatFromUsd(
                  country.expenditure.single * 12,
                  currency,
                  "Exact",
                )}
              />
              <CostRow
                label="Couple"
                value={formatFromUsd(
                  country.expenditure.couple * 12,
                  currency,
                  "Exact",
                )}
              />
            </div>
          </div>

          <div className="py-3.5">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              30-year projection (inflated)
            </span>
            <div className="mt-2.5 flex flex-col gap-2">
              <CostRow
                label="Single"
                value={formatFromUsd(
                  cost30yr.single.inflated,
                  currency,
                  "Compact",
                )}
              />
              <CostRow
                label="Couple"
                value={formatFromUsd(
                  cost30yr.couple.inflated,
                  currency,
                  "Compact",
                )}
              />
            </div>
          </div>

          {hasRentRange && (
            <div className="py-3.5">
              <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Typical monthly rent
              </span>
              <p className="mt-1.5 font-roboto-mono text-xs font-medium text-brand-text">
                {formatFromUsd(rentMin, currency, "Exact")} –{" "}
                {formatFromUsd(rentMax, currency, "Exact")}
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-brand-base/15 bg-brand-surface/35 px-4 py-3">
          <Wouter.Link
            href={`/calculator/${country.slug}`}
            className="inline-flex w-full items-center justify-between font-roboto-mono text-xs font-medium text-brand-primary transition-colors hover:text-brand-primary-dark"
          >
            <span className="inline-flex items-center gap-1.5">
              <Lucide.Calculator className="size-3.5" />
              Estimate your retirement costs
            </span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </div>
      </section>

      {/* Matchmaker fit card */}
      <section className="border border-brand-base/20 bg-brand-surface/50 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            <Lucide.Sparkles className="size-3 stroke-brand-accent" />
            Matchmaker Fit
          </span>
          {matchResult !== undefined && (
            <span className="font-roboto-mono text-sm font-semibold text-brand-primary">
              {matchResult.score}%
            </span>
          )}
        </div>

        {matchResult === undefined ? (
          <>
            <p className="mt-2.5 text-sm font-medium text-brand-text">
              See if {country.name} matches your criteria
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-brand-text-muted">
              Answer the matchmaker quiz to score {country.name} against your
              budget, climate, tax, and language preferences.
            </p>
            <Wouter.Link
              href="/matchmaker/quiz"
              className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-4 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              Take quiz
              <Lucide.ArrowRight className="size-3.5" />
            </Wouter.Link>
          </>
        ) : (
          <>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-brand-base/15">
              <div
                className="h-full bg-brand-primary"
                style={{ width: `${String(matchResult.score)}%` }}
              />
            </div>

            {matchResult.pass.length > 0 && (
              <ul className="mt-3 flex flex-col gap-1.5">
                {matchResult.pass.slice(0, 3).map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-1.5 text-xs text-brand-text-muted"
                  >
                    <Lucide.Check className="mt-0.5 size-3.5 shrink-0 stroke-brand-primary" />
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            )}

            {matchResult.fail.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1.5">
                {matchResult.fail.slice(0, 2).map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-1.5 text-xs text-brand-text-muted"
                  >
                    <Lucide.X className="mt-0.5 size-3.5 shrink-0 stroke-brand-accent" />
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 border-t border-brand-base/15 pt-3">
              <Wouter.Link
                href="/matchmaker"
                className="inline-flex items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
              >
                View full rankings
                <Lucide.ArrowRight className="size-3" />
              </Wouter.Link>
            </div>
          </>
        )}
      </section>

      {/* International Living editorial partner link */}
      {country.internationalLiving === true && (
        <a
          href={`https://www.internationalliving.com/countries/${country.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group block border border-brand-base/20 bg-brand-surface-light p-4 transition-colors hover:border-brand-primary/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Field Reports
            </span>
            <Lucide.ArrowUpRight className="size-3.5 text-brand-text-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-primary" />
          </div>
          <p className="mt-2 text-sm font-medium text-brand-text">
            International Living: {country.name}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
            Read on-the-ground expat reports and lifestyle dispatches for{" "}
            {country.name}.
          </p>
        </a>
      )}
    </div>
  );
}

function CostRow({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <div className="flex items-end justify-between gap-2">
      <span className="text-xs text-brand-text-muted">{label}</span>
      <div className="mb-1 grow border-b border-dashed border-brand-base/25" />
      <span className="font-roboto-mono text-xs font-medium text-brand-text">
        {value}
      </span>
    </div>
  );
}
