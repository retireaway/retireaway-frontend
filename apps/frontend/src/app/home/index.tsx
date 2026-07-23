import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Page } from "#/components/page";
import countries from "#/data/countries.json";

export function Home() {
  return (
    <Page>
      <div className="mx-auto grid min-h-[calc(100svh-60px)] max-w-280 grid-cols-1 items-center px-6 py-12 md:grid-cols-[50fr_50fr] md:gap-12 md:py-0">
        <Hero />
        <HeroCardStack />
      </div>

      <HowItWorks />
    </Page>
  );
}

function Hero() {
  return (
    <header className="flex w-full flex-col pt-4 pb-4 md:items-start md:pt-16 md:pb-16 md:text-left">
      <div className="h-2" />

      <h2 className="text-4xl leading-none font-bold tracking-tight text-neutral-900 sm:text-5xl md:text-6xl">
        Find your perfect place to retire.
      </h2>

      <div className="h-4" />

      <p className="text-lg text-neutral-700">
        Not sure where to retire? Answer a few questions and discover
        destinations that best match your goals, finances, lifestyle, and
        preferences.
      </p>

      <div className="h-6" />

      <div className="flex flex-row gap-2">
        <Wouter.Link href="/matchmaker">
          <div className="flex w-min flex-row items-center justify-center gap-1.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-4 py-2 outline outline-primary">
            <Lucide.Play className="size-5 fill-amber-400 stroke-neutral-800" />
            <span className="text-base font-semibold whitespace-nowrap text-neutral-900">
              Take quiz
            </span>
          </div>
        </Wouter.Link>
      </div>
    </header>
  );
}

function HeroCardStack() {
  const styles = [
    "z-3 rotate-0 translate-y-0 translate-x-0 hover:-translate-y-2",
    "z-2 rotate-3 md:rotate-6 translate-x-4 md:translate-x-8 translate-y-4 md:translate-x-12 md:translate-y-6 hover:-translate-y-2",
    "z-1 -rotate-3 -md:rotate-6 -translate-x-4 -md:translate-x-8 translate-y-8 md:-translate-x-12 md:translate-y-12 hover:-translate-y-2",
  ] as const;

  const previewCountries = countries
    .filter((country) => ["th", "gr", "pa"].includes(country.code))
    .map((country, index) => ({
      country,
      style: styles[index],
    }));

  return (
    <div className="relative flex h-full w-full items-center justify-center py-8 md:py-12">
      <div className="relative h-100 w-80 md:h-100 md:w-85">
        {previewCountries.map(({ country, style }) => (
          <div
            key={country.id}
            className={`absolute inset-0 origin-bottom cursor-pointer transition-all duration-300 hover:z-4 hover:scale-105 hover:rotate-0 ${style}`}
          >
            <div className="h-full w-full overflow-hidden rounded-md border border-neutral-300 bg-white p-3 shadow-xl shadow-neutral-200/50">
              <div className="relative h-[55%] w-full overflow-hidden rounded-sm bg-neutral-100">
                <img
                  src={`/images/countries/${country.slug}/${country.slug}.webp`}
                  alt={country.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="mt-4 px-2">
                <div className="flex flex-row items-center justify-start gap-2">
                  <header>
                    <h1 className="text-2xl leading-tight font-bold tracking-tight text-neutral-800">
                      {country.name}
                    </h1>
                  </header>

                  <div className="relative h-5 w-7 overflow-hidden rounded-xs border border-neutral-400">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                      width="40"
                      alt={country.name}
                      className="absolute top-0 left-0 size-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  {country.pros.slice(0, 1).map((pro) => (
                    <div key={pro.title} className="flex items-start gap-2">
                      <Lucide.Check className="mt-0.5 size-4 shrink-0 stroke-emerald-600" />
                      <span className="text-[13px] leading-tight font-medium text-neutral-700">
                        {pro.description}
                      </span>
                    </div>
                  ))}

                  {country.cons.slice(0, 1).map((con) => (
                    <div key={con.title} className="flex items-start gap-2">
                      <Lucide.X className="mt-0.5 size-4 shrink-0 stroke-rose-600" />
                      <span className="text-[13px] leading-tight font-medium text-neutral-700">
                        {con.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Create Profile",
      description:
        "Answer a few questions to build your profile. We'll match you with destinations that fit your financial goals and lifestyle.",
      image: "/images/how-it-works-save.jpg",
    },
    {
      title: "Compare Options",
      description:
        "Compare top matches side-by-side. Analyze cost breakdowns, visa requirements, and healthcare to see how far your savings go.",
      image: "/images/how-it-works-compare.jpg",
    },
    {
      title: "Track Changes",
      description:
        "Save favorite destinations to your dashboard. Stay updated as living costs, exchange rates, and visa policies evolve.",
      image: "/images/how-it-works-track.jpg",
    },
    {
      title: "Retire Away",
      description:
        "When you're ready to move, we'll connect you with our network of trusted visa consultants, tax advisors, and real estate experts.",
      image: "/images/how-it-works-specialists.jpg",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-332 px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            How it works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">
            Your journey to the perfect retirement destination in four simple
            steps.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col overflow-hidden rounded-lg border border-neutral-300 bg-white"
            >
              <div className="relative mt-2 h-60 overflow-hidden border-b border-neutral-100">
                <img
                  src={step.image}
                  alt={step.title}
                  className="absolute top-0 left-0 size-full object-cover"
                />
              </div>

              <div className="bg-neutral-50 p-6">
                <div className="text-4xl font-bold text-neutral-900">
                  {index + 1}.
                </div>

                <div className="h-1" />

                <h3 className="text-xl font-semibold tracking-tight text-neutral-900">
                  {step.title}
                </h3>

                <div className="h-2" />

                <p className="text-sm leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
