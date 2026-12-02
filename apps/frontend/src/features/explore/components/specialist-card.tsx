import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { SaveIconButton } from "#/components/layouts/save-button";
import { Badge } from "#/components/ui/badge";
import { Card } from "#/components/ui/card";
import { Flag } from "#/components/ui/flag";
import { paths } from "#/config/paths";
import { findCountryBySlug } from "#/data/catalog";
import type { SpecialistT } from "#/types/specialist";

function SpecialistCardMedia({
  specialist,
  specialistHref,
  hasCountryBadge,
}: {
  readonly specialist: SpecialistT;
  readonly specialistHref: string;
  readonly hasCountryBadge: boolean;
}) {
  const country = Option.getOrUndefined(findCountryBySlug(specialist.country));

  return (
    <Card.Media aspect="cinema">
      <Wouter.Link href={specialistHref} className="block size-full">
        <img
          loading="lazy"
          src={specialist.coverImage}
          alt={specialist.name}
          className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
        />
      </Wouter.Link>

      {hasCountryBadge && country !== undefined && (
        <Wouter.Link
          href={paths.explore.destination.getHref(country.slug)}
          className="absolute top-2.5 left-2.5 inline-flex h-7 items-center gap-1.5 rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2.5 font-roboto-mono text-[10px] font-medium text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary"
        >
          <Flag code={country.code} label={country.name} size="xs" />
          <span>{country.name}</span>
        </Wouter.Link>
      )}

      <div className="absolute top-2.5 right-2.5">
        <SaveIconButton
          itemId={specialist.id}
          kind="Specialist"
          className="rounded-full"
        />
      </div>
    </Card.Media>
  );
}

export function ExploreSpecialistCard({
  specialist,
  hasCountryBadge = true,
}: {
  readonly specialist: SpecialistT;
  readonly hasCountryBadge?: boolean | undefined;
}) {
  const specialistHref = paths.explore.specialist.getHref(specialist.slug);

  return (
    <Card.Root className="h-full">
      <SpecialistCardMedia
        specialist={specialist}
        specialistHref={specialistHref}
        hasCountryBadge={hasCountryBadge}
      />

      <Card.Body>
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

        <div className="mt-3 flex flex-wrap gap-1.5">
          {specialist.tags.map((tag) => (
            <Badge key={tag} variant="tag">
              {tag}
            </Badge>
          ))}
        </div>

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-brand-text-muted">
          {specialist.description}
        </p>

        <Card.Footer>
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
        </Card.Footer>
      </Card.Body>
    </Card.Root>
  );
}
