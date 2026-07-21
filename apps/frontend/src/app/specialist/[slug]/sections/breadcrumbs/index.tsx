import * as Lucide from "lucide-react";
import type { SpecialistT } from "#/types/specialist";

export function Breadcrumbs({ specialist }: { specialist: SpecialistT }) {
  return (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-0 px-6">
      <p className="">
        <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
          Specialists
        </span>
      </p>

      <Lucide.ChevronRight className="mt-1 size-3.5" />

      {specialist.tags.length > 0 && (
        <>
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              {specialist.tags[0]}
            </span>
          </p>

          <Lucide.ChevronRight className="mt-1 size-3.5" />
        </>
      )}

      <p className="">
        <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
          {specialist.name}
        </span>
      </p>
    </div>
  );
}
