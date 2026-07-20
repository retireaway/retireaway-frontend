import { ScrollArea } from "@base-ui/react/scroll-area";
import type { CountryT } from "#/types/country";
import RESOURCES from "#/data/country_resources.json" with { type: "json" };
import { ResourceCard } from "#/components/resource-card";

export function Resources({ country }: { country: CountryT }) {
  const filtered = RESOURCES.filter((item) =>
    item.countries.includes(country.id),
  ).toSorted((itemA, itemB) => {
    if (itemA.platform === "YouTube") {
      return -1;
    }

    if (itemB.platform === "YouTube") {
      return 1;
    }

    if (itemA.platform === "International Living") {
      return -1;
    }

    if (itemB.platform === "International Living") {
      return 1;
    }

    return 0;
  });

  if (filtered.length === 0) return null;

  return (
    <div className="px-6">
      <h3 className="w-min text-lg leading-tight font-semibold tracking-tight whitespace-nowrap text-neutral-800 lg:text-xl">
        Resources
      </h3>

      <div className="h-4" />

      <ScrollArea.Root className="">
        <ScrollArea.Viewport className="snap-x snap-mandatory">
          <ScrollArea.Content className="flex gap-4">
            {filtered.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-76 shrink-0 snap-start lg:w-84"
              >
                <ResourceCard resource={resource} countryId={country.id} />
              </a>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </div>
  );
}
