import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { MAX_COMPARE_COUNTRIES, useCompare } from "#/contexts/compare";

const EXCLUDED_ROUTES = new Set(["/compare", "/auth/login", "/auth/verify"]);

export function CompareButton() {
  const compare = useCompare();
  const [location] = Wouter.useLocation();

  if (
    EXCLUDED_ROUTES.has(location) ||
    compare.selectedCountries.length === 0
  ) {
    return undefined;
  }

  const label = compare.selectedCountries.map((country) => country.name).join(" vs ");

  return (
    <Wouter.Link
      href="/compare"
      className="fixed right-4 bottom-4 z-50 inline-flex h-10 items-center gap-2 rounded-full border border-brand-primary bg-brand-primary px-4 font-roboto-mono text-xs font-medium text-white transition-opacity hover:opacity-95"
    >
      <Lucide.GitCompareArrows className="size-3.5 shrink-0" />
      <span className="hidden max-w-52 truncate sm:inline">{label}</span>
      <span className="sm:hidden">Compare</span>
      <span className="inline-flex items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
        {compare.selectedCountries.length}/{MAX_COMPARE_COUNTRIES}
      </span>
    </Wouter.Link>
  );
}
