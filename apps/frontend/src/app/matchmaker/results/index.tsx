import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import CRITERIA from "#/data/criteria.json" with { type: "json" };
import ANSWERS_TO_CRITERIA from "#/data/answers_to_criterion.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import { Page } from "#/components/page";
import { useMatchmaker } from "#/contexts/matchmaker";
import { rankCountries } from "#/utils/matchmaker";
import { useCompare } from "#/contexts/compare";

export function MatchmakerResults() {
  const { selectedAnswers } = useMatchmaker();

  const results = React.useMemo(
    () => rankCountries(COUNTRIES, selectedAnswers),
    [selectedAnswers],
  );

  const selectedCriteriaSlugs = React.useMemo(
    () =>
      Object.values(selectedAnswers)
        .flat()
        .flatMap(
          (answer) =>
            (
              ANSWERS_TO_CRITERIA as Record<
                string,
                { criteria: string[]; weight: number }
              >
            )[answer] ?? [],
        ),
    [selectedAnswers],
  );

  return (
    <Page>
      <div className="mx-auto flex w-full max-w-280 flex-col">
        <Hero />

        <main className="px-6 py-12 lg:py-16">
          <section className="animate-in fade-in slide-in-from-bottom-8 mb-20 duration-1000">
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
              {results.slice(0, 16).map((result) => {
                const { country, score, matchedCriteria } = result;

                console.log(score);

                const matchedPros = CRITERIA.filter((c) =>
                  matchedCriteria.includes(c.slug),
                ).map((c) => c.pro);

                const unmatchedCons = CRITERIA.filter(
                  (c) =>
                    selectedCriteriaSlugs.some((_) =>
                      _.criteria.includes(c.slug),
                    ) && !matchedCriteria.includes(c.slug),
                ).map((c) => c.con);
                return (
                  <li key={country.id}>
                    <CardX
                      country={country}
                      score={score}
                      pros={matchedPros}
                      cons={unmatchedCons}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
      </div>
    </Page>
  );
}

function Hero() {
  return (
    <section className="mt-8 flex flex-col items-start justify-center px-6 lg:mt-16 lg:text-left">
      <header className="w-full">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-4xl">
          Your
          <span className="text-primary"> Matches</span>
        </h1>

        <p className="mb-4 max-w-150 text-base leading-relaxed font-medium text-neutral-500 md:text-lg lg:mb-6">
          We've analyzed your lifestyle preferences to find the best countries
          for your next chapter. Discover places that align with your budget,
          climate, and community needs.
        </p>

        <div className="flex flex-row flex-wrap items-start justify-start gap-1 sm:flex-row">
          <Wouter.Link href="/matchmaker">
            <div className="flex items-center justify-center gap-1 rounded-full border border-transparent bg-primary px-4 py-2 text-xs font-bold whitespace-nowrap text-white">
              Retake Quiz
            </div>
          </Wouter.Link>

          <Wouter.Link href="/explore">
            <div className="flex items-center justify-center gap-1 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-neutral-500">
              Explore
            </div>
          </Wouter.Link>
        </div>
      </header>
    </section>
  );
}

export function CardX({
  country,
  cons,
  score,
}: {
  country: CountryT;
  score: number;
  pros: readonly string[];
  cons: readonly string[];
}) {
  const { toggleCountry, isCountrySelected } = useCompare();

  const isSelected = isCountrySelected(country.id);
  const isSaved = false;

  const toggleSave = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    console.log("saving match country");
  };

  return (
    <article
      className={`relative overflow-hidden rounded-md border p-2 outline-2 ${
        isSelected
          ? "border-accent outline-accent"
          : "border-neutral-200 bg-white outline-transparent"
      }`}
    >
      <div className="relative h-64 overflow-hidden rounded-md">
        <img
          loading="lazy"
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          className={`absolute top-0 right-0 size-full object-cover object-center`}
          alt={`scenic image of ${country.name}`}
        />
        <div className="absolute bottom-2 left-2 flex flex-row items-center justify-center gap-0.5">
          <div className="flex flex-row items-center gap-1 rounded-s-full rounded-e-full border border-neutral-400 bg-white px-3 py-2">
            <span className="text-xs leading-none font-bold text-neutral-700">
              {score}% match
            </span>
          </div>
        </div>
        <div className="absolute top-2 right-2 flex flex-row items-center justify-center gap-0.5">
          {isSelected ? (
            <button
              type="button"
              onClick={() => {
                toggleCountry(country);
              }}
              className="flex flex-row items-center gap-1 rounded-s-full rounded-e-full border border-accent bg-accent px-3 py-2"
            >
              <Lucide.Check className="size-3.5 stroke-white" />
              <span className="text-xs leading-none font-bold text-white">
                Compare
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                toggleCountry(country);
              }}
              className="flex flex-row items-center gap-1 rounded-s-full rounded-e-full border border-neutral-400 bg-white px-3 py-2"
            >
              <Lucide.GitCompareArrows className="size-3.5 text-neutral-700" />
              <span className="text-xs leading-none font-bold text-neutral-700">
                Compare
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleSave}
            className="flex size-8 items-center justify-center rounded-full border border-neutral-400 bg-white"
            aria-label={isSaved ? "Remove from saved" : "Save country"}
          >
            <Lucide.Heart
              className={`size-5 ${
                isSaved
                  ? "fill-red-500 stroke-neutral-700"
                  : "fill-none stroke-neutral-700"
              }`}
            />
          </button>
        </div>
      </div>

      <header className="px-2 py-4">
        <div className="mb-1 flex flex-row items-center justify-between gap-2">
          <h2 className="text-2xl leading-none font-bold text-neutral-800">
            {country.name}
          </h2>
        </div>

        <div className="mb-2 grid grid-cols-[auto_min-content_auto] items-center justify-start gap-2">
          <div className="flex flex-row items-center justify-center gap-0.5 truncate rounded-s-full rounded-e-full border-0 border-neutral-200 whitespace-nowrap">
            <Lucide.Globe className="size-4 text-neutral-700" />
            <p className="truncate text-sm font-semibold text-neutral-800">
              {country.region}
            </p>
          </div>

          <Lucide.CircleSmall className="size-2 shrink-0 text-neutral-700" />

          <div className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border-0 border-neutral-200 whitespace-nowrap">
            <Lucide.GlobeIcon className="size-4 text-neutral-700" />
            <span className="text-sm font-semibold text-neutral-700">
              {country.climate}
            </span>
          </div>
        </div>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed font-normal text-neutral-600">
          {country.description}
        </p>

        <div className="mb-4 rounded-md border border-neutral-100 bg-neutral-50">
          <ul className="flex h-48 scrollbar-none flex-col gap-1 overflow-y-auto p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-neutral-800 uppercase">
                Important caveats
              </span>
              <Lucide.CircleAlert className="size-4 stroke-neutral-800" />
            </div>
            <div />
            {cons.map((con) => (
              <li key={con} className="flex items-center gap-2">
                <Lucide.CircleSmall className="size-3 shrink-0 stroke-neutral-800" />
                <span className="text-sm font-medium text-neutral-600 first-letter:uppercase">
                  {con}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-1 p-2">
        <Wouter.Link href={`/country/${country.slug}`}>
          <div className="flex items-center justify-center rounded-full bg-black p-3 text-sm font-semibold whitespace-nowrap text-white">
            View Details
          </div>
        </Wouter.Link>
      </div>
    </article>
  );
}
