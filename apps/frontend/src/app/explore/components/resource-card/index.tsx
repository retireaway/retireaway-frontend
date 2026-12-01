import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import { useToggleSave } from "#/hooks";
import type { CountryT } from "#/types/country";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

const COUNTRY_BY_ID = new Map<string, CountryT>(
  (COUNTRIES as readonly CountryT[]).map((country) => [country.id, country]),
);

const SPECIALIST_BY_ID = new Map<string, SpecialistT>(
  (SPECIALISTS as readonly SpecialistT[]).map((specialist) => [
    specialist.id,
    specialist,
  ]),
);

function getYoutubeVideoId(url: string): string | undefined {
  try {
    const parsed = new URL(url);
    return parsed.searchParams.get("v") ?? undefined;
  } catch {
    return undefined;
  }
}

type ExploreResourceCardProps = {
  readonly resource: ResourceT;
  readonly showTargetLink?: boolean;
  readonly allowVideoEmbed?: boolean;
};

export function ExploreResourceCard({
  resource,
  showTargetLink = false,
  allowVideoEmbed = false,
}: ExploreResourceCardProps) {
  const isYoutube = resource.platform === "YouTube";
  const videoId = isYoutube ? getYoutubeVideoId(resource.url) : undefined;
  const targetCountry =
    resource.target.type === "Country"
      ? COUNTRY_BY_ID.get(resource.target.id)
      : undefined;
  const targetSpecialist =
    resource.target.type === "Specialist"
      ? SPECIALIST_BY_ID.get(resource.target.id)
      : undefined;

  return (
    <article className="flex h-full flex-col border border-brand-base/20 bg-brand-surface-light">
      {/* Optional embedded video preview for YouTube resources on detail pages */}
      {allowVideoEmbed && isYoutube && videoId !== undefined && (
        <div className="aspect-video w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface">
          <iframe
            // eslint-disable-next-line @eslint-react/dom-no-unsafe-iframe-sandbox
            sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={resource.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="size-full border-0"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Platform + Date + Save */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            {isYoutube ? (
              <Lucide.PlayCircle className="size-3.5 shrink-0 stroke-brand-accent" />
            ) : (
              <Lucide.BookOpen className="size-3.5 shrink-0 stroke-brand-primary" />
            )}
            <span className="truncate">{resource.platform}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">
              {DATE_FORMATTER.format(new Date(resource.date))}
            </span>
          </div>

          <SaveResourceButton id={resource.id} />
        </div>

        {/* Title */}
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 line-clamp-2 text-sm font-semibold leading-snug tracking-tight text-brand-text transition-colors hover:text-brand-primary"
        >
          {resource.title}
        </a>

        {/* Target chip + tags */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {showTargetLink && targetCountry !== undefined && (
            <Wouter.Link
              href={`/explore/destinations/${targetCountry.slug}`}
              className="inline-flex items-center gap-1 border border-brand-primary/30 bg-brand-primary/10 px-2 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
            >
              <img
                src={`https://flagcdn.com/${targetCountry.code}.svg`}
                alt={targetCountry.name}
                className="size-3 rounded-full object-cover"
              />
              <span>{targetCountry.name}</span>
            </Wouter.Link>
          )}

          {showTargetLink && targetSpecialist !== undefined && (
            <Wouter.Link
              href={`/explore/specialists/${targetSpecialist.slug}`}
              className="inline-flex items-center gap-1 border border-brand-primary/30 bg-brand-primary/10 px-2 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
            >
              <Lucide.Briefcase className="size-2.5" />
              <span>{targetSpecialist.name}</span>
            </Wouter.Link>
          )}

          {resource.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="border border-brand-base/15 bg-brand-surface/70 px-2 py-0.5 font-roboto-mono text-[10px] text-brand-text-muted capitalize"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-brand-text-muted">
          {resource.description}
        </p>

        {/* Footer */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3">
            <span className="truncate font-roboto-mono text-[10px] text-brand-text-light">
              {resource.author}
            </span>

            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
            >
              {isYoutube ? "Watch video" : "Open guide"}
              <Lucide.ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function SaveResourceButton({ id }: { readonly id: string }) {
  const [isSaved, isLoading, toggle] = useToggleSave(id, "Resource");

  if (isLoading) {
    return (
      <button
        disabled
        type="button"
        aria-label="Updating bookmark"
        className="flex size-7 items-center justify-center rounded-full border border-brand-base/25 bg-brand-surface-light"
      >
        <Lucide.LoaderCircle className="size-3 animate-spin stroke-brand-text-muted" />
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
      aria-label={isSaved ? "Remove saved resource" : "Save resource"}
      className={`flex size-7 cursor-pointer items-center justify-center rounded-full border transition-colors ${
        isSaved
          ? "border-brand-accent bg-brand-accent text-white"
          : "border-brand-base/25 bg-brand-surface-light text-brand-text-muted hover:border-brand-accent hover:text-brand-accent"
      }`}
    >
      <Lucide.Bookmark
        className={`size-3 ${isSaved ? "fill-current" : ""}`}
      />
    </button>
  );
}
