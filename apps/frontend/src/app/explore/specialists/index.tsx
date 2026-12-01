import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { ExploreSpecialistCard } from "../components/specialist-card";
import { AppFrame } from "#/components/app-frame";
import { useSession } from "#/contexts/session";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import type { CountryT } from "#/types/country";
import type { SpecialistT } from "#/types/specialist";

const ALL_SPECIALISTS = SPECIALISTS as readonly SpecialistT[];

const COUNTRY_BY_SLUG = new Map<string, CountryT>(
  (COUNTRIES as readonly CountryT[]).map((country) => [country.slug, country]),
);

const AVAILABLE_COUNTRIES: readonly CountryT[] = [
  ...new Set(ALL_SPECIALISTS.map((specialist) => specialist.country)),
]
  .map((slug) => COUNTRY_BY_SLUG.get(slug))
  .filter((country): country is CountryT => country !== undefined)
  .toSorted((countryA, countryB) => countryA.name.localeCompare(countryB.name));

const AVAILABLE_LANGUAGES: readonly string[] = [
  ...new Set(ALL_SPECIALISTS.flatMap((specialist) => specialist.languages)),
].toSorted((langA, langB) => langA.localeCompare(langB));

const SPECIALTY_GROUPS = [
  { id: "immigration", label: "Immigration & Visas", keywords: ["visa", "immigration", "migration"] },
  { id: "tax", label: "Tax & Finance", keywords: ["tax", "finance", "financial", "wealth"] },
  { id: "relocation", label: "Relocation & Consulting", keywords: ["relocation", "expat", "tours", "lifestyle", "consulting"] },
  { id: "legal", label: "Legal & Real Estate", keywords: ["law", "real estate", "property"] },
] as const;

function doesMatchSpecialtyGroup(
  specialist: SpecialistT,
  groupId: string,
): boolean {
  const group = SPECIALTY_GROUPS.find((item) => item.id === groupId);
  if (group === undefined) {
    return true;
  }

  return specialist.tags.some((tag) => {
    const lower = tag.toLowerCase();
    return group.keywords.some((keyword) => lower.includes(keyword));
  });
}

export function ExploreSpecialists() {
  const session = useSession();
  const [, setLocation] = Wouter.useLocation();
  const [parameters, setParameters] = Wouter.useSearchParams();

  const searchValue = parameters.get("search") ?? "";
  const selectedCountry = parameters.get("country") ?? "";
  const selectedSpecialty = parameters.get("specialty") ?? "";
  const selectedLanguage = parameters.get("language") ?? "";

  const savedSpecialistIds = React.useMemo(() => {
    const ids = new Set<string>();
    if (session.tag === "Authenticated" && session.profile !== undefined) {
      for (const [id, entry] of Object.entries(session.profile.saved)) {
        if (entry.kind === "Specialist") {
          ids.add(id);
        }
      }
    }

    return ids;
  }, [session]);

  const filteredSpecialists = React.useMemo(() => {
    const query = searchValue.trim().toLowerCase();

    return ALL_SPECIALISTS.filter((specialist) => {
      if (
        selectedCountry.length > 0 &&
        specialist.country !== selectedCountry
      ) {
        return false;
      }

      if (
        selectedSpecialty.length > 0 &&
        !doesMatchSpecialtyGroup(specialist, selectedSpecialty)
      ) {
        return false;
      }

      if (
        selectedLanguage.length > 0 &&
        !specialist.languages.includes(selectedLanguage)
      ) {
        return false;
      }

      if (query.length > 0) {
        const countryName =
          COUNTRY_BY_SLUG.get(specialist.country)?.name.toLowerCase() ?? "";
        const haystack = [
          specialist.name,
          specialist.description,
          specialist.location,
          countryName,
          ...specialist.tags,
          ...specialist.languages,
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(query);
      }

      return true;
    }).toSorted((specialistA, specialistB) => {
      const savedRankA = savedSpecialistIds.has(specialistA.id) ? 1 : 0;
      const savedRankB = savedSpecialistIds.has(specialistB.id) ? 1 : 0;
      if (savedRankA !== savedRankB) {
        return savedRankB - savedRankA;
      }

      return specialistA.name.localeCompare(specialistB.name);
    });
  }, [
    searchValue,
    selectedCountry,
    selectedSpecialty,
    selectedLanguage,
    savedSpecialistIds,
  ]);

  const activeFiltersCount =
    (selectedCountry.length > 0 ? 1 : 0) +
    (selectedSpecialty.length > 0 ? 1 : 0) +
    (selectedLanguage.length > 0 ? 1 : 0);

  function updateParameter(key: string, value: string) {
    const next = new URLSearchParams(parameters);
    if (value.length === 0) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setParameters(next, { replace: true });
  }

  function handleResetAll() {
    const next = new URLSearchParams(parameters);
    next.delete("search");
    next.delete("country");
    next.delete("specialty");
    next.delete("language");
    setParameters(next, { replace: true });
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={[
        {
          label: "Explore",
          onClick() {
            setLocation("/explore");
          },
        },
        { label: "Specialists" },
      ]}
      wide
    >
      {/* Page Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-brand-base/30 pb-6">
        <div>
          <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
            Explore Specialists
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-brand-text-muted sm:text-sm">
            Find vetted immigration lawyers, cross-border tax advisers, and
            relocation firms across key retirement destinations.
          </p>
        </div>

        <span className="font-roboto-mono text-xs text-brand-text-muted">
          Showing {filteredSpecialists.length} of {ALL_SPECIALISTS.length}
        </span>
      </header>

      {/* Main 2-column split */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar Filters */}
        <aside className="flex flex-col gap-5 border-b border-dashed border-brand-base/30 pb-6 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
          {/* Search */}
          <div className="relative">
            <Lucide.Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-brand-text-lighter" />
            <input
              type="search"
              value={searchValue}
              onChange={(event) => {
                updateParameter("search", event.target.value);
              }}
              placeholder="Search firm, service, city..."
              className="h-9 w-full border border-brand-base/25 bg-brand-surface-light pr-3 pl-8.5 text-xs text-brand-text placeholder:text-brand-text-lighter focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between border-b border-brand-base/15 pb-3">
            <span className="font-roboto-mono text-[10px] font-medium tracking-wider text-brand-text-light uppercase">
              Filters{" "}
              {activeFiltersCount > 0 ? `(${String(activeFiltersCount)})` : ""}
            </span>
            {(activeFiltersCount > 0 || searchValue.length > 0) && (
              <button
                type="button"
                onClick={handleResetAll}
                className="cursor-pointer font-roboto-mono text-[10px] text-brand-accent underline underline-offset-2"
              >
                Reset
              </button>
            )}
          </div>

          {/* Country filter */}
          <div>
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Destination
            </span>
            <ul className="mt-2.5 flex flex-wrap gap-1.5 lg:flex-col lg:gap-1">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    updateParameter("country", "");
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between border px-2.5 py-1.5 text-left font-roboto-mono text-xs transition-colors ${
                    selectedCountry.length === 0
                      ? "border-brand-primary bg-brand-primary text-white"
                      : "border-brand-base/20 bg-brand-surface-light text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text"
                  }`}
                >
                  <span>All destinations</span>
                  <span className="text-[10px] opacity-75">
                    {ALL_SPECIALISTS.length}
                  </span>
                </button>
              </li>

              {AVAILABLE_COUNTRIES.map((country) => {
                const isSelected = selectedCountry === country.slug;
                const count = ALL_SPECIALISTS.filter(
                  (specialist) => specialist.country === country.slug,
                ).length;

                return (
                  <li key={country.id}>
                    <button
                      type="button"
                      onClick={() => {
                        updateParameter(
                          "country",
                          isSelected ? "" : country.slug,
                        );
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 border px-2.5 py-1.5 text-left font-roboto-mono text-xs transition-colors ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary text-white"
                          : "border-brand-base/20 bg-brand-surface-light text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <img
                          src={`https://flagcdn.com/${country.code}.svg`}
                          alt={country.name}
                          className="size-3.5 shrink-0 rounded-full object-cover"
                        />
                        <span className="truncate">{country.name}</span>
                      </span>
                      <span className="text-[10px] opacity-75">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Specialty filter */}
          <div className="border-t border-brand-base/15 pt-4">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Specialty
            </span>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {SPECIALTY_GROUPS.map((group) => {
                const isSelected = selectedSpecialty === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      updateParameter(
                        "specialty",
                        isSelected ? "" : group.id,
                      );
                    }}
                    className={`cursor-pointer border px-2.5 py-1 font-roboto-mono text-[11px] transition-colors ${
                      isSelected
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-brand-base/20 bg-brand-surface-light text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language filter */}
          <div className="border-t border-brand-base/15 pt-4">
            <span className="block font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Language
            </span>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {AVAILABLE_LANGUAGES.map((language) => {
                const isSelected = selectedLanguage === language;
                return (
                  <button
                    key={language}
                    type="button"
                    onClick={() => {
                      updateParameter(
                        "language",
                        isSelected ? "" : language,
                      );
                    }}
                    className={`cursor-pointer border px-2.5 py-1 font-roboto-mono text-[11px] transition-colors ${
                      isSelected
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-brand-base/20 bg-brand-surface-light text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text"
                    }`}
                  >
                    {language}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Results */}
        <section className="min-w-0">
          {filteredSpecialists.length === 0 ? (
            <div className="border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center">
              <p className="text-sm font-medium text-brand-text">
                No matching specialists
              </p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted">
                Adjust your search or clear filters to browse all vetted firms.
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="mt-5 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                <Lucide.RotateCcw className="size-3.5" />
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredSpecialists.map((specialist) => (
                <li key={specialist.id}>
                  <ExploreSpecialistCard specialist={specialist} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AppFrame>
  );
}
