import * as Option from "effect/Option";
import * as Result from "effect/Result";
import COUNTRIES_RAW from "#/data/countries.json";
import CURRENCIES_RAW from "#/data/currencies.json";
import DEFAULT_TASKS_RAW from "#/data/default_tasks.json";
import RESOURCES_RAW from "#/data/resources.json";
import SPECIALISTS_RAW from "#/data/specialists.json";
import type { CountryT } from "#/types/country";
import type { CurrencyT } from "#/types/currency";
import { NotFoundError } from "#/types/errors";
import type { ResourceT } from "#/types/resource";
import type { SpecialistT } from "#/types/specialist";
import type { Task, TaskCategory, TaskDefault } from "#/types/workspace";
import { assert, assertNonEmptyString } from "#/utils/assert";

// Lazily initialized O(1) lookup catalog over static reference datasets.
// Keeping construction inside getCatalogIndex avoids top-level side effects.

type CatalogIndex = {
  readonly countries: readonly CountryT[];
  readonly countriesAlphabetical: readonly CountryT[];
  readonly countryById: ReadonlyMap<string, CountryT>;
  readonly countryBySlug: ReadonlyMap<string, CountryT>;
  readonly specialists: readonly SpecialistT[];
  readonly specialistById: ReadonlyMap<string, SpecialistT>;
  readonly specialistBySlug: ReadonlyMap<string, SpecialistT>;
  readonly resources: readonly ResourceT[];
  readonly resourceById: ReadonlyMap<string, ResourceT>;
  readonly currencies: readonly CurrencyT[];
  readonly currencyByCode: ReadonlyMap<string, CurrencyT>;
  readonly defaultTasks: readonly TaskDefault[];
  readonly defaultTaskCategoryByName: ReadonlyMap<string, TaskCategory>;
};

let cachedCatalog: CatalogIndex | undefined;

function buildCatalogIndex(): CatalogIndex {
  const countries = COUNTRIES_RAW as readonly CountryT[];
  const specialists = SPECIALISTS_RAW as readonly SpecialistT[];
  const resources = RESOURCES_RAW as readonly ResourceT[];
  const currencies = CURRENCIES_RAW as readonly CurrencyT[];
  const defaultTasks = DEFAULT_TASKS_RAW as readonly TaskDefault[];

  assert(countries.length > 0, "countries dataset must not be empty");
  assert(currencies.length > 0, "currencies dataset must not be empty");

  const countriesAlphabetical = [...countries].toSorted((first, second) =>
    first.name.localeCompare(second.name),
  );

  const defaultTaskCategoryByName = new Map<string, TaskCategory>();
  for (const task of defaultTasks) {
    if (task.category !== undefined) {
      defaultTaskCategoryByName.set(task.name, task.category);
    }
  }

  return {
    countries,
    countriesAlphabetical,
    countryById: new Map(countries.map((item) => [item.id, item])),
    countryBySlug: new Map(countries.map((item) => [item.slug, item])),
    specialists,
    specialistById: new Map(specialists.map((item) => [item.id, item])),
    specialistBySlug: new Map(specialists.map((item) => [item.slug, item])),
    resources,
    resourceById: new Map(resources.map((item) => [item.id, item])),
    currencies,
    currencyByCode: new Map(currencies.map((item) => [item.code, item])),
    defaultTasks,
    defaultTaskCategoryByName,
  };
}

function getCatalogIndex(): CatalogIndex {
  cachedCatalog ??= buildCatalogIndex();
  return cachedCatalog;
}

export function getAllCountries(): readonly CountryT[] {
  return getCatalogIndex().countries;
}

export function getAllCountriesAlphabetical(): readonly CountryT[] {
  return getCatalogIndex().countriesAlphabetical;
}

export function getAllSpecialists(): readonly SpecialistT[] {
  return getCatalogIndex().specialists;
}

export function getAllResources(): readonly ResourceT[] {
  return getCatalogIndex().resources;
}

export function getAllCurrencies(): readonly CurrencyT[] {
  return getCatalogIndex().currencies;
}

export function findCountryById(id: string): Option.Option<CountryT> {
  return Option.fromNullishOr(getCatalogIndex().countryById.get(id));
}

export function findCountryBySlug(slug: string): Option.Option<CountryT> {
  return Option.fromNullishOr(getCatalogIndex().countryBySlug.get(slug));
}

export function getCountryBySlugResult(
  slug: string,
): Result.Result<CountryT, NotFoundError> {
  return findCountryBySlug(slug).pipe(
    Result.fromOption(
      () => new NotFoundError({ entity: "Country", identifier: slug }),
    ),
  );
}

export function findSpecialistById(id: string): Option.Option<SpecialistT> {
  return Option.fromNullishOr(getCatalogIndex().specialistById.get(id));
}

export function findSpecialistBySlug(slug: string): Option.Option<SpecialistT> {
  return Option.fromNullishOr(getCatalogIndex().specialistBySlug.get(slug));
}

export function getSpecialistBySlugResult(
  slug: string,
): Result.Result<SpecialistT, NotFoundError> {
  return findSpecialistBySlug(slug).pipe(
    Result.fromOption(
      () => new NotFoundError({ entity: "Specialist", identifier: slug }),
    ),
  );
}

export function findResourceById(id: string): Option.Option<ResourceT> {
  return Option.fromNullishOr(getCatalogIndex().resourceById.get(id));
}

export function findCurrencyByCode(code: string): Option.Option<CurrencyT> {
  return Option.fromNullishOr(getCatalogIndex().currencyByCode.get(code));
}

export function findSpecialistsByIds(
  ids: readonly string[],
): readonly SpecialistT[] {
  const { specialistById } = getCatalogIndex();
  const matched: SpecialistT[] = [];
  for (const id of ids) {
    const specialist = specialistById.get(id);
    if (specialist !== undefined) {
      matched.push(specialist);
    }
  }

  return matched;
}

export function findSpecialistsForCountrySlug(
  countrySlug: string,
): readonly SpecialistT[] {
  assertNonEmptyString(countrySlug, "countrySlug");
  return getCatalogIndex().specialists.filter(
    (specialist) => specialist.country === countrySlug,
  );
}

export function findResourcesForTargetId(
  targetId: string,
): readonly ResourceT[] {
  assertNonEmptyString(targetId, "targetId");
  return getCatalogIndex().resources.filter(
    (resource) => resource.target.id === targetId,
  );
}

export function resolveTaskCategory(task: Task): TaskCategory | undefined {
  return (
    task.category ?? getCatalogIndex().defaultTaskCategoryByName.get(task.name)
  );
}

export function buildDefaultTasksForCountrySlug(
  countrySlug: string,
): readonly TaskDefault[] {
  assertNonEmptyString(countrySlug, "countrySlug");
  const { defaultTasks, specialistById } = getCatalogIndex();
  return defaultTasks.map((task) => ({
    ...task,
    specialists: task.specialists.filter(
      (id) => specialistById.get(id)?.country === countrySlug,
    ),
  }));
}
