import { assert } from "chai";
import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Page } from "#/components/page";
import { signOut } from "#/lib/firebase";
import { useSession } from "#/contexts/session";
import type { CountryT } from "#/types/country";
import COUNTRIES from "#/data/countries.json";
import SPECIALISTS from "#/data/specialists.json";
import RESOURCES from "#/data/resources.json";
import { SpecialistCard } from "#/components/specialist-card";
import { ResourceCard } from "#/components/resource-card";
import type { ResourceT } from "#/types/resource";

export function Dashboard() {
  const session = useSession();

  type Status = "Initial" | "Pending" | "Success" | "Failure";
  const [status, setStatus] = React.useState<Status>("Initial");

  switch (session.tag) {
    case "Loading": {
      return (
        <Page>
          <p className="text-xs text-neutral-600">loading...</p>
        </Page>
      );
    }

    case "NotAuthenticated": {
      return <Wouter.Redirect to="/auth/login" />;
    }

    case "Authenticated": {
      if (session.profile === undefined) {
        return <Wouter.Redirect to="/user/onboard" />;
      }

      const entries = Object.entries(session.profile.saved);
      const saved = Object.groupBy(entries, ([_, metadata]) => metadata.type);

      const savedCountries =
        saved.Country?.map(([id]) => {
          const country = COUNTRIES.find((item) => item.id === id);
          assert.isDefined(country);
          return country;
        }) ?? [];

      const savedSpecialists =
        saved.Specialist?.map(([id]) => {
          const specialist = SPECIALISTS.find((item) => item.id === id);
          assert.isDefined(specialist);
          return specialist;
        }) ?? [];

      const savedResources =
        saved.Resource?.map(([id]) => {
          const resource = RESOURCES.find((item) => item.id === id);
          assert.isDefined(resource);
          return resource as ResourceT;
        }) ?? [];

      return (
        <Page>
          <div className="mx-auto flex w-full max-w-280 flex-col px-6 py-12">
            <header className="flex flex-col justify-between gap-6 rounded-xl border border-neutral-200 p-6 shadow-sm md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
                  <Lucide.UserRound className="size-8 stroke-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
                    {session.profile.name}
                  </h1>

                  <div className="h-1" />

                  <div className="flex items-center gap-2">
                    <Lucide.Mail className="size-4 stroke-neutral-500" />
                    <p className="text-sm font-medium text-neutral-600">
                      {session.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div>
                  {status === "Initial" && (
                    <button
                      type="button"
                      className="flex h-11 items-center gap-2 rounded-s-full rounded-e-full border border-neutral-300 bg-white px-6 text-sm font-medium whitespace-nowrap text-neutral-900"
                      onClick={() => {
                        setStatus(() => "Pending");
                        signOut()
                          .then(() => {
                            console.log("signed out");
                            setStatus(() => "Success");
                          })
                          .catch((error: unknown) => {
                            console.error("sign out failure", error);
                            setStatus(() => "Initial");
                          });
                      }}
                    >
                      Sign out
                      <Lucide.LogOut className="size-4 stroke-neutral-900" />
                    </button>
                  )}

                  {status === "Pending" && (
                    <button
                      disabled
                      type="button"
                      className="flex h-11 items-center gap-2 rounded-s-full rounded-e-full border border-neutral-200 bg-neutral-50 px-6 text-sm font-medium whitespace-nowrap text-neutral-400"
                    >
                      <span>Signing out</span>
                      <Lucide.LoaderCircle className="size-3.5 animate-spin stroke-neutral-400" />
                    </button>
                  )}
                </div>

                <Wouter.Link href="/user/settings">
                  <div className="flex size-11 items-center justify-center gap-2 rounded-s-full rounded-e-full border border-neutral-300 bg-white text-sm font-medium whitespace-nowrap text-neutral-900">
                    <Lucide.Settings className="size-5 text-neutral-900" />
                  </div>
                </Wouter.Link>
              </div>
            </header>

            <div className="h-12" />

            <section>
              <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                Saved Countries
              </h2>
              <div className="h-4" />
              {savedCountries.length > 0 ? (
                <ScrollArea.Root className="">
                  <ScrollArea.Viewport className="snap-x snap-mandatory">
                    <ScrollArea.Content className="flex gap-4 pb-4">
                      {savedCountries.map((country) => (
                        <div
                          key={country.id}
                          className="w-64 shrink-0 snap-start lg:w-72"
                        >
                          <SmallCountryCard country={country} />
                        </div>
                      ))}
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                </ScrollArea.Root>
              ) : (
                <p className="text-sm text-neutral-500">
                  No saved countries yet.
                </p>
              )}
            </section>

            <div className="h-12" />

            <section>
              <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                Saved Specialists
              </h2>
              <div className="h-4" />
              {savedSpecialists.length > 0 ? (
                <ScrollArea.Root className="">
                  <ScrollArea.Viewport className="snap-x snap-mandatory">
                    <ScrollArea.Content className="flex gap-4 pb-4">
                      {savedSpecialists.map((specialist) => (
                        <div
                          key={specialist.id}
                          className="w-76 shrink-0 snap-start lg:w-88"
                        >
                          <SpecialistCard specialist={specialist} />
                        </div>
                      ))}
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                </ScrollArea.Root>
              ) : (
                <p className="text-sm text-neutral-500">
                  No saved specialists yet.
                </p>
              )}
            </section>

            <div className="h-12" />

            <section>
              <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                Saved Resources
              </h2>
              <div className="h-4" />
              {savedResources.length > 0 ? (
                <ScrollArea.Root className="">
                  <ScrollArea.Viewport className="snap-x snap-mandatory">
                    <ScrollArea.Content className="flex gap-4 pb-4">
                      {savedResources.map((resource) => (
                        <div
                          key={resource.id}
                          className="w-76 shrink-0 snap-start lg:w-84"
                        >
                          <ResourceCard resource={resource} />
                        </div>
                      ))}
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                </ScrollArea.Root>
              ) : (
                <p className="text-sm text-neutral-500">
                  No saved resources yet.
                </p>
              )}
            </section>
          </div>
        </Page>
      );
    }
  }
}

function SmallCountryCard({ country }: { country: CountryT }) {
  return (
    <Wouter.Link href={`/country/${country.slug}`}>
      <article className="relative flex flex-col overflow-hidden rounded-md border border-neutral-300 bg-white p-2">
        <div className="relative h-48 w-full overflow-hidden rounded-sm bg-neutral-100">
          <img
            loading="lazy"
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
            className="absolute inset-0 size-full object-cover object-center"
            alt={country.name}
          />
        </div>
        <div className="flex grow flex-col px-1 py-2">
          <h3 className="text-xl leading-tight font-bold text-neutral-900">
            {country.name}
          </h3>

          <div className="h-2" />

          <FactChip text={country.subregion} />
        </div>
      </article>
    </Wouter.Link>
  );
}

export function FactChip({
  icon: Icon,
  text,
}: {
  icon?: undefined | Lucide.LucideIcon;
  text: string;
}) {
  return (
    <div className="flex w-min flex-row items-center justify-center gap-1 whitespace-nowrap">
      {Icon && (
        <Icon className="size-4 shrink-0 stroke-neutral-800 lg:size-4" />
      )}
      <p className="text-sm font-medium text-neutral-800">{text}</p>
    </div>
  );
}
