import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { COMPARE_COUNTRY_COUNT_MAX } from "#/config/constants";
import { paths } from "#/config/paths";
import { useCompare } from "#/lib/contexts/compare-context";

let hiddenComparePillPaths: ReadonlySet<string> | undefined;

function isComparePillHiddenOnRoute(pathname: string): boolean {
  hiddenComparePillPaths ??= new Set([
    paths.compare.path,
    paths.auth.login.path,
    paths.auth.verify.path,
  ]);
  return hiddenComparePillPaths.has(pathname);
}

export function CompareFloatingPill() {
  const compare = useCompare();
  const [location] = Wouter.useLocation();

  if (
    isComparePillHiddenOnRoute(location) ||
    compare.selectedCountries.length === 0
  ) {
    return undefined;
  }

  const matchupLabel = compare.selectedCountries
    .map((country) => country.name)
    .join(" vs ");

  return (
    <Wouter.Link
      href={paths.compare.getHref()}
      className="fixed right-4 bottom-4 z-30 inline-flex h-10 items-center gap-2 rounded-full border border-brand-primary bg-brand-primary px-4 font-roboto-mono text-xs font-medium text-white transition-opacity hover:opacity-95"
    >
      <Lucide.GitCompareArrows className="size-3.5 shrink-0" />
      <span className="hidden max-w-52 truncate sm:inline">{matchupLabel}</span>
      <span className="sm:hidden">Compare</span>
      <span className="inline-flex items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
        {compare.selectedCountries.length}/{COMPARE_COUNTRY_COUNT_MAX}
      </span>
    </Wouter.Link>
  );
}
