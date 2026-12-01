import COUNTRIES from "#/data/countries.json";
import DEFAULT_TASKS from "#/data/default_tasks.json";
import SPECIALISTS from "#/data/specialists.json";
import type { CountryT } from "#/types/country";
import type { SpecialistT } from "#/types/specialist";
import type { TaskDefault, TaskStage } from "#/types/workspace/task";

export type StageMeta = {
  readonly id: TaskStage;
  readonly name: string;
  readonly description: string;
};

export const STAGES: readonly StageMeta[] = [
  {
    id: "Define",
    name: "Define",
    description: "Explore your retirement options",
  },
  {
    id: "Prepare",
    name: "Prepare",
    description: "Plan your retirement",
  },
  {
    id: "Move",
    name: "Move",
    description: "Make your retirement happen",
  },
  {
    id: "Settle",
    name: "Settle",
    description: "Build your new life",
  },
];

export function stageMetaGet(stage: TaskStage): StageMeta {
  return STAGES.find((item) => item.id === stage) ?? STAGES[0]!;
}

export function byNewest(
  a: { readonly createdAt: string },
  b: { readonly createdAt: string },
): number {
  return b.createdAt.localeCompare(a.createdAt);
}

const COUNTRY_BY_ID = new Map<string, CountryT>(
  (COUNTRIES as readonly CountryT[]).map((country) => [country.id, country]),
);

const COUNTRY_BY_SLUG = new Map<string, CountryT>(
  (COUNTRIES as readonly CountryT[]).map((country) => [country.slug, country]),
);

const SPECIALIST_BY_ID = new Map<string, SpecialistT>(
  (SPECIALISTS as readonly SpecialistT[]).map((specialist) => [
    specialist.id,
    specialist,
  ]),
);

export const ALL_COUNTRIES: readonly CountryT[] = [
  ...(COUNTRIES as readonly CountryT[]),
].toSorted((a, b) => a.name.localeCompare(b.name));

export function countryById(id: string): CountryT | undefined {
  return COUNTRY_BY_ID.get(id);
}

export function countryBySlug(slug: string): CountryT | undefined {
  return COUNTRY_BY_SLUG.get(slug);
}

export function specialistsByIds(
  ids: readonly string[],
): readonly SpecialistT[] {
  const result: SpecialistT[] = [];
  for (const id of ids) {
    const match = SPECIALIST_BY_ID.get(id);
    if (match !== undefined) {
      result.push(match);
    }
  }

  return result;
}

export function defaultTasksForCountry(
  countrySlug: string,
): readonly TaskDefault[] {
  const templates = DEFAULT_TASKS as readonly TaskDefault[];
  return templates.map((task) => ({
    ...task,
    specialists: task.specialists.filter((id) => {
      const specialist = SPECIALIST_BY_ID.get(id);
      return specialist?.country === countrySlug;
    }),
  }));
}

export function specialistCountForCountry(countrySlug: string): number {
  return (SPECIALISTS as readonly SpecialistT[]).filter(
    (specialist) => specialist.country === countrySlug,
  ).length;
}
