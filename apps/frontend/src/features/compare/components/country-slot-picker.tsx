import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { Badge } from "#/components/ui/badge";
import { Card } from "#/components/ui/card";
import { Field, NativeSelect, SearchInput } from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { Eyebrow } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import {
  findCountryBySlug,
  getAllCountriesAlphabetical,
} from "#/data/catalog";
import { useCurrency } from "#/lib/contexts/currency-context";
import type { CountryT } from "#/types/country";
import { formatFromUsd } from "#/utils/currency";

const SLOT_SUGGESTIONS_LIMIT = 6;

export function CountrySlotSelect({
  label,
  value,
  excludedId,
  onSelect,
}: {
  readonly label: string;
  readonly value: CountryT | undefined;
  readonly excludedId?: string | undefined;
  readonly onSelect: (country: CountryT) => void;
}) {
  const options = getAllCountriesAlphabetical().filter(
    (country) => country.id !== excludedId,
  );

  return (
    <Field.Root>
      <Field.MonoLabel>{label}</Field.MonoLabel>
      <NativeSelect
        value={value?.slug ?? ""}
        className="h-9"
        onChange={(event) => {
          Option.match(findCountryBySlug(event.target.value), {
            onNone() {
              // No-op when placeholder selected
            },
            onSome(picked) {
              onSelect(picked);
            },
          });
        }}
      >
        <option value="" disabled>
          Select a destination...
        </option>
        {options.map((country) => (
          <option key={country.id} value={country.slug}>
            {country.name} ({country.region})
          </option>
        ))}
      </NativeSelect>
    </Field.Root>
  );
}

export function EmptyCompareSlotCard({
  slotLabel,
  excludedId,
  suggestedCountries,
  onSelect,
}: {
  readonly slotLabel: string;
  readonly excludedId?: string | undefined;
  readonly suggestedCountries: readonly CountryT[];
  readonly onSelect: (country: CountryT) => void;
}) {
  const [query, setQuery] = React.useState("");
  const trimmed = query.trim().toLowerCase();

  const candidates =
    trimmed.length === 0
      ? suggestedCountries
          .filter((country) => country.id !== excludedId)
          .slice(0, SLOT_SUGGESTIONS_LIMIT)
      : getAllCountriesAlphabetical()
          .filter(
            (country) =>
              country.id !== excludedId &&
              (country.name.toLowerCase().includes(trimmed) ||
                country.region.toLowerCase().includes(trimmed)),
          )
          .slice(0, SLOT_SUGGESTIONS_LIMIT);

  return (
    <div className="flex h-full flex-col border border-dashed border-brand-base/30 bg-brand-surface/40 p-5">
      <Eyebrow>{slotLabel}</Eyebrow>
      <p className="mt-1.5 text-sm font-medium text-brand-text">
        Choose a destination to compare
      </p>

      <div className="mt-4">
        <SearchInput
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
          placeholder="Filter by country or region..."
        />
      </div>

      <ul className="mt-3 flex flex-col divide-y divide-brand-base/15 border-y border-brand-base/15">
        {candidates.map((country) => (
          <li key={country.id}>
            <button
              type="button"
              onClick={() => {
                onSelect(country);
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left transition-colors hover:text-brand-primary"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Flag code={country.code} label={country.name} size="xs" />
                <span className="truncate text-xs font-medium text-brand-text">
                  {country.name}
                </span>
                <span className="hidden font-roboto-mono text-[10px] text-brand-text-light sm:inline">
                  {country.region}
                </span>
              </span>
              <span className="shrink-0 font-roboto-mono text-[10px] text-brand-primary">
                Select
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MatchupCardMedia({
  slotLabel,
  dotClass,
  country,
  matchScore,
  onRemove,
}: {
  readonly slotLabel: string;
  readonly dotClass: string;
  readonly country: CountryT;
  readonly matchScore: number | undefined;
  readonly onRemove: () => void;
}) {
  return (
    <Card.Media className="aspect-[16/9]">
      <Wouter.Link
        href={paths.explore.destination.getHref(country.slug)}
        className="block size-full"
      >
        <img
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          alt={country.name}
          className="size-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
        />
      </Wouter.Link>

      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
        <Badge
          variant="pillSurface"
          className="h-7 gap-1.5 bg-brand-surface-light/95 px-2.5"
        >
          <span className={`size-2 rounded-full ${dotClass}`} />
          {slotLabel}
        </Badge>
        {matchScore !== undefined && (
          <Badge variant="pillPrimary" className="h-7 gap-1 px-2.5">
            <Lucide.Sparkles className="size-2.5" />
            {matchScore}% match
          </Badge>
        )}
      </div>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${country.name}`}
        className="absolute top-2.5 right-2.5 flex size-8 cursor-pointer items-center justify-center rounded-full border border-brand-base/30 bg-brand-surface-light/95 text-brand-text-muted transition-colors hover:border-brand-accent hover:text-brand-accent"
      >
        <Lucide.X className="size-3.5" />
      </button>
    </Card.Media>
  );
}

export function ActiveMatchupCard({
  slotLabel,
  dotClass,
  country,
  otherId,
  matchScore,
  onChange,
  onRemove,
}: {
  readonly slotLabel: string;
  readonly dotClass: string;
  readonly country: CountryT;
  readonly otherId?: string | undefined;
  readonly matchScore?: number | undefined;
  readonly onChange: (country: CountryT) => void;
  readonly onRemove: () => void;
}) {
  const [currency] = useCurrency();
  const destinationHref = paths.explore.destination.getHref(country.slug);

  return (
    <Card.Root>
      <MatchupCardMedia
        slotLabel={slotLabel}
        dotClass={dotClass}
        country={country}
        matchScore={matchScore}
        onRemove={onRemove}
      />

      <Card.Body className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Flag code={country.code} label={country.name} size="md" />
            <div className="min-w-0">
              <Wouter.Link
                href={destinationHref}
                className="block truncate text-lg font-semibold tracking-tight text-brand-text hover:text-brand-primary"
              >
                {country.name}
              </Wouter.Link>
              <p className="font-roboto-mono text-[10px] text-brand-text-light">
                {country.subregion} · {country.climate}
              </p>
            </div>
          </div>

          <span className="shrink-0 font-roboto-mono text-xs font-medium text-brand-text">
            {formatFromUsd(country.expenditure.couple, currency, "Exact")}/mo
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-brand-text-muted">
          {country.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="border-t border-brand-base/15 pt-3.5">
            <CountrySlotSelect
              label="Change destination"
              value={country}
              excludedId={otherId}
              onSelect={onChange}
            />
          </div>
        </div>
      </Card.Body>
    </Card.Root>
  );
}
