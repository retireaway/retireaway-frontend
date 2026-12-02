import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { buttonVariants } from "#/components/ui/button";
import { Eyebrow, SectionTitle } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";

function formatClimate(country: CountryT): string {
  if (
    typeof country.minTemperature === "number" &&
    typeof country.maxTemperature === "number"
  ) {
    return `${country.climate} (${String(country.minTemperature)}°C – ${String(country.maxTemperature)}°C)`;
  }

  if (typeof country.averageTemperature === "number") {
    return `${country.climate} (avg ${String(country.averageTemperature)}°C)`;
  }

  return country.climate;
}

function buildLifestyleRows(left: CountryT, right: CountryT) {
  return [
    {
      label: "Climate",
      leftValue: formatClimate(left),
      rightValue: formatClimate(right),
    },
    {
      label: "English Usage",
      leftValue: left.englishUsage,
      rightValue: right.englishUsage,
    },
    {
      label: "Official Languages",
      leftValue: left.languages?.official.join(", ") ?? "—",
      rightValue: right.languages?.official.join(", ") ?? "—",
    },
    {
      label: "Retirement Community",
      leftValue: left.retirementCommunity,
      rightValue: right.retirementCommunity,
    },
    {
      label: "Population Density",
      leftValue: left.populationDensity,
      rightValue: right.populationDensity,
    },
    {
      label: "Life Expectancy (Overall / 65+)",
      leftValue: `${String(left.lifeExpectancy)} yrs / ${String(left.lifeExpectancyAfter65)} yrs`,
      rightValue: `${String(right.lifeExpectancy)} yrs / ${String(right.lifeExpectancyAfter65)} yrs`,
    },
  ] as const;
}

export function CompareLifestyleSection({
  left,
  right,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  const rows = buildLifestyleRows(left, right);

  return (
    <section
      id="lifestyle"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <Eyebrow>05 · Day-to-Day Life</Eyebrow>
        <SectionTitle className="mt-1">
          Lifestyle, Climate & Demographics
        </SectionTitle>
      </div>

      <div className="mt-6 border border-dashed border-brand-base/30 bg-brand-surface-light">
        <div className="hidden grid-cols-[1.2fr_1fr_1fr] border-b border-dashed border-brand-base/25 bg-brand-surface/50 px-4 py-2.5 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase sm:grid">
          <span>Topic</span>
          <span className="flex items-center gap-1.5 text-brand-text">
            <span className="size-2 rounded-full bg-brand-primary" />
            {left.name}
          </span>
          <span className="flex items-center gap-1.5 text-brand-text">
            <span className="size-2 rounded-full bg-brand-accent" />
            {right.name}
          </span>
        </div>

        <dl className="divide-y divide-dashed divide-brand-base/25">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-2 px-4 py-3.5 sm:grid-cols-[1.2fr_1fr_1fr] sm:items-center sm:gap-4"
            >
              <dt className="font-roboto-mono text-[11px] tracking-wide text-brand-text-light uppercase">
                {row.label}
              </dt>
              <dd className="text-xs text-brand-text sm:text-sm">
                <span className="mr-2 font-roboto-mono text-[10px] text-brand-primary sm:hidden">
                  {left.name}:
                </span>
                {row.leftValue}
              </dd>
              <dd className="text-xs text-brand-text sm:text-sm">
                <span className="mr-2 font-roboto-mono text-[10px] text-brand-accent sm:hidden">
                  {right.name}:
                </span>
                {row.rightValue}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CountryProsConsCard({
  country,
  dotClass,
}: {
  readonly country: CountryT;
  readonly dotClass: string;
}) {
  return (
    <div className="flex flex-col gap-5 border border-brand-base/20 bg-brand-surface-light p-5">
      <div className="flex items-center gap-2 border-b border-brand-base/15 pb-3">
        <span className={`size-2.5 rounded-full ${dotClass}`} />
        <h3 className="text-base font-semibold tracking-tight text-brand-text">
          {country.name}
        </h3>
      </div>

      <div>
        <span className="flex items-center gap-1.5 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-primary uppercase">
          <Lucide.CircleCheck className="size-3.5" />
          Pros
        </span>
        <ul className="mt-3 flex flex-col gap-3">
          {country.pros.map((pro) => (
            <li key={pro.title}>
              <p className="text-xs font-semibold text-brand-text sm:text-sm">
                {pro.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-brand-text-muted">
                {pro.description}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-brand-base/15 pt-4">
        <span className="flex items-center gap-1.5 font-roboto-mono text-[10px] font-medium tracking-wider text-brand-accent uppercase">
          <Lucide.CircleAlert className="size-3.5" />
          Cons
        </span>
        <ul className="mt-3 flex flex-col gap-3">
          {country.cons.map((con) => (
            <li key={con.title}>
              <p className="text-xs font-semibold text-brand-text sm:text-sm">
                {con.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-brand-text-muted">
                {con.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CompareProsConsSection({
  left,
  right,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  return (
    <section
      id="pros-cons"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <Eyebrow>06 · Trade-offs</Eyebrow>
        <SectionTitle className="mt-1">Strengths & Considerations</SectionTitle>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CountryProsConsCard country={left} dotClass="bg-brand-primary" />
        <CountryProsConsCard country={right} dotClass="bg-brand-accent" />
      </div>
    </section>
  );
}

function CountryCitiesColumn({
  country,
  dotClass,
  isSignedIn,
}: {
  readonly country: CountryT;
  readonly dotClass: string;
  readonly isSignedIn: boolean;
}) {
  const planHref = paths.plans.getHref({ createSlug: country.slug });
  const startPlanHref = isSignedIn
    ? planHref
    : paths.auth.login.getHref(planHref);

  return (
    <div className="flex flex-col border border-brand-base/20 bg-brand-surface-light p-5">
      <div className="flex items-center gap-2 border-b border-brand-base/15 pb-3">
        <span className={`size-2.5 rounded-full ${dotClass}`} />
        <h3 className="text-base font-semibold tracking-tight text-brand-text">
          Where Retirees Live in {country.name}
        </h3>
      </div>

      <ul className="mt-3 flex-1 divide-y divide-brand-base/15">
        {country.cities.map((city) => (
          <li key={city.name} className="py-3 first:pt-1 last:pb-1">
            <p className="text-sm font-medium text-brand-text">{city.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-brand-text-muted">
              {city.description}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-base/15 pt-4">
        <Wouter.Link
          href={paths.explore.destination.getHref(country.slug)}
          className={buttonVariants({ variant: "inlineMuted", size: "inline" })}
        >
          Full {country.name} guide
        </Wouter.Link>

        <Wouter.Link
          href={startPlanHref}
          className={buttonVariants({
            variant: "primary",
            size: "sm",
            className: "px-4",
          })}
        >
          <Lucide.Plus className="size-3.5" />
          Start {country.name} plan
        </Wouter.Link>
      </div>
    </div>
  );
}

export function CompareCitiesSection({
  left,
  right,
}: {
  readonly left: CountryT;
  readonly right: CountryT;
}) {
  const session = useSession();
  const isSignedIn = session.tag === "Authenticated";

  return (
    <section
      id="cities"
      className="scroll-mt-8 border-t border-dashed border-brand-base/30 pt-10"
    >
      <div className="border-b border-brand-base/15 pb-3">
        <Eyebrow>07 · Places & Next Steps</Eyebrow>
        <SectionTitle className="mt-1">
          Popular Cities & Starting a Plan
        </SectionTitle>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CountryCitiesColumn
          country={left}
          dotClass="bg-brand-primary"
          isSignedIn={isSignedIn}
        />
        <CountryCitiesColumn
          country={right}
          dotClass="bg-brand-accent"
          isSignedIn={isSignedIn}
        />
      </div>
    </section>
  );
}
