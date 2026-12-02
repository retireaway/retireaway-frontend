import * as Option from "effect/Option";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { Button } from "#/components/ui/button";
import { EmptyState } from "#/components/ui/empty-state";
import { SearchInput } from "#/components/ui/field";
import { Flag } from "#/components/ui/flag";
import { PageHeader } from "#/components/ui/page-header";
import { Eyebrow } from "#/components/ui/typography";
import { paths } from "#/config/paths";
import { findCountryBySlug, getAllSpecialists } from "#/data/catalog";
import { ExploreSpecialistCard } from "#/features/explore/components/specialist-card";
import { useSession } from "#/lib/contexts/session-context";
import type { CountryT } from "#/types/country";
import type { Session } from "#/types/profile";
import type { SpecialistT } from "#/types/specialist";

const SPECIALTY_GROUPS = [
  {
    id: "immigration",
    label: "Immigration & Visas",
    keywords: ["visa", "immigration", "migration"],
  },
  {
    id: "tax",
    label: "Tax & Finance",
    keywords: ["tax", "finance", "financial", "wealth"],
  },
  {
    id: "relocation",
    label: "Relocation & Consulting",
    keywords: ["relocation", "expat", "tours", "lifestyle", "consulting"],
  },
  {
    id: "legal",
    label: "Legal & Real Estate",
    keywords: ["law", "real estate", "property"],
  },
] as const;

function doesSpecialistMatchGroup(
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

function SpecialistDestinationsFilterList({
  allSpecialists,
  availableCountries,
  selectedCountry,
  onUpdateParameter,
}: {
  readonly allSpecialists: readonly SpecialistT[];
  readonly availableCountries: readonly CountryT[];
  readonly selectedCountry: string;
  readonly onUpdateParameter: (key: string, value: string) => void;
}) {
  return (
    <div>
      <Eyebrow className="block">Destination</Eyebrow>
      <ul className="mt-2.5 flex flex-wrap gap-1.5 lg:flex-col lg:gap-1">
        <li>
          <button
            type="button"
            onClick={() => {
              onUpdateParameter("country", "");
            }}
            className={`flex w-full cursor-pointer items-center justify-between border px-2.5 py-1.5 text-left font-roboto-mono text-xs transition-colors ${
              selectedCountry.length === 0
                ? "border-brand-primary bg-brand-primary text-white"
                : "border-brand-base/20 bg-brand-surface-light text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text"
            }`}
          >
            <span>All destinations</span>
            <span className="text-[10px] opacity-75">
              {allSpecialists.length}
            </span>
          </button>
        </li>

        {availableCountries.map((country) => {
          const isSelected = selectedCountry === country.slug;
          const count = allSpecialists.filter(
            (item) => item.country === country.slug,
          ).length;

          return (
            <li key={country.id}>
              <button
                type="button"
                onClick={() => {
                  onUpdateParameter(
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
                  <Flag code={country.code} label={country.name} size="xs" />
                  <span className="truncate">{country.name}</span>
                </span>
                <span className="text-[10px] opacity-75">{count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SpecialistSpecialtyAndLanguageFilters({
  availableLanguages,
  selectedSpecialty,
  selectedLanguage,
  onUpdateParameter,
}: {
  readonly availableLanguages: readonly string[];
  readonly selectedSpecialty: string;
  readonly selectedLanguage: string;
  readonly onUpdateParameter: (key: string, value: string) => void;
}) {
  return (
    <>
      <div className="border-t border-brand-base/15 pt-4">
        <Eyebrow className="block">Specialty</Eyebrow>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {SPECIALTY_GROUPS.map((group) => {
            const isSelected = selectedSpecialty === group.id;
            return (
              <Button
                key={group.id}
                variant={isSelected ? "chipActive" : "chip"}
                size="xs"
                onClick={() => {
                  onUpdateParameter("specialty", isSelected ? "" : group.id);
                }}
                className="text-[11px]"
              >
                {group.label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-brand-base/15 pt-4">
        <Eyebrow className="block">Language</Eyebrow>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {availableLanguages.map((language) => {
            const isSelected = selectedLanguage === language;
            return (
              <Button
                key={language}
                variant={isSelected ? "chipActive" : "chip"}
                size="xs"
                onClick={() => {
                  onUpdateParameter("language", isSelected ? "" : language);
                }}
                className="text-[11px]"
              >
                {language}
              </Button>
            );
          })}
        </div>
      </div>
    </>
  );
}

function SpecialistsFilterSidebar({
  allSpecialists,
  availableCountries,
  availableLanguages,
  searchValue,
  selectedCountry,
  selectedSpecialty,
  selectedLanguage,
  activeFiltersCount,
  onUpdateParameter,
  onResetAll,
}: {
  readonly allSpecialists: readonly SpecialistT[];
  readonly availableCountries: readonly CountryT[];
  readonly availableLanguages: readonly string[];
  readonly searchValue: string;
  readonly selectedCountry: string;
  readonly selectedSpecialty: string;
  readonly selectedLanguage: string;
  readonly activeFiltersCount: number;
  readonly onUpdateParameter: (key: string, value: string) => void;
  readonly onResetAll: () => void;
}) {
  return (
    <aside className="flex flex-col gap-5 border-b border-dashed border-brand-base/30 pb-6 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
      <SearchInput
        value={searchValue}
        onChange={(event) => {
          onUpdateParameter("search", event.target.value);
        }}
        placeholder="Search firm, service, city..."
      />

      <div className="flex items-center justify-between border-b border-brand-base/15 pb-3">
        <Eyebrow className="font-medium text-brand-text">
          Filters{" "}
          {activeFiltersCount > 0 ? `(${String(activeFiltersCount)})` : ""}
        </Eyebrow>
        {(activeFiltersCount > 0 || searchValue.length > 0) && (
          <Button
            variant="inlineDanger"
            onClick={onResetAll}
            className="text-[10px]"
          >
            Reset
          </Button>
        )}
      </div>

      <SpecialistDestinationsFilterList
        allSpecialists={allSpecialists}
        availableCountries={availableCountries}
        selectedCountry={selectedCountry}
        onUpdateParameter={onUpdateParameter}
      />

      <SpecialistSpecialtyAndLanguageFilters
        availableLanguages={availableLanguages}
        selectedSpecialty={selectedSpecialty}
        selectedLanguage={selectedLanguage}
        onUpdateParameter={onUpdateParameter}
      />
    </aside>
  );
}

function extractSavedSpecialistIds(session: Session): ReadonlySet<string> {
  const ids = new Set<string>();
  if (session.tag === "Authenticated" && session.profile !== undefined) {
    for (const [id, entry] of Object.entries(session.profile.saved)) {
      if (entry.kind === "Specialist") {
        ids.add(id);
      }
    }
  }

  return ids;
}

function doesSpecialistPassFilters({
  specialist,
  selectedCountry,
  selectedSpecialty,
  selectedLanguage,
  query,
}: {
  readonly specialist: SpecialistT;
  readonly selectedCountry: string;
  readonly selectedSpecialty: string;
  readonly selectedLanguage: string;
  readonly query: string;
}): boolean {
  if (selectedCountry.length > 0 && specialist.country !== selectedCountry) {
    return false;
  }

  if (
    selectedSpecialty.length > 0 &&
    !doesSpecialistMatchGroup(specialist, selectedSpecialty)
  ) {
    return false;
  }

  if (
    selectedLanguage.length > 0 &&
    !specialist.languages.includes(selectedLanguage)
  ) {
    return false;
  }

  if (query.length === 0) {
    return true;
  }

  const countryName =
    Option.getOrUndefined(
      findCountryBySlug(specialist.country),
    )?.name.toLowerCase() ?? "";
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

function useSpecialistsDirectoryResults({
  allSpecialists,
  searchValue,
  selectedCountry,
  selectedSpecialty,
  selectedLanguage,
}: {
  readonly allSpecialists: readonly SpecialistT[];
  readonly searchValue: string;
  readonly selectedCountry: string;
  readonly selectedSpecialty: string;
  readonly selectedLanguage: string;
}) {
  const session = useSession();

  const availableCountries = React.useMemo(() => {
    const slugs = [...new Set(allSpecialists.map((item) => item.country))];
    return slugs
      .map((slug) => Option.getOrUndefined(findCountryBySlug(slug)))
      .filter((item): item is CountryT => item !== undefined)
      .toSorted((first, second) => first.name.localeCompare(second.name));
  }, [allSpecialists]);

  const availableLanguages = React.useMemo(
    () =>
      [...new Set(allSpecialists.flatMap((item) => item.languages))].toSorted(
        (first, second) => first.localeCompare(second),
      ),
    [allSpecialists],
  );

  const savedIds = React.useMemo(
    () => extractSavedSpecialistIds(session),
    [session],
  );

  const filteredSpecialists = React.useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    return allSpecialists
      .filter((specialist) =>
        doesSpecialistPassFilters({
          specialist,
          selectedCountry,
          selectedSpecialty,
          selectedLanguage,
          query,
        }),
      )
      .toSorted((first, second) => {
        const savedFirst = savedIds.has(first.id) ? 1 : 0;
        const savedSecond = savedIds.has(second.id) ? 1 : 0;
        return savedFirst === savedSecond
          ? first.name.localeCompare(second.name)
          : savedSecond - savedFirst;
      });
  }, [
    allSpecialists,
    savedIds,
    searchValue,
    selectedCountry,
    selectedLanguage,
    selectedSpecialty,
  ]);

  return {
    availableCountries,
    availableLanguages,
    filteredSpecialists,
  };
}

function SpecialistsResultsSection({
  specialists,
  onResetAll,
}: {
  readonly specialists: readonly SpecialistT[];
  readonly onResetAll: () => void;
}) {
  if (specialists.length === 0) {
    return (
      <section className="min-w-0">
        <EmptyState.Root>
          <EmptyState.Title>No matching specialists</EmptyState.Title>
          <EmptyState.Description>
            Adjust your search or clear filters to browse all vetted firms.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button variant="primary" onClick={onResetAll}>
              <Lucide.RotateCcw className="size-3.5" />
              Clear filters
            </Button>
          </EmptyState.Actions>
        </EmptyState.Root>
      </section>
    );
  }

  return (
    <section className="min-w-0">
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {specialists.map((specialist) => (
          <li key={specialist.id}>
            <ExploreSpecialistCard specialist={specialist} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function SpecialistsDirectoryHeader({
  filteredCount,
  totalCount,
}: {
  readonly filteredCount: number;
  readonly totalCount: number;
}) {
  return (
    <PageHeader.Root>
      <PageHeader.Heading>
        <PageHeader.Title>Explore Specialists</PageHeader.Title>
        <PageHeader.Description className="mt-2.5 max-w-2xl">
          Find vetted immigration lawyers, cross-border tax advisers, and
          relocation firms across key retirement destinations.
        </PageHeader.Description>
      </PageHeader.Heading>

      <PageHeader.Actions>
        <span className="font-roboto-mono text-xs text-brand-text-muted">
          Showing {filteredCount} of {totalCount}
        </span>
      </PageHeader.Actions>
    </PageHeader.Root>
  );
}

function buildSpecialistsCrumbs(navigate: (href: string) => void) {
  return [
    {
      label: "Explore",
      onClick() {
        navigate(paths.explore.hub.getHref());
      },
    },
    { label: "Specialists" },
  ] as const;
}

function resetSpecialistsSearchParameters(
  parameters: URLSearchParams,
): URLSearchParams {
  const next = new URLSearchParams(parameters);
  next.delete("search");
  next.delete("country");
  next.delete("specialty");
  next.delete("language");
  return next;
}

export function SpecialistsDirectoryView() {
  const [, navigate] = Wouter.useLocation();
  const [parameters, setParameters] = Wouter.useSearchParams();

  const allSpecialists = getAllSpecialists();
  const searchValue = parameters.get("search") ?? "";
  const selectedCountry = parameters.get("country") ?? "";
  const selectedSpecialty = parameters.get("specialty") ?? "";
  const selectedLanguage = parameters.get("language") ?? "";

  const { availableCountries, availableLanguages, filteredSpecialists } =
    useSpecialistsDirectoryResults({
      allSpecialists,
      searchValue,
      selectedCountry,
      selectedSpecialty,
      selectedLanguage,
    });

  const activeFiltersCount =
    (selectedCountry.length > 0 ? 1 : 0) +
    (selectedSpecialty.length > 0 ? 1 : 0) +
    (selectedLanguage.length > 0 ? 1 : 0);

  function handleUpdateParameter(key: string, value: string): void {
    const next = new URLSearchParams(parameters);
    if (value.length === 0) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setParameters(next, { replace: true });
  }

  function handleResetAll(): void {
    setParameters(resetSpecialistsSearchParameters(parameters), {
      replace: true,
    });
  }

  return (
    <AppFrame
      activeSection="Explore"
      crumbs={buildSpecialistsCrumbs(navigate)}
      isWide
    >
      <SpecialistsDirectoryHeader
        filteredCount={filteredSpecialists.length}
        totalCount={allSpecialists.length}
      />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[260px_1fr]">
        <SpecialistsFilterSidebar
          allSpecialists={allSpecialists}
          availableCountries={availableCountries}
          availableLanguages={availableLanguages}
          searchValue={searchValue}
          selectedCountry={selectedCountry}
          selectedSpecialty={selectedSpecialty}
          selectedLanguage={selectedLanguage}
          activeFiltersCount={activeFiltersCount}
          onUpdateParameter={handleUpdateParameter}
          onResetAll={handleResetAll}
        />

        <SpecialistsResultsSection
          specialists={filteredSpecialists}
          onResetAll={handleResetAll}
        />
      </div>
    </AppFrame>
  );
}
