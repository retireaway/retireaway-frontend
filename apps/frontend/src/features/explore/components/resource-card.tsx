import * as Option from "effect/Option";
import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { SaveIconButton } from "#/components/layouts/save-button";
import { Badge } from "#/components/ui/badge";
import { Card } from "#/components/ui/card";
import { Flag } from "#/components/ui/flag";
import { LOCALE_DEFAULT } from "#/config/constants";
import { paths } from "#/config/paths";
import { findCountryById, findSpecialistById } from "#/data/catalog";
import type { ResourceT } from "#/types/resource";

let cachedMonthYearFormatter: Intl.DateTimeFormat | undefined;

function formatResourceDate(isoDate: string): string {
  cachedMonthYearFormatter ??= new Intl.DateTimeFormat(LOCALE_DEFAULT, {
    month: "short",
    year: "numeric",
  });
  return cachedMonthYearFormatter.format(new Date(isoDate));
}

function parseYoutubeVideoId(url: string): string | undefined {
  return Result.try({
    try: () => new URL(url).searchParams.get("v") ?? undefined,
    catch: () => undefined,
  }).pipe(Result.getOrUndefined);
}

function ResourceVideoMedia({
  videoId,
  title,
}: {
  readonly videoId: string;
  readonly title: string;
}) {
  return (
    <Card.Media aspect="video">
      <iframe
        // eslint-disable-next-line @eslint-react/dom-no-unsafe-iframe-sandbox
        sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="size-full border-0"
      />
    </Card.Media>
  );
}

function ResourceMetadataBadges({
  resource,
  hasTargetLink,
}: {
  readonly resource: ResourceT;
  readonly hasTargetLink: boolean;
}) {
  const targetCountry =
    resource.target.type === "Country"
      ? Option.getOrUndefined(findCountryById(resource.target.id))
      : undefined;
  const targetSpecialist =
    resource.target.type === "Specialist"
      ? Option.getOrUndefined(findSpecialistById(resource.target.id))
      : undefined;

  return (
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
      {hasTargetLink && targetCountry !== undefined && (
        <Wouter.Link
          href={paths.explore.destination.getHref(targetCountry.slug)}
          className="inline-flex items-center gap-1 border border-brand-primary/30 bg-brand-primary/10 px-2 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
        >
          <Flag
            code={targetCountry.code}
            label={targetCountry.name}
            size="xs"
            className="size-3"
          />
          <span>{targetCountry.name}</span>
        </Wouter.Link>
      )}

      {hasTargetLink && targetSpecialist !== undefined && (
        <Wouter.Link
          href={paths.explore.specialist.getHref(targetSpecialist.slug)}
          className="inline-flex items-center gap-1 border border-brand-primary/30 bg-brand-primary/10 px-2 py-0.5 font-roboto-mono text-[10px] font-medium text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
        >
          <Lucide.Briefcase className="size-2.5" />
          <span>{targetSpecialist.name}</span>
        </Wouter.Link>
      )}

      {resource.tags.slice(0, 3).map((tag) => (
        <Badge key={tag} variant="tag" className="capitalize">
          {tag}
        </Badge>
      ))}
    </div>
  );
}

export function ExploreResourceCard({
  resource,
  hasTargetLink = false,
  canEmbedVideo = false,
}: {
  readonly resource: ResourceT;
  readonly hasTargetLink?: boolean | undefined;
  readonly canEmbedVideo?: boolean | undefined;
}) {
  const isYoutube = resource.platform === "YouTube";
  const videoId = isYoutube ? parseYoutubeVideoId(resource.url) : undefined;

  return (
    <Card.Root className="h-full">
      {canEmbedVideo && isYoutube && videoId !== undefined && (
        <ResourceVideoMedia videoId={videoId} title={resource.title} />
      )}

      <Card.Body>
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
            {isYoutube ? (
              <Lucide.PlayCircle className="size-3.5 shrink-0 stroke-brand-accent" />
            ) : (
              <Lucide.BookOpen className="size-3.5 shrink-0 stroke-brand-primary" />
            )}
            <span className="truncate">{resource.platform}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{formatResourceDate(resource.date)}</span>
          </div>

          <SaveIconButton
            itemId={resource.id}
            kind="Resource"
            className="size-7 rounded-full"
          />
        </div>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 line-clamp-2 text-sm font-semibold leading-snug tracking-tight text-brand-text transition-colors hover:text-brand-primary"
        >
          {resource.title}
        </a>

        <ResourceMetadataBadges
          resource={resource}
          hasTargetLink={hasTargetLink}
        />

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-brand-text-muted">
          {resource.description}
        </p>

        <Card.Footer>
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
        </Card.Footer>
      </Card.Body>
    </Card.Root>
  );
}
