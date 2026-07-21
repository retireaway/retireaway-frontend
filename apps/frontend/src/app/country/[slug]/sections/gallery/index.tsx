import type { CountryT } from "#/types/country";

export function Gallery({ country }: { country: CountryT }) {
  return (
    <>
      <div className="relative h-56 bg-neutral-200 lg:hidden">
        <img
          src={`/images/countries/${country.slug}/${country.slug}.webp`}
          className="absolute top-0 left-0 size-full object-cover object-center"
        />
      </div>
      <div className="hidden h-120 grid-cols-[8fr_2fr] gap-1 px-6 lg:grid">
        <div className="relative overflow-hidden rounded-s-md bg-neutral-200">
          <img
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            className="absolute top-0 left-0 size-full object-cover object-center"
          />
        </div>
        <div className="grid grid-rows-3 gap-1">
          <div className="relative overflow-hidden rounded-tr-md bg-neutral-200">
            <img
              src={`/images/countries/${country.slug}/${country.slug}.webp`}
              className="absolute top-0 left-0 size-full object-cover object-center"
            />
          </div>
          <div className="relative overflow-hidden bg-neutral-200">
            <img
              src={`/images/countries/${country.slug}/${country.slug}.webp`}
              className="absolute top-0 left-0 size-full object-cover object-center"
            />
          </div>
          <div className="relative overflow-hidden rounded-br-md bg-neutral-200">
            <img
              src={`/images/countries/${country.slug}/${country.slug}.webp`}
              className="absolute top-0 left-0 size-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </>
  );
}
