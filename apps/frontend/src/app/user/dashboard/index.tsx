import { assert } from "chai";
import * as React from "react";
import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Page } from "#/components/page";
import { signOut } from "#/lib/firebase";
import { useSession } from "#/contexts/session";
import type { CountryT } from "#/types/country";
import { rankCountries } from "#/utils/matchmaker";
import COUNTRIES from "#/data/countries.json";
import SPECIALISTS from "#/data/specialists.json";
import RESOURCES from "#/data/resources.json";
import ANSWERS from "#/data/answers.json";
import { SpecialistCard } from "#/components/specialist-card";
import { ResourceCard } from "#/components/resource-card";
import type { ResourceT } from "#/types/resource";

const CATEGORY_LABELS: Record<string, string> = {
  "monthly-budget": "Budget",
  "ideal-climate": "Climate",
  "healthcare-priority": "Healthcare",
  "safety-priority": "Safety",
  "language-proficiency": "Language",
  "social-environment": "Social",
  "residency-process": "Residency",
  "preferred-region": "Region",
};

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

      const hasMatchProfile =
        Object.keys(session.profile.matchmaker).length > 0;
      const topMatches = hasMatchProfile
        ? rankCountries(COUNTRIES, session.profile.matchmaker)
            .slice(0, 3)
            .map((_) => _.country)
        : [];

      const countryId = session.profile.country;

      const profileCountry = COUNTRIES.find(
        (country) => country.id === countryId,
      )!;

      return (
        <Page>
          <div className="relative mb-56 h-80 border-b border-neutral-100 bg-neutral-50 md:mb-36">
            <img
              className="absolute size-full object-cover object-center"
              src="/images/countries/panama/panama.webp"
              alt="Dashboard cover"
            />
            <div className="absolute top-full left-1/2 w-full max-w-280 -translate-x-1/2 -translate-y-12 px-6 md:h-48">
              <div className="flex h-auto w-full flex-col justify-between gap-6 rounded-sm border border-neutral-200 bg-white p-6 shadow-sm md:h-full md:flex-row md:items-start md:gap-0">
                <div className="flex flex-col items-start gap-6 text-left md:flex-row md:items-center">
                  <div className="hidden size-24 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 md:flex">
                    <Lucide.UserRound className="size-10 stroke-neutral-400" />
                  </div>

                  <div className="flex flex-col items-start">
                    <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
                      {session.profile.name}
                    </h1>

                    <div className="mt-1 flex flex-wrap items-center justify-start gap-4 text-sm text-neutral-800">
                      <div className="flex items-center gap-1.5">
                        <Lucide.Mail className="size-4" />
                        <span>{session.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="relative h-4 w-6 overflow-hidden rounded-xs">
                          <img
                            src={`https://flagcdn.com/w40/${profileCountry.code}.png`}
                            srcSet={`https://flagcdn.com/w80/${profileCountry.code}.png 2x`}
                            width="40"
                            alt={profileCountry.name}
                            className="absolute top-0 left-0 size-full object-cover object-center"
                          />
                        </div>
                        <span>{profileCountry.name}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-start gap-x-4 gap-y-2 text-sm font-medium text-neutral-800">
                      <span>{session.profile.age} years old</span>|
                      <span>
                        {session.profile.married ? "Married" : "Single"}
                      </span>
                      |
                      <span>
                        {new Intl.NumberFormat("en-US", {
                          style: "currency",
                          currency: "USD",
                          notation: "compact",
                          maximumFractionDigits: 2,
                          compactDisplay: "short",
                        }).format(session.profile.savings)}{" "}
                        saved
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid w-full grid-cols-2 gap-3 md:flex md:w-auto md:items-center">
                  <Wouter.Link
                    href="/user/settings"
                    className="w-full md:w-auto"
                  >
                    <div className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-4 text-sm font-medium text-neutral-700 hover:bg-neutral-50 md:w-auto">
                      <Lucide.Settings className="size-4" />
                      Settings
                    </div>
                  </Wouter.Link>

                  {status === "Initial" && (
                    <button
                      type="button"
                      className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-800 md:w-auto"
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
                      <Lucide.LogOut className="size-4" />
                      Sign out
                    </button>
                  )}

                  {status === "Pending" && (
                    <button
                      disabled
                      type="button"
                      className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-neutral-100 px-4 text-sm font-medium text-neutral-400 md:w-auto"
                    >
                      <Lucide.LoaderCircle className="size-4 animate-spin" />
                      Signing out
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="h-12" />

          <div className="mx-auto flex w-full max-w-280 flex-col px-6 pb-12">
            {hasMatchProfile ? (
              <>
                <section className="">
                  <header className="">
                    <Wouter.Link href="/matchmaker" className="contents">
                      <div className="flex items-start justify-between gap-0">
                        <header className="">
                          <h3 className="text-xl font-bold tracking-tight text-neutral-900">
                            Your retirement preferences
                          </h3>

                          <p className="text-sm text-neutral-600">
                            Update these anytime as your lifestyle changes.
                          </p>
                        </header>

                        <div className="mt-2 flex size-7 shrink-0 items-center justify-center rounded-full border border-neutral-600 md:mt-0">
                          <Lucide.Settings className="size-5 shrink-0 stroke-neutral-700" />
                        </div>
                      </div>
                    </Wouter.Link>
                  </header>

                  <div className="h-6" />

                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {Object.entries(session.profile.matchmaker).map(
                      ([category, answerIds]) => {
                        const categoryName =
                          CATEGORY_LABELS[category] ?? category;
                        const answerLabels = answerIds
                          .map(
                            (id) =>
                              ANSWERS.find((a) => a.slug === id)?.title ?? id,
                          )
                          .join(", ");

                        return (
                          <div
                            key={category}
                            className="flex flex-col gap-1 rounded-lg border border-neutral-200 bg-white p-3 shadow-xs"
                          >
                            <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
                              {categoryName}
                            </span>
                            <span className="text-sm font-medium text-neutral-800">
                              {answerLabels}
                            </span>
                          </div>
                        );
                      },
                    )}
                  </div>
                </section>

                <div className="h-10" />

                <section>
                  <header className="">
                    <Wouter.Link
                      href="/matchmaker/results/v2"
                      className="contents"
                    >
                      <div className="flex items-start justify-between gap-0">
                        <header className="">
                          <h3 className="mb-2 text-xl font-bold tracking-tight text-neutral-900">
                            Your retirement matches
                          </h3>

                          <p className="text-sm text-neutral-600">
                            Handpicked retirement destinations tailored to you
                          </p>
                        </header>

                        <div className="mt-2 flex size-7 shrink-0 items-center justify-center rounded-full border border-neutral-600">
                          <Lucide.ArrowRight className="size-5 shrink-0 stroke-neutral-700" />
                        </div>
                      </div>
                    </Wouter.Link>
                  </header>

                  <div className="h-6" />

                  <ScrollArea.Root className="">
                    <ScrollArea.Viewport className="snap-x snap-mandatory">
                      <ScrollArea.Content className="flex gap-4 pb-4">
                        {topMatches.map((country, index) => (
                          <div
                            key={country.id}
                            className="w-64 shrink-0 snap-start lg:w-72"
                          >
                            <SmallCountryCard
                              country={country}
                              rank={index + 1}
                            />
                          </div>
                        ))}
                      </ScrollArea.Content>
                    </ScrollArea.Viewport>
                  </ScrollArea.Root>
                </section>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <Lucide.Sparkles className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-neutral-900">
                  Discover your ideal destinations
                </h3>
                <p className="mb-6 max-w-md text-sm text-neutral-500">
                  Take our comprehensive lifestyle quiz to find the best
                  countries that match your financial goals, climate
                  preferences, and healthcare needs.
                </p>
                <Wouter.Link href="/matchmaker">
                  <div className="flex h-11 items-center justify-center rounded-full bg-primary px-6 font-bold text-white shadow-sm transition-transform hover:scale-105 active:scale-95">
                    Take the Quiz
                  </div>
                </Wouter.Link>
              </div>
            )}

            {savedCountries.length > 0 && (
              <>
                <div className="h-12" />
                <section>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                    Saved Countries
                  </h2>
                  <div className="h-4" />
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
                </section>
              </>
            )}

            {savedSpecialists.length > 0 && (
              <>
                <div className="h-12" />
                <section>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                    Saved Specialists
                  </h2>
                  <div className="h-4" />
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
                </section>
              </>
            )}

            {savedResources.length > 0 && (
              <>
                <div className="h-12" />
                <section>
                  <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                    Saved Resources
                  </h2>
                  <div className="h-4" />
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
                </section>
              </>
            )}
          </div>

          <div className="h-12" />
        </Page>
      );
    }
  }
}

function SmallCountryCard({
  country,
  rank,
}: {
  country: CountryT;
  rank?: number;
}) {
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
          {rank !== undefined && (
            <div className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full border border-neutral-400 bg-white text-sm font-bold text-neutral-800">
              {rank}
            </div>
          )}
        </div>
        <div className="flex grow flex-col px-1 py-2">
          <h3 className="flex text-xl leading-tight font-bold text-neutral-900">
            <span>{country.name}</span>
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
