import { assert } from "chai";
import * as Lucide from "lucide-react";
import { type MatchResultT } from "#/utils/matchmaker";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import CRITERIA from "#/data/criteria.json" with { type: "json" };

export function Slot3({
  match,
  selectedCriteria,
}: {
  match: MatchResultT;
  selectedCriteria: readonly string[];
}) {
  const _ = match.matchedCriteria.map((slug) => {
    const found = CRITERIA.find((item) => item.slug === slug);
    assert.isDefined(found, `Criteria ${slug} not found`);
    return found;
  });

  return (
    <article className="rounded-xl border border-brand-base/10 p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-brand-base/10 pb-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-bold tracking-tight text-brand-text sm:text-lg">
            Why {match.country.name} is perfect for you
          </h3>

          <p className="text-xs text-brand-text-muted">
            Ranked #1 across {COUNTRIES.length}+ destinations for your lifestyle
            preferences
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-s-full rounded-e-full border border-brand-primary/20 bg-brand-primary/5 px-4 py-2">
          <p className="text-2xl font-extrabold tracking-tight text-brand-primary">
            {match.score}
          </p>

          <div className="flex flex-col border-l border-brand-primary/20 pl-2 text-[10px] leading-tight">
            <p className="font-bold text-brand-primary">Match Score</p>
            <p className="text-brand-text-muted">
              {match.matchedCriteria.length}/{selectedCriteria.length} Matched
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
        {_.slice(0, 6).map((item) => (
          <div
            key={item.slug}
            className="flex flex-col gap-1 rounded-lg border border-brand-base/10 bg-brand-surface/60 p-2"
          >
            <div className="flex items-center gap-1">
              <Lucide.Globe className="size-3.5 stroke-brand-accent" />

              <h4 className="text-xs font-semibold tracking-wider text-brand-accent capitalize">
                {item.pro.title}
              </h4>
            </div>

            <p className="line-clamp-1 text-xs font-medium text-brand-text">
              {item.pro.description}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
