import { ScrollArea } from "@base-ui/react/scroll-area";
import type { SpecialistT } from "#/types/specialist";
import SPECIALISTS from "#/data/specialists.json" with { type: "json" };
import { SpecialistCard } from "#/components/specialist-card";

export function RelatedSpecialists({
  specialist,
}: {
  specialist: SpecialistT;
}) {
  const related = SPECIALISTS.filter((s) => {
    if (s.id === specialist.id) return false;
    return s.destination && s.destination === specialist.destination;
  }) as SpecialistT[];

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="px-6">
      <h3 className="text-lg leading-tight font-semibold tracking-tight text-neutral-800 lg:text-xl">
        Similar Specialists
      </h3>

      <div className="h-4" />

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="snap-x snap-mandatory">
          <ScrollArea.Content className="flex gap-4">
            {related.map((s) => {
              return (
                <div key={s.id} className="w-76 shrink-0 snap-start lg:w-88">
                  <SpecialistCard specialist={s} />
                </div>
              );
            })}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  );
}
