```typescript
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import { ScrollArea } from "@base-ui/react/scroll-area";

import { Page } from "@/components/page";
import { MatchmakerCard } from "@/components/matchmaker-card";
import { SJPCard } from "@/components/sjp-card";
import { SpecialistCard } from "@/components/specialist-card";

import allResources from "@/data/resources.json" with { type: "json" };
import specialists from "@/data/specialists.json" with { type: "json" };
import allDestinations from "@/data/destinations.json" with { type: "json" };

import { InternationalLivingCard } from "@/components/international-living-card";

export function SpecialistProfile() {
  const params = Wouter.useParams();
  const slug = params["slug"] || "";

  const specialist = specialists.find((s) => s.slug === slug);
  const destination =
    specialist && specialist.destination
      ? allDestinations.find((d) => d.id === specialist.destination)
      : null;

  if (!specialist) {
    return (
      <Page>
        <div className="flex h-screen items-center justify-center">
          <p className="text-xl font-semibold text-neutral-600">
            Specialist not found
          </p>
        </div>
      </Page>
    );
  }

  return (
    <Page>
      <div className="h-6" />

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

      <div className="h-6" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[65fr_35fr]">
        <div className="min-w-0 border-neutral-200 lg:border-r lg:pr-2">
          <div className="grid grid-cols-[min-content_auto_min-content] gap-6 px-6">
            <div className="relative aspect-square h-32 overflow-hidden rounded-md border border-neutral-300 bg-neutral-50">
              <img
                src={specialist.logo}
                className="absolute top-0 left-0 size-full object-contain object-center p-4"
              />
            </div>

            <div className="">
              <header>
                <h1 className="text-2xl leading-tight font-semibold tracking-tight text-neutral-800 lg:text-2xl">
                  {specialist.name}
                </h1>
              </header>

              <div className="h-2" />

              <div className="relative flex max-w-90 flex-row flex-wrap gap-x-4 gap-y-2 overflow-hidden rounded-md">
                {/* {specialist.languages && */}
                {/*   specialist.languages.map((lang) => ( */}
                {/*     <ChipB key={lang} text={lang} icon={Lucide.Languages} /> */}
                {/*   ))} */}

                {specialist.location && (
                  <ChipB text={specialist.location} icon={Lucide.Building2} />
                )}

                {specialist.telephone && (
                  <ChipB
                    text={specialist.telephone}
                    icon={Lucide.PhoneOutgoing}
                  />
                )}

                {specialist.url && (
                  <ChipB
                    text={new URL(specialist.url).hostname}
                    icon={Lucide.Globe}
                  />
                )}
              </div>

              <div className="h-4" />

              <div className="relative flex gap-1 overflow-hidden rounded-md">
                {specialist.tags.map((tag) => (
                  <ChipC key={tag} text={tag} />
                ))}
              </div>

              <div className="h-4" />
            </div>

            <div>
              <div className="hidden gap-1 lg:flex">
                <ButtonShare />
                <ButtonSave />
              </div>
            </div>
          </div>

          <div className="h-6" />

          {specialist.coverImage && (
            <div className="px-6">
              <div className="relative h-96 overflow-hidden rounded-md border border-neutral-300 bg-neutral-50">
                <img
                  src={specialist.coverImage}
                  className="absolute top-0 left-0 size-full object-cover object-center"
                />
              </div>
            </div>
          )}

          <div className="h-12" />

          {specialist.overview.contents.map((section, idx) => (
            <React.Fragment key={idx}>
              <Paragraph title={section.title} body={section.body} />
              <div className="h-8" />
            </React.Fragment>
          ))}
        </div>

        <div>
          <div className="sticky top-24">
            <MatchmakerCard />

            {destination && destination.internationalLiving && (
              <>
                <div className="h-8" />
                <InternationalLivingCard destination={destination} />
              </>
            )}

            {specialist.slug === "sjp" && (
              <>
                <div className="h-8" />
                <SJPCard />
              </>
            )}
          </div>
        </div>
      </div>

      <div className="h-8" />

      <Resources slug={specialist.slug} />

      <RelatedSpecialists currentSpecialist={specialist} />

      <div className="h-12" />
    </Page>
  );
}

function ChipB({
  icon: Icon,
  text,
}: {
  icon: Lucide.LucideIcon;
  text: string;
}) {
  return (
    <div className="flex flex-row items-center justify-start gap-2">
      <Icon className="size-5 shrink-0 stroke-neutral-800" />

      <div className="flex w-min items-center gap-1 border-b border-neutral-600">
        <span className="text-sm font-semibold whitespace-nowrap text-neutral-700">
          {text}
        </span>
      </div>
    </div>
  );
}
function ChipC({ text }: { text: string }) {
  return (
    <div className="rounded-sm border-0 border-neutral-200 bg-primary/10 px-1.5 py-1">
      <p className="text-xs font-medium whitespace-nowrap text-neutral-900">
        {text}
      </p>
    </div>
  );
}

function ButtonSave() {
  return (
    <button
      type="button"
      className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2"
    >
      <Lucide.Heart className="size-5 stroke-neutral-800" />
      <span className="text-sm font-normal text-neutral-800">Save</span>
    </button>
  );
}

function ButtonShare() {
  return (
    <button
      type="button"
      className="flex size-9.5 items-center justify-center rounded-full border border-neutral-600 bg-white"
    >
      <Lucide.Share className="size-4 stroke-neutral-800" />
    </button>
  );
}

function Paragraph({ title, body }: { title: string; body: string }) {
  return (
    <section className="px-6">
      <h3 className="w-min text-lg leading-tight font-semibold tracking-tight whitespace-nowrap text-neutral-800 lg:text-xl">
        {title}
      </h3>

      <div className="h-4" />

      <p className="text-sm leading-relaxed text-neutral-700">{body}</p>
    </section>
  );
}

function Resources({ slug }: { slug: string }) {
  const filteredResources = allResources.filter((r) =>
    r.specialists.includes(slug),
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
              .slice(0, 3)
              .toSorted((itemA, itemB) => {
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
              })
              .map((resource) => {
                const formatter = new Intl.DateTimeFormat(undefined, {
                  month: "short",
                  year: "numeric",
                });

                return (
                  <a
                    key={resource.url}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-76 snap-start lg:w-84"
                  >
                    <article className="flex h-116 flex-col rounded-md border border-neutral-300 bg-white p-2 lg:h-124">
                      <div className="relative h-48 overflow-hidden rounded-sm border border-neutral-200 bg-primary/10">
                        {resource.platform === "YouTube" ? (
                          <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${new URL(resource.url).searchParams.get("v")}`}
                            title={resource.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          ></iframe>
                        ) : (
                          <img
                            src={resource.image}
                            className="absolute top-0 left-0 size-full object-cover object-center"
                          />
                        )}
                      </div>

                      <div className="h-2" />

                      <div className="flex grow flex-col px-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-medium text-neutral-700 lg:text-sm">
                            {resource.platform}
                          </p>

                          <p className="text-xs font-medium text-neutral-700 lg:text-sm">
                            {formatter.format(new Date(resource.date))}
                          </p>
                        </div>

                        <div className="h-2" />

                        <h4 className="line-clamp-3 text-base leading-tight font-bold tracking-tight text-neutral-900 lg:text-lg">
                          {resource.title}
                        </h4>

                        <div className="h-1" />

                        <div className="flex flex-wrap items-center gap-1">
                          {resource.tags.map((tag) => {
                            return (
                              <React.Fragment key={tag}>
                                <p className="text-xs font-semibold text-neutral-800 capitalize lg:text-sm">
                                  {tag}
                                </p>
                                <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 last:hidden lg:size-2" />
                              </React.Fragment>
                            );
                          })}
                        </div>

                        <div className="h-2" />

                        <p className="line-clamp-4 text-xs leading-relaxed text-neutral-700 lg:text-sm">
                          {resource.description}
                        </p>

                        <div className="h-2" />

                        <div className="grow" />

                        <div className="h-px bg-neutral-300" />

                        <div className="h-4" />

                        <div className="flex items-center gap-1">
                          {resource.platform === "YouTube" ? (
                            <div className="flex w-min flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2 outline outline-primary lg:px-4">
                              <Lucide.Play className="size-3.5 fill-accent stroke-neutral-800" />
                              <span className="text-xs font-medium whitespace-nowrap text-neutral-900">
                                Watch video
                              </span>
                            </div>
                          ) : (
                            <div className="flex w-min flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2 outline outline-primary lg:px-4">
                              <span className="text-xs font-medium whitespace-nowrap text-neutral-900 lg:text-sm">
                                Read more
                              </span>
                              <Lucide.ArrowRight className="size-4 stroke-primary lg:size-4.5" />
                            </div>
                          )}

                          <div className="grow" />

                          <button type="button" className="contents">
                            <div className="flex size-8 items-center justify-center rounded-full border border-neutral-600 lg:size-9">
                              <Lucide.Share2 className="size-4 stroke-neutral-600 lg:size-5" />
                            </div>
                          </button>

                          <button type="button" className="contents">
                            <div className="flex size-8 items-center justify-center rounded-full border border-neutral-600 lg:size-9">
                              <Lucide.Heart className="size-4 stroke-neutral-600 lg:size-5" />
                            </div>
                          </button>
                        </div>

                        <div className="h-2" />
                      </div>
                    </article>
                  </a>
                );
              })}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    </section>
  );
}

function RelatedSpecialists({
  currentSpecialist,
}: {
  currentSpecialist: (typeof specialists)[0];
}) {
  const related = specialists.filter((s) => {
    if (s.id === currentSpecialist.id) return false;
    return s.destination && s.destination === currentSpecialist.destination;
  });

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
                <div key={s.id} className="w-76 snap-start lg:w-88">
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
```
