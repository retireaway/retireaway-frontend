import React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";
import { useToggleSave } from "#/hooks";
import { ICONS } from "#/config";

export function CountryCard({ country }: { country: CountryT }) {
  const formatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    style: "currency",
    currency: "USD",
  });

  const [isSelected, setIsSelected] = React.useState(false);

  function toggleIsSelected() {
    setIsSelected((value) => !value);
  }

  return (
    <article
      className={`relative overflow-hidden rounded-md border p-2 outline-2 ${
        isSelected
          ? "border-accent outline-accent"
          : "border-neutral-300 bg-white outline-transparent"
      }`}
    >
      <div className="relative h-64 overflow-hidden rounded-sm">
        <img
          loading="lazy"
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          className={`absolute top-0 right-0 size-full object-cover object-center`}
          alt={`scenic image of ${country.name}`}
        />
        <div className="absolute top-2 right-2 flex flex-row items-center justify-center gap-0.5">
          {isSelected ? (
            <button
              type="button"
              onClick={toggleIsSelected}
              className="border-accent bg-accent flex flex-row items-center gap-1 rounded-s-full rounded-e-full border px-3 py-2 transition-all active:scale-95"
            >
              <Lucide.Check className="size-3.5 stroke-white" />
              <span className="text-xs leading-none font-bold text-white">
                Compare
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleIsSelected}
              className="flex flex-row items-center gap-1 rounded-s-full rounded-e-full border border-neutral-400 bg-white px-3 py-2 transition-all hover:bg-neutral-50 active:scale-95"
            >
              <Lucide.GitCompareArrows className="size-3.5 text-neutral-700" />
              <span className="text-xs leading-none font-bold text-neutral-700">
                Compare
              </span>
            </button>
          )}

          <ButtonToggleCountry id={country.id} />
        </div>
      </div>

      <header className="px-2 py-4">
        <div className="mb-1 flex flex-row items-center justify-between gap-2">
          <h2 className="text-2xl leading-none font-bold text-neutral-800">
            {country.name}
          </h2>
        </div>

        <div className="mb-2 flex flex-row flex-wrap items-center justify-start gap-2">
          <FactChip icon={Lucide.Globe} text={country.region} />

          <Lucide.CircleSmall className="size-2 text-neutral-700" />

          <FactChip icon={ICONS.get(country.climate)} text={country.climate} />
        </div>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed font-normal text-neutral-700">
          {country.description}
        </p>

        <div className="group/calculator relative mb-4 flex flex-col gap-3 rounded-lg border border-neutral-200 p-3 transition-all hover:border-primary/30 hover:bg-primary/5">
          <Wouter.Link
            href={`/calculator/${country.id}`}
            className="absolute inset-0 z-10"
          />

          <div className="flex flex-row items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1 text-neutral-500">
                <Lucide.UserRound className="size-3.5" />
                <span className="text-[10px] font-bold tracking-wider uppercase">
                  Single
                </span>
              </div>
              <span className="text-lg font-bold text-neutral-800">
                {formatter.format(country.expenditure.single)}
                <span className="text-xs font-medium text-neutral-500">
                  /mo
                </span>
              </span>
            </div>

            <div className="h-8 w-px bg-neutral-200" />

            <div className="flex flex-col gap-0.5">
              <div className="flex items-center justify-end gap-1 text-neutral-500">
                <Lucide.UsersRound className="size-3.5" />
                <span className="text-[10px] font-bold tracking-wider uppercase">
                  Couple
                </span>
              </div>
              <span className="text-lg font-bold text-neutral-800">
                {formatter.format(country.expenditure.couple)}
                <span className="text-xs font-medium text-neutral-500">
                  /mo
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 border-t border-neutral-200/60 pt-2">
            <Lucide.Calculator className="size-3.5" />
            <span className="text-xs font-medium text-neutral-800">
              Find your retirement costs
            </span>
            <Lucide.MoveRight className="ml-auto size-4 opacity-100" />
          </div>
        </div>

        <div className="bg-neutral grid grid-cols-2 gap-x-8 gap-y-4 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
          {Object.entries(country.ratings).map(([name, { grade }]) => {
            const mappings: Record<string, string> = {
              healthcareQuality: "Health",
              personalSafety: "Safety",
              visaEase: "Visa",
              infrastructure: "Infrastructure",
              politicalStability: "Stability",
              taxEnvironment: "Tax",
            };

            const formattedLabel = mappings[name];

            if (formattedLabel === undefined) {
              return undefined;
            }

            return (
              <RatingChip
                key={name}
                icon={ICONS.get(formattedLabel)}
                text={formattedLabel}
                grade={grade}
              />
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-1 p-2">
        <Wouter.Link href={`/country/${country.slug}`}>
          <div className="flex items-center justify-center rounded-full bg-black p-3 text-sm font-semibold whitespace-nowrap text-white transition-all hover:bg-primary hover:shadow-lg active:scale-95">
            View details
          </div>
        </Wouter.Link>
      </div>
    </article>
  );
}

export function ButtonToggleCountry({ id }: { id: string }) {
  const [isSaved, loading, toggle] = useToggleSave(id, "Country");

  if (loading) {
    return (
      <button
        disabled
        type="button"
        className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white"
      >
        <Lucide.LoaderCircle className="size-5 animate-spin stroke-neutral-800" />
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
      className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white"
    >
      {isSaved ? (
        <Lucide.Heart className="size-5 fill-red-500 stroke-neutral-800" />
      ) : (
        <Lucide.Heart className="size-5 stroke-neutral-800" />
      )}
    </button>
  );
}

export function FactChip({
  icon: Icon,
  text,
}: {
  icon?: undefined | Lucide.LucideIcon;
  text: string;
}) {
  return (
    <div className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border-0 border-neutral-200 whitespace-nowrap">
      {Icon && (
        <Icon className="size-4 shrink-0 stroke-neutral-800 lg:size-4" />
      )}
      <span className="text-sm font-semibold text-neutral-800">{text}</span>
    </div>
  );
}

function RatingChip({
  icon: Icon,
  text,
  grade,
}: {
  icon?: Lucide.LucideIcon | undefined;
  text: string;
  grade: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="size-4 shrink-0 stroke-neutral-400" />}
        <span className="text-xs font-semibold text-neutral-600">{text}</span>
      </div>
      <span className={"text-sm font-bold text-neutral-800"}>{grade}</span>
    </div>
  );
}

export function CountryCardList({
  countries,
}: {
  countries: readonly CountryT[];
}) {
  if (countries.length === 0) {
    return (
      <div className="mx flex h-100 flex-col items-center justify-center gap-2">
        <Lucide.GlobeX className="size-10 stroke-neutral-400" />
        <span className="text-base font-normal text-neutral-400 capitalize">
          no matching countries
        </span>
      </div>
    );
  }

  return (
    <ul className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2">
      {countries.map((country) => (
        <li key={country.id}>
          <CountryCard country={country} />
        </li>
      ))}
    </ul>
  );
}
