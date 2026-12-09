import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { buttonVariants } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { cn } from "#/components/ui/cn";
import { Field, NativeSelect } from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { MetricGrid } from "#/components/ui/metric-grid";
import { Eyebrow } from "#/components/ui/typography";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import { paths } from "#/config/paths";
import {
  getAllCountries,
  getAllCountriesAlphabetical,
} from "#/data/catalog";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";
import { scoreCountryByCriteria } from "#/utils/matcher";

function useDestinationRailMeta(country: CountryT) {
  const [criteria] = useMatcher();
  const session = useSession();

  const hasCriteria = (
    Object.values(criteria) as Array<Option.Option<unknown>>
  ).some((entry) => Option.isSome(entry));
  const matchScore = hasCriteria
    ? scoreCountryByCriteria(country, criteria).score
    : undefined;

  const planHref = paths.plans.getHref({ createSlug: country.slug });
  const startPlanHref =
    session.tag === "Authenticated"
      ? planHref
      : paths.auth.login.getHref(planHref);

  return { matchScore, startPlanHref };
}

function DestinationRailMedia({
  country,
  matchScore,
  aspectClass,
}: {
  readonly country: CountryT;
  readonly matchScore: number | undefined;
  readonly aspectClass: string;
}) {
  return (
    <Card.Media className={cn("aspect-[16/10]", aspectClass)}>
      <img
        src={`/images/countries/${country.slug}/${country.slug}.webp`}
        alt={country.name}
        className="size-full object-cover object-center"
      />
      {matchScore !== undefined && (
        <Badge
          variant="pillPrimary"
          className="absolute top-2.5 left-2.5 h-7 gap-1 px-2.5"
        >
          <Lucide.Sparkles className="size-2.5" />
          {matchScore}% match
        </Badge>
      )}
    </Card.Media>
  );
}

function DestinationRailHeading({
  country,
  destinationHref,
}: {
  readonly country: CountryT;
  readonly destinationHref: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Flag code={country.code} label={country.name} size="md" />
      <div className="min-w-0">
        <Wouter.Link
          href={destinationHref}
          className="block truncate text-base font-semibold tracking-tight text-brand-text hover:text-brand-primary"
        >
          {country.name}
        </Wouter.Link>
        <p className="font-roboto-mono text-[10px] text-brand-text-light">
          {country.subregion} · {country.climate}
        </p>
      </div>
    </div>
  );
}

function DestinationRailFooter({
  destinationHref,
  startPlanHref,
}: {
  readonly destinationHref: string;
  readonly startPlanHref: string;
}) {
  return (
    <Card.Footer className="mt-4 pt-3.5">
      <Wouter.Link
        href={destinationHref}
        className={buttonVariants({ variant: "inlineMuted", size: "inline" })}
      >
        View guide
      </Wouter.Link>
      <Wouter.Link
        href={startPlanHref}
        className={buttonVariants({
          variant: "primary",
          size: "sm",
          className: "px-3.5",
        })}
      >
        <Lucide.Plus className="size-3.5" />
        Start plan
      </Wouter.Link>
    </Card.Footer>
  );
}

function DestinationMatchmakerCard({
  countryName,
  matchScore,
}: {
  readonly countryName: string;
  readonly matchScore: number | undefined;
}) {
  const totalCountries = getAllCountries().length;

  return (
    <section className="border border-brand-base/20 bg-brand-surface/50 p-4">
      <Eyebrow className="inline-flex items-center gap-1.5">
        <Lucide.Sparkles className="size-3 stroke-brand-accent" />
        Matchmaker
      </Eyebrow>
      <p className="mt-2 text-xs leading-relaxed text-brand-text-muted">
        {matchScore === undefined
          ? `Not sure if ${countryName} fits your lifestyle? Answer the ${String(MATCHMAKER_QUESTION_COUNT)}-question quiz to rank all ${String(totalCountries)} destinations.`
          : `${countryName} scores ${String(matchScore)}% against your matchmaker persona.`}
      </p>
      <Wouter.Link
        href={
          matchScore === undefined
            ? paths.matchmaker.quiz.getHref()
            : paths.matchmaker.rankings.getHref()
        }
        className={buttonVariants({
          variant: "inlinePrimary",
          size: "inline",
          className: "mt-3 gap-1",
        })}
      >
        <span>{matchScore === undefined ? "Take quiz" : "View rankings"}</span>
        <Lucide.ArrowRight className="size-3" />
      </Wouter.Link>
    </section>
  );
}

function DestinationCostBaselineGrid({ country }: { readonly country: CountryT }) {
  const [currency] = useCurrency();

  return (
    <MetricGrid.Root className="mt-4 grid-cols-2">
      <MetricGrid.Cell className="border-r px-3 py-2">
        <MetricGrid.Label>Single / mo</MetricGrid.Label>
        <MetricGrid.Value className="text-xs">
          {formatFromUsd(country.expenditure.single, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
      <MetricGrid.Cell className="px-3 py-2">
        <MetricGrid.Label>Couple / mo</MetricGrid.Label>
        <MetricGrid.Value className="text-xs">
          {formatFromUsd(country.expenditure.couple, currency, "Exact")}
        </MetricGrid.Value>
      </MetricGrid.Cell>
    </MetricGrid.Root>
  );
}

export function CalculatorInputDestinationRail({
  country,
  onSwitchCountry,
}: {
  readonly country: CountryT;
  readonly onSwitchCountry: (slug: string) => void;
}) {
  const { matchScore, startPlanHref } = useDestinationRailMeta(country);
  const destinationHref = paths.explore.destination.getHref(country.slug);

  return (
    <div className="flex flex-col gap-5">
      <Card.Root>
        <DestinationRailMedia
          country={country}
          matchScore={matchScore}
          aspectClass=""
        />
        <Card.Body className="p-4">
          <DestinationRailHeading
            country={country}
            destinationHref={destinationHref}
          />
          <DestinationCostBaselineGrid country={country} />
          <Field.Root className="mt-4">
            <Field.MonoLabel className="text-[9px]">
              Change Target Country
            </Field.MonoLabel>
            <NativeSelect
              value={country.slug}
              className="h-9 px-2.5"
              onChange={(event) => {
                onSwitchCountry(event.target.value);
              }}
            >
              {getAllCountriesAlphabetical().map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </NativeSelect>
          </Field.Root>
          <DestinationRailFooter
            destinationHref={destinationHref}
            startPlanHref={startPlanHref}
          />
        </Card.Body>
      </Card.Root>

      <DestinationMatchmakerCard
        countryName={country.name}
        matchScore={matchScore}
      />
    </div>
  );
}

export function CalculatorResultsDestinationCard({
  country,
}: {
  readonly country: CountryT;
}) {
  const { matchScore, startPlanHref } = useDestinationRailMeta(country);
  const destinationHref = paths.explore.destination.getHref(country.slug);

  return (
    <Card.Root>
      <DestinationRailMedia
        country={country}
        matchScore={matchScore}
        aspectClass="lg:aspect-[2/1]"
      />
      <Card.Body className="p-4">
        <DestinationRailHeading
          country={country}
          destinationHref={destinationHref}
        />
        <DestinationRailFooter
          destinationHref={destinationHref}
          startPlanHref={startPlanHref}
        />
      </Card.Body>
    </Card.Root>
  );
}
