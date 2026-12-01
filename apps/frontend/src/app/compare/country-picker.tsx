import * as React from "react";
import * as Lucide from "lucide-react";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";

const SORTED_COUNTRIES = (COUNTRIES as readonly CountryT[]).toSorted(
  (countryA, countryB) => countryA.name.localeCompare(countryB.name),
);

type CountrySelectProps = {
  readonly label: string;
  readonly value: CountryT | undefined;
  readonly excludedId?: string | undefined;
  readonly onSelect: (country: CountryT) => void;
};

export function CountrySelect({
  label,
  value,
  excludedId,
  onSelect,
}: CountrySelectProps) {
  const options = React.useMemo(
    () => SORTED_COUNTRIES.filter((country) => country.id !== excludedId),
    [excludedId],
  );

  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        {label}
      </span>
      <select
        value={value?.slug ?? ""}
        onChange={(event) => {
          const picked = SORTED_COUNTRIES.find(
            (country) => country.slug === event.target.value,
          );
          if (picked !== undefined) {
            onSelect(picked);
          }
        }}
        className="h-9 w-full border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text outline-none focus:border-brand-primary"
      >
        <option value="" disabled>
          Select a destination...
        </option>
        {options.map((country) => (
          <option key={country.id} value={country.slug}>
            {country.name} ({country.region})
          </option>
        ))}
      </select>
    </label>
  );
}

type EmptySlotCardProps = {
  readonly slotLabel: string;
  readonly excludedId?: string | undefined;
  readonly suggestedCountries: readonly CountryT[];
  readonly onSelect: (country: CountryT) => void;
};

export function EmptySlotCard({
  slotLabel,
  excludedId,
  suggestedCountries,
  onSelect,
}: EmptySlotCardProps) {
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const available = SORTED_COUNTRIES.filter(
      (country) => country.id !== excludedId,
    );

    if (trimmed.length === 0) {
      return suggestedCountries
        .filter((country) => country.id !== excludedId)
        .slice(0, 6);
    }

    return available
      .filter(
        (country) =>
          country.name.toLowerCase().includes(trimmed) ||
          country.region.toLowerCase().includes(trimmed),
      )
      .slice(0, 6);
  }, [query, excludedId, suggestedCountries]);

  return (
    <div className="flex h-full flex-col border border-dashed border-brand-base/30 bg-brand-surface/40 p-5">
      <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
        {slotLabel}
      </span>
      <p className="mt-1.5 text-sm font-medium text-brand-text">
        Choose a destination to compare
      </p>

      <div className="relative mt-4">
        <Lucide.Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-brand-text-lighter" />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
          placeholder="Filter by country or region..."
          className="h-9 w-full border border-brand-base/25 bg-brand-surface-light pr-3 pl-8.5 text-xs text-brand-text placeholder:text-brand-text-lighter focus:border-brand-primary focus:outline-none"
        />
      </div>

      <ul className="mt-3 flex flex-col divide-y divide-brand-base/15 border-y border-brand-base/15">
        {filtered.map((country) => (
          <li key={country.id}>
            <button
              type="button"
              onClick={() => {
                onSelect(country);
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2 py-2.5 text-left transition-colors hover:text-brand-primary"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <img
                  src={`https://flagcdn.com/${country.code}.svg`}
                  alt={country.name}
                  className="size-4 shrink-0 rounded-full border border-brand-base/25 object-cover"
                />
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
