import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Searchbar } from "./components/search";
import { FilterChips, FilterModal, Filters } from "./components/filters";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import { CountryCardList } from "#/components/country-card";
import { useCountryFilters } from "#/hooks";
import { predicates, searchCountries } from "#/utils/country";
import { Page } from "#/components/page";
import { Chip } from "#/components/chip";

export function Explore() {
  const [parameters] = Wouter.useSearchParams();

  const [filters] = useCountryFilters();

  // eslint-disable-next-line unicorn/no-array-reduce
  const filtersCount = Object.values(filters).reduce((p, v) => {
    if (v === undefined) {
      return p;
    }

    if (Array.isArray(v)) {
      return p + v.length;
    }

    return p + 1;
  }, 0);

  const filtrate: readonly CountryT[] = React.useMemo(
    () =>
      COUNTRIES.filter(
        (country) =>
          //
          predicates.budget(country, filters.budget) &&
          predicates.affordability(country, filters.affordability) &&
          predicates.climate(country, filters.climate) &&
          predicates.english(country, filters.english) &&
          predicates.healthcare(country, filters.healthcare) &&
          predicates.infrastructure(country, filters.infrastructure) &&
          predicates.region(country, filters.region) &&
          predicates.safety(country, filters.safety) &&
          predicates.tags(country, filters.tags) &&
          predicates.tax(country, filters.tax) &&
          predicates.visa(country, filters.visa),
      ),
    [filters],
  );

  const searchValue = parameters.get("search");

  const searchResults = React.useMemo(
    () => searchCountries(filtrate, searchValue ?? ""),
    [searchValue, filtrate],
  );

  const [filterModal, setFilterModal] = React.useState(false);

  return (
    <Page>
      {filterModal && (
        <FilterModal
          handleClose={() => {
            setFilterModal(false);
          }}
        />
      )}

      <section className="mt-8 flex flex-col items-start justify-center p-6 lg:mt-0 lg:hidden lg:h-full lg:p-6 lg:text-left">
        <header className="w-full">
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-neutral-900 md:text-5xl lg:text-6xl">
            Explore
            <br />
            <span className="text-primary">Countries</span>
          </h1>

          <p className="mb-8 text-base leading-relaxed font-medium text-neutral-500 md:text-lg lg:mb-6">
            We've analyzed your lifestyle preferences to find the best countries
            for your next chapter.{" "}
            <span className="lg:inline">
              Discover places that align with your budget, climate, and
              community needs.
            </span>
          </p>

          <div className="flex flex-row gap-1 p-0">
            <div
              className="contents"
              onClick={() => {
                const element = document.querySelector("#hero");

                if (element === null) {
                  const message = `[control panel | scroll]: element with id "hero" not found`;
                  console.warn(message);
                  return;
                }

                const { height } = element.getBoundingClientRect();

                window.scrollTo({ behavior: "smooth", top: height - 0.5 });
              }}
            >
              <Searchbar />
            </div>

            <button
              type="button"
              onClick={() => {
                setFilterModal(true);
              }}
              className="contents"
            >
              <Chip
                color={filtersCount > 0 ? "accent" : "primary"}
                fill="dark"
                size="sm"
              >
                Filters{" "}
                {filtersCount > 0 ? (
                  <span className="mt-0.5 text-xs font-medium">
                    {filtersCount}
                  </span>
                ) : (
                  <Lucide.SlidersHorizontal className="size-4" />
                )}
              </Chip>
            </button>
          </div>
        </header>
      </section>

      <section className="flex w-full flex-col gap-0 bg-white lg:hidden">
        {filtersCount > 0 && (
          <div className="border-b-0 border-neutral-100 bg-white px-4 py-2">
            <FilterChips />
          </div>
        )}
      </section>

      <div className="mx-auto grid w-full max-w-280 grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-[300px_auto]">
        <section className="hidden flex-col gap-2 lg:flex">
          <Searchbar />

          <div className="flex h-min flex-col gap-8 rounded-xl border border-neutral-200 bg-white p-4">
            <Filters />
          </div>
        </section>

        <section className="flex min-h-240 flex-col gap-4 rounded-xl">
          <div className="hidden flex-col gap-4 lg:flex">
            <header>
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-neutral-900">
                Explore <span className="text-primary">Countries</span>
              </h1>
              <p className="text-left text-sm font-medium text-neutral-500">
                Showing {filtrate.length} countries
              </p>
            </header>
            {filtersCount > 0 && <FilterChips />}
          </div>

          <div className="lg:hidden">
            <p className="text-center text-sm font-medium text-neutral-500">
              Showing {filtrate.length} countries
            </p>
          </div>

          <CountryCardList countries={searchResults} />
        </section>
      </div>
    </Page>
  );
}
