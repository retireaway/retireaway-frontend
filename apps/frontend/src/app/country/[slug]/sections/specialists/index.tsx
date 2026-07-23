import { ScrollArea } from "@base-ui/react/scroll-area";
import type { CountryT } from "#/types/country";
import { SpecialistCard } from "#/components/specialist-card";
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };

export function Specialists({ country }: { country: CountryT }) {
  const related = SPECIALISTS.filter((s) => s.country === country.slug);

  if (related.length === 0) return null;

  return (
    <div className="px-6">
      <h3 className="w-min text-lg leading-tight font-semibold tracking-tight whitespace-nowrap text-neutral-800 lg:text-xl">
        Specialists
      </h3>

      <div className="h-4" />

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="snap-x snap-mandatory">
          <ScrollArea.Content className="flex gap-2 lg:gap-4">
            {related.map((s) => (
              <div key={s.id} className="w-76 shrink-0 snap-start lg:w-88">
                <SpecialistCard specialist={s} />
              </div>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </div>
  );
}
