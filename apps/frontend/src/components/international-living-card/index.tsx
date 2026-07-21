import type { CountryT } from "#/types/country";
// @ts-expect-error TODO
import InternationalLivingLogo from "#/assets/svg/international-living-logo.svg?react";

export function InternationalLivingCard({ country }: { country: CountryT }) {
  return (
    <a
      target="_blank"
      href={`https://www.internationalliving.com/countries/${country.slug}`}
    >
      <div className="grid grid-cols-[6fr_4fr] gap-4 rounded-lg border border-neutral-400 p-4 shadow-md">
        <div>
          <p className="text-xl leading-none font-bold tracking-tight text-neutral-900">
            Learn more <br /> about{" "}
            <span className="text-il-blue"> {country.name}</span>!
          </p>

          <div className="h-2" />

          <p className="text-sm text-neutral-700">
            Get detailed insights, expat stories, reports from International
            Living.
          </p>

          <div className="h-4" />

          <div className="flex w-min flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-600 bg-il-yellow px-6 py-2 outline outline-il-blue/25">
            <span className="text-xs font-medium whitespace-nowrap text-neutral-900">
              Learn more
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative grow overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
            <img
              src={`/images/countries/${country.slug}/${country.slug}.webp`}
              className="absolute top-0 left-0 size-full object-cover object-center"
            />
          </div>

          <InternationalLivingLogo className="h-10 fill-il-blue stroke-il-blue" />
        </div>
      </div>
    </a>
  );
}
