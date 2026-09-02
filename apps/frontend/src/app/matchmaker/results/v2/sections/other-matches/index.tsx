import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import CRITERIA from "#/data/criteria.json" with { type: "json" };
import ANSWERS_TO_CRITERIA from "#/data/answers_to_criterion.json" with { type: "json" };
import { useMatchmaker } from "#/contexts/matchmaker";
import { rankCountries } from "#/utils/matchmaker";
import { CardX } from "#/app/matchmaker/results/v1";

export function OtherMatches() {
  const { responses } = useMatchmaker();

  const results = React.useMemo(() => {
    const ranked = rankCountries(COUNTRIES, responses).filter(
      (_) => _.score > 0,
    );
    // Limit to 3 runner-up matches (#2, #3, #4)
    if (ranked.length > 1) {
      return ranked.slice(1, 4);
    }
    // Fallback if accessed directly: show 3 sample top destinations
    const defaultSlugs = ["spain", "italy", "france"];
    const fallbackCountries = COUNTRIES.filter((c) =>
      defaultSlugs.includes(c.slug),
    );
    const fallbackScores = [84, 81, 79];
    return fallbackCountries.map((country, index) => ({
      country,
      score: fallbackScores[index] ?? 75,
      matchedCriteria: [
        "climate-mediterranean",
        "affordability-mid",
        "region-europe",
      ],
      totalCriteria: 3,
    }));
  }, [responses]);

  const selectedCriteriaSlugs = React.useMemo(
    () =>
      Object.values(responses)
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
    [responses],
  );

  return (
    <section className="relative mx-auto max-w-310 px-6 pt-2 pb-16 lg:px-8">
      {/* Container holding the 3 cards with paywall overlay */}
      <div className="relative overflow-hidden rounded-xl">
        {/* Single 3-Card Row */}
        <ul className="grid grid-cols-1 gap-4 select-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {results.map((result) => {
            const { country, score, matchedCriteria } = result;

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
                  cons={unmatchedCons.map((item) => item.description)}
                />
              </li>
            );
          })}
        </ul>

        {/* Paywall White Gradient Scrim Overlay (Opaque Bottom & Smooth Blur) */}
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center bg-linear-to-b from-white/10 via-white/85 via-40% to-white p-6 backdrop-blur-[3px]">
          {/* Centered Sign-In Content Box */}
          <div className="relative z-10 mx-auto flex max-w-md flex-col items-center gap-2.5 text-center">
            {/* Lock Icon Circle */}
            <div className="flex size-11 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary shadow-xs sm:size-12">
              <Lucide.LockKeyhole className="size-5 sm:size-6" />
            </div>

            {/* Title & Message */}
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold tracking-tight text-brand-text sm:text-2xl">
                Sign in to see all your matches
              </h3>
              <p className="text-xs leading-relaxed text-brand-text-muted sm:text-sm">
                Create a free account to view in-depth destination guides,
                compare side-by-side cost projections, and save customized
                roadmaps.
              </p>
            </div>

            {/* CTA Button */}
            <div className="w-full pt-1">
              <Wouter.Link href="~/auth/login" className="block w-full">
                <span className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand-primary px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-primary-dark hover:shadow-lg sm:text-base">
                  Sign in to view all matches
                  <Lucide.MoveRight className="size-4.5" />
                </span>
              </Wouter.Link>
            </div>

            {/* Sub-label */}
            <span className="text-[11px] font-medium text-brand-text-lighter">
              Free forever • No credit card required
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
