import { ScrollArea } from "@base-ui/react/scroll-area";
import type { SpecialistT } from "#/types/specialist";
import { ResourceCard } from "#/components/resource-card";
import RESOURCES from "#/data/resources.json" with { type: "json" };
import type { ResourceT } from "#/types/resource";

export function Resources({ specialist }: { specialist: SpecialistT }) {
  const filteredResources = RESOURCES.filter(
    (item) => item.target.id === specialist.id,
  );

  if (filteredResources.length === 0) {
    return null;
  }

  return (
    <section className="px-6">
      <h3 className="text-lg leading-tight font-semibold tracking-tight text-neutral-800 lg:text-xl">
        Useful Resources & Reviews
      </h3>

      <div className="h-4" />

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="snap-x snap-mandatory">
          <ScrollArea.Content className="flex gap-4">
            {filteredResources
              .toSorted((itemA, itemB) => {
                if (itemA.platform === "YouTube") return -1;
                if (itemB.platform === "YouTube") return 1;
                if (itemA.platform === "International Living") return -1;
                if (itemB.platform === "International Living") return 1;
                return 0;
              })
              .map((resource) => (
                <div
                  key={resource.id}
                  className="w-76 shrink-0 snap-start lg:w-84"
                >
                  <ResourceCard resource={resource as ResourceT} />
                </div>
              ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  );
}
