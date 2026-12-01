import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { useToggleSave } from "#/hooks";
import type { CountryT } from "#/types/country";
import type { SpecialistT } from "#/types/specialist";

const COUNTRY_BY_SLUG = new Map<string, CountryT>(
  (COUNTRIES as readonly CountryT[]).map((country) => [country.slug, country]),
);

type ExploreSpecialistCardProps = {
  readonly specialist: SpecialistT;
  readonly showCountryBadge?: boolean;
};

export function ExploreSpecialistCard({
  specialist,
  showCountryBadge = true,
}: ExploreSpecialistCardProps) {
  const country = COUNTRY_BY_SLUG.get(specialist.country);
  const specialistHref = `/explore/specialists/${specialist.slug}`;

  return (
    <article className="flex h-full flex-col border border-brand-base/20 bg-brand-surface-light">
      {/* Cover image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
        <Wouter.Link href={specialistHref} className="block size-full">
          <img
            loading="lazy"
            src={specialist.coverImage}
            alt={specialist.name}
            className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
          />
        </Wouter.Link>

        {showCountryBadge && country !== undefined && (
          <Wouter.Link
            href={`/explore/destinations/${country.slug}`}
            className="absolute top-2.5 left-2.5 inline-flex h-7 items-center gap-1.5 rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2.5 font-roboto-mono text-[10px] font-medium text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            <img
              src={`https://flagcdn.com/${country.code}.svg`}
              alt={country.name}
              className="size-3.5 rounded-full border border-brand-base/25 object-cover"
            />
            <span>{country.name}</span>
          </Wouter.Link>
        )}

        <div className="absolute top-2.5 right-2.5">
          <SaveSpecialistButton id={specialist.id} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="relative size-10 shrink-0 overflow-hidden border border-brand-base/20 bg-white p-1">
            <img
              loading="lazy"
              src={specialist.logo}
              alt={`${specialist.name} logo`}
              className="size-full object-contain object-center"
            />
          </div>

          <div className="min-w-0 flex-1">
            <Wouter.Link
              href={specialistHref}
              className="line-clamp-2 text-sm font-semibold tracking-tight text-brand-text transition-colors hover:text-brand-primary sm:text-base"
            >
              {specialist.name}
            </Wouter.Link>
            <p className="mt-0.5 truncate font-roboto-mono text-[10px] text-brand-text-light">
              {specialist.location}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {specialist.tags.map((tag) => (
            <span
              key={tag}
              className="border border-brand-base/15 bg-brand-surface/70 px-2 py-0.5 font-roboto-mono text-[10px] text-brand-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-brand-text-muted">
          {specialist.description}
        </p>

        {/* Languages + Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3.5">
            <span className="truncate font-roboto-mono text-[10px] text-brand-text-light">
              {specialist.languages.join(" · ")}
            </span>

            <Wouter.Link
              href={specialistHref}
              className="inline-flex shrink-0 items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
            >
              View profile
              <Lucide.ArrowRight className="size-3" />
            </Wouter.Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function SaveSpecialistButton({ id }: { readonly id: string }) {
  const [isSaved, isLoading, toggle] = useToggleSave(id, "Specialist");

  if (isLoading) {
    return (
      <button
        disabled
        type="button"
        aria-label="Updating bookmark"
        className="flex size-8 items-center justify-center rounded-full border border-brand-base/30 bg-brand-surface-light/95"
      >
        <Lucide.LoaderCircle className="size-3.5 animate-spin stroke-brand-text-muted" />
      </button>
    );
  }

  if (isSaved === undefined) {
    return undefined;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isSaved ? "Remove saved specialist" : "Save specialist"}
      className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors ${
        isSaved
          ? "border-brand-accent bg-brand-accent text-white"
          : "border-brand-base/30 bg-brand-surface-light/95 text-brand-text hover:border-brand-accent hover:text-brand-accent"
      }`}
    >
      <Lucide.Bookmark
        className={`size-3.5 ${isSaved ? "fill-current" : ""}`}
      />
    </button>
  );
}
