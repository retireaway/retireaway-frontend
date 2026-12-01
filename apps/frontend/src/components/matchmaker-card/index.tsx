import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";

export function MatchmakerCard({ country }: { country: CountryT }) {
  return (
    <Wouter.Link href={"/matchmaker/quiz"} className="contents">
      <article className="grid grid-cols-[4fr_6fr] gap-6 overflow-hidden rounded-md bg-primary/10 p-4">
        <div className="relative">
          <img
            className="absolute top-0 left-0 size-full -rotate-3 rounded-md object-cover object-center shadow-lg"
            src={`/images/countries/${country.slug}/${country.slug}.webp`}
          />
        </div>
        <div className="py-2">
          <p className="text-xl leading-none font-bold tracking-tight text-neutral-900">
            Find your <br />
            perfect match
          </p>

          <div className="h-2" />

          <p className="text-sm font-medium text-neutral-700">
            Take our matchmaker quiz and find out if{" "}
            <span className="font-semibold text-neutral-900 underline">
              {country.name}
            </span>{" "}
            is the right fit for you
          </p>

          <div className="h-4" />

          <div className="flex w-min flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2 outline outline-primary">
            <Lucide.Play className="size-3.5 fill-amber-300 stroke-neutral-800" />
            <span className="text-xs font-medium whitespace-nowrap text-neutral-900">
              Take quiz
            </span>
          </div>
        </div>
      </article>
    </Wouter.Link>
  );
}
