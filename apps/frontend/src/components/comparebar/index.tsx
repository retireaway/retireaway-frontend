import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useCompare } from "#/contexts/compare";

export function CompareButton() {
  const compare = useCompare();
  const [wLocation] = Wouter.useLocation();

  const exclude = ["/compare", "/auth/login", "/auth/verify"];

  if (exclude.includes(wLocation) || compare.selectedCountries.length === 0) {
    return undefined;
  }

  return (
    <Wouter.Link href="/compare">
      <div className="fixed right-4 bottom-4 z-50 rounded-full bg-white">
        <div className="relative flex size-12 items-center justify-center rounded-full border border-neutral-800 bg-primary/10 shadow-lg lg:hidden">
          <Lucide.GitCompareArrows className="size-5 stroke-neutral-800" />
          <span className="absolute top-0 right-0 flex size-5 translate-x-1/4 -translate-y-1/4 items-center justify-center rounded-full border-0 border-primary bg-amber-300 text-[8px] font-bold text-neutral-800">
            {compare.selectedCountries.length}
          </span>
        </div>
        <div className="hidden h-9 items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-800 bg-primary/10 px-3 shadow-lg lg:flex">
          <div className="relative">
            <Lucide.GitCompareArrows className="size-4 stroke-neutral-800" />
          </div>
          <p className="text-xs font-medium text-neutral-800">Compare</p>
          <span className="absolute top-0 right-0 flex size-5 translate-x-1/4 -translate-y-1/4 items-center justify-center rounded-full border-0 border-primary bg-amber-300 text-[8px] font-bold text-neutral-800">
            {compare.selectedCountries.length}
          </span>
        </div>
      </div>
    </Wouter.Link>
  );
}
