import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import { useCurrency } from "#/contexts/currency";
import { useMatcher } from "#/contexts/matcher";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";
import { scoreCountryByCriteria } from "#/utils/matcher";

const SORTED_COUNTRIES = (COUNTRIES as readonly CountryT[]).toSorted(
  (countryA, countryB) => countryA.name.localeCompare(countryB.name),
);

type DestinationRailProps = {
  readonly country: CountryT;
  readonly onSwitchCountry?: (slug: string) => void;
};

export function DestinationRail({
  country,
  onSwitchCountry,
}: DestinationRailProps) {
  const [currency] = useCurrency();
  const [criteria] = useMatcher();
  const session = useSession();

  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((value) => Option.isSome(value));

  const matchScore = hasCriteria
    ? scoreCountryByCriteria(country, criteria).score
    : undefined;

  const startPlanHref =
    session.tag === "Authenticated"
      ? `/plans?create=${country.slug}`
      : `/auth/login?resume=${encodeURIComponent(`/plans?create=${country.slug}`)}`;

  return (
    <div className="flex flex-col gap-5">
      {/* Destination Card */}
      <section className="border border-brand-base/20 bg-brand-surface-light">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
          <img
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            alt={country.name}
            className="size-full object-cover object-center"
          />
          {matchScore !== undefined && (
            <span className="absolute top-2.5 left-2.5 inline-flex h-7 items-center gap-1 rounded-full bg-brand-primary px-2.5 font-roboto-mono text-[10px] font-medium text-white">
              <Lucide.Sparkles className="size-2.5" />
              {matchScore}% match
            </span>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2.5">
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={`Flag of ${country.name}`}
              className="size-6 shrink-0 rounded-full border border-brand-base/25 object-cover"
            />
            <div className="min-w-0">
              <Wouter.Link
                href={`/explore/destinations/${country.slug}`}
                className="block truncate text-base font-semibold tracking-tight text-brand-text hover:text-brand-primary"
              >
                {country.name}
              </Wouter.Link>
              <p className="font-roboto-mono text-[10px] text-brand-text-light">
                {country.subregion} · {country.climate}
              </p>
            </div>
          </div>

          {/* Dashed monthly baseline */}
          <dl className="mt-4 grid grid-cols-2 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/30 bg-brand-surface/40">
            <div className="px-3 py-2">
              <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Single / mo
              </dt>
              <dd className="mt-0.5 font-roboto-mono text-xs font-medium text-brand-text">
                {formatFromUsd(country.expenditure.single, currency, "Exact")}
              </dd>
            </div>
            <div className="px-3 py-2">
              <dt className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Couple / mo
              </dt>
              <dd className="mt-0.5 font-roboto-mono text-xs font-medium text-brand-text">
                {formatFromUsd(country.expenditure.couple, currency, "Exact")}
              </dd>
            </div>
          </dl>

          {onSwitchCountry !== undefined && (
            <label className="mt-4 flex flex-col gap-1.5">
              <span className="font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase">
                Change Target Country
              </span>
              <select
                value={country.slug}
                onChange={(event) => {
                  onSwitchCountry(event.target.value);
                }}
                className="h-9 w-full border border-brand-base/25 bg-brand-surface-light px-2.5 font-roboto-mono text-xs text-brand-text outline-none focus:border-brand-primary"
              >
                {SORTED_COUNTRIES.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3.5">
            <Wouter.Link
              href={`/explore/destinations/${country.slug}`}
              className="font-roboto-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-brand-text"
            >
              View guide
            </Wouter.Link>

            <Wouter.Link
              href={startPlanHref}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-primary px-3.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              <Lucide.Plus className="size-3.5" />
              Start plan
            </Wouter.Link>
          </div>
        </div>
      </section>

      {/* Matchmaker prompt */}
      <section className="border border-brand-base/20 bg-brand-surface/50 p-4">
        <span className="inline-flex items-center gap-1.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
          <Lucide.Sparkles className="size-3 stroke-brand-accent" />
          Matchmaker
        </span>
        <p className="mt-2 text-xs leading-relaxed text-brand-text-muted">
          {matchScore === undefined
            ? `Not sure if ${country.name} fits your lifestyle? Answer the 17-question quiz to rank all ${String(COUNTRIES.length)} destinations.`
            : `${country.name} scores ${String(matchScore)}% against your matchmaker persona.`}
        </p>
        <Wouter.Link
          href={matchScore === undefined ? "/matchmaker/quiz" : "/matchmaker"}
          className="mt-3 inline-flex items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
        >
          <span>
            {matchScore === undefined ? "Take quiz" : "View rankings"}
          </span>
          <Lucide.ArrowRight className="size-3" />
        </Wouter.Link>
      </section>
    </div>
  );
}
