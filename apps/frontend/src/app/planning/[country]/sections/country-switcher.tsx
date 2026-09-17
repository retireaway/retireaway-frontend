import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import COUNTRIES from "#/data/countries.json" with { type: "json" };

type CountrySwitcherProps = {
  currentCountry: CountryT;
};

export function CountrySwitcher({ currentCountry }: CountrySwitcherProps) {
  // Show popular alternatives excluding current
  const popularSlugs = new Set([
    "portugal",
    "spain",
    "thailand",
    "mexico",
    "panama",
    "costa-rica",
    "italy",
    "greece",
  ]);

  const alternatives = COUNTRIES.filter(
    (c) => popularSlugs.has(c.slug) && c.slug !== currentCountry.slug
  ).slice(0, 6);

  return (
    <section className="mx-auto max-w-310 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 border-t border-brand-base/10">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold tracking-widest text-brand-primary uppercase">
            Other Destinations
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
            Explore other country planning roadmaps
          </h2>
        </div>

        <Wouter.Link
          href="/matchmaker"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary no-underline hover:underline sm:text-sm"
        >
          <span>Not sure where? Try our Matchmaker</span>
          <Lucide.ArrowRight className="size-4" />
        </Wouter.Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {alternatives.map((c) => (
          <Wouter.Link
            key={c.id}
            href={`/planning/${c.slug}`}
            className="group flex flex-col gap-2 rounded-2xl border border-brand-base/10 bg-brand-surface-light p-3.5 shadow-2xs no-underline transition-all hover:border-brand-primary/40 hover:bg-white hover:shadow-md"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-neutral-200">
              <img
                src={`/images/countries/${c.slug}/${c.slug}.webp`}
                alt={c.name}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
                <img
                  src={`https://flagcdn.com/w40/${c.code.toLowerCase()}.png`}
                  alt={c.name}
                  className="size-4 rounded-full object-cover shadow-xs"
                />
                <span className="text-xs font-bold text-white drop-shadow-xs">
                  {c.name}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-brand-text-muted">
              <span>{`$${c.expenditure.single.toLocaleString()}/mo`}</span>
              <span className="font-semibold text-brand-primary group-hover:underline">
                Roadmap →
              </span>
            </div>
          </Wouter.Link>
        ))}
      </div>
    </section>
  );
}
