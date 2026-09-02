import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";

export function Slot1({ country }: { country: CountryT }) {
  return (
    <div className="relative flex min-h-100 items-end overflow-hidden rounded-xl px-4 py-6 lg:min-h-60">
      <img
        src={`/images/countries/${country.slug}/${country.slug}.webp`}
        alt="Portugal"
        className="absolute inset-0 size-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-linear-to-b from-black/0 via-black/50 to-black" />

      <div className="relative flex w-full flex-col items-center gap-2">
        <div className="relative size-14 overflow-hidden rounded-full border-4 border-white">
          <img
            src={`https://flagcdn.com/w80/${country.code}.png`}
            srcSet={`https://flagcdn.com/w160/${country.code}.png 2x`}
            alt={`${country.name} flag`}
            className="absolute inset-0 size-full object-cover object-center"
          />
        </div>

        <div className="flex flex-col items-center gap-1">
          <h2 className="w-full text-center text-2xl font-extrabold tracking-tighter text-white uppercase sm:text-3xl">
            {country.name}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-white drop-shadow-md">
            <div className="flex items-center gap-0.5">
              <p className="border-b border-white text-xs font-semibold text-white lg:text-sm">
                {country.subregion}
              </p>
            </div>

            <Lucide.CircleSmall className="size-2 fill-white stroke-white" />

            <div className="flex items-center gap-0.5">
              <p className="border-b border-white text-xs font-semibold text-white lg:text-sm">
                {country.climate}
              </p>
            </div>
          </div>
        </div>

        <p className="line-clamp-2 max-w-84 text-center text-sm font-medium text-white/90">
          {country.description}
        </p>

        <div className="w-full max-w-80 pt-4">
          <Wouter.Link
            href={`~/country/${country.slug}`}
            className="block w-full"
          >
            <div className="flex items-center justify-center gap-2 rounded-full bg-brand-primary-light px-6 py-3">
              <p className="text-xs font-semibold tracking-wide text-brand-primary-dark sm:text-sm">
                Explore {country.name}
              </p>

              <Lucide.ArrowRight className="size-4 stroke-brand-primary-dark" />
            </div>
          </Wouter.Link>
        </div>
      </div>
    </div>
  );
}
