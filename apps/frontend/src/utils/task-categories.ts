import type { TaskCategory } from "#/types/workspace";

export type TaskCategoryMetadata = {
  readonly id: TaskCategory;
  readonly name: string;
  readonly description: string;
};

export const TASK_CATEGORIES: readonly TaskCategoryMetadata[] = [
  {
    id: "Finances",
    name: "Finances",
    description:
      "Budgets, taxes, pensions, banking, and currency transfers across every phase.",
  },
  {
    id: "Healthcare",
    name: "Healthcare",
    description:
      "Insurance coverage, medical records, prescriptions, and local care registration.",
  },
  {
    id: "Immigration & Visa",
    name: "Immigration & Visa",
    description:
      "Visas, residency permits, legalised documents, and local authority registration.",
  },
  {
    id: "Housing",
    name: "Housing",
    description:
      "Rentals, purchases, accommodation leases, and household utilities.",
  },
  {
    id: "Relocation",
    name: "Relocation",
    description:
      "Preview trips, flights, shipping belongings, pets, and arrival logistics.",
  },
  {
    id: "Lifestyle & Planning",
    name: "Lifestyle & Planning",
    description:
      "Destination research, shortlisting, neighbourhood orientation, and community.",
  },
] as const;

export function getCategoryMetadata(
  category: TaskCategory,
): TaskCategoryMetadata {
  const found = TASK_CATEGORIES.find((item) => item.id === category);
  if (found !== undefined) {
    return found;
  }

  const fallback = TASK_CATEGORIES[0];
  if (fallback === undefined) {
    throw new Error("TASK_CATEGORIES must contain at least one category.");
  }

  return fallback;
}
