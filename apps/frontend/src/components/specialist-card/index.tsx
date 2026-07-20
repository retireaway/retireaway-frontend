import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";

type Specialist = {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  tags: string[];
};

export function SpecialistCard({ specialist }: { specialist: Specialist }) {
  return (
    <article className="flex h-114 flex-col overflow-hidden rounded-md bg-primary/10">
      <div className="relative h-54 overflow-hidden bg-white">
        <img
          alt={specialist.name}
          src={specialist.coverImage}
          className="absolute top-0 left-0 size-full object-cover object-center"
        />

        <div className="absolute top-0 left-0 flex w-full justify-end gap-0.5 p-2">
          <button type="button" className="contents">
            <div className="flex size-8 items-center justify-center rounded-full border border-neutral-800 bg-white lg:size-9">
              <Lucide.Share2 className="size-4 stroke-neutral-800 lg:size-5" />
            </div>
          </button>

          <button type="button" className="contents">
            <div className="flex size-8 items-center justify-center rounded-full border border-neutral-800 bg-white lg:size-9">
              <Lucide.Heart className="size-4 stroke-neutral-800 lg:size-5" />
            </div>
          </button>
        </div>
      </div>

      <div className="flex grow flex-col p-4">
        <h4 className="line-clamp-3 text-base leading-tight font-semibold tracking-tight text-neutral-900 lg:text-xl">
          {specialist.name}
        </h4>

        <div className="h-1" />

        <div className="flex flex-wrap items-center gap-1">
          {specialist.tags.map((tag) => (
            <React.Fragment key={tag}>
              <p className="text-xs font-semibold text-neutral-800 capitalize lg:text-sm">
                {tag}
              </p>
              <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 last:hidden lg:size-2" />
            </React.Fragment>
          ))}
        </div>

        <div className="h-2" />

        <p className="line-clamp-4 text-xs leading-relaxed text-neutral-700 lg:text-sm">
          {specialist.description}
        </p>

        <div className="grow" />

        <Wouter.Link
          href={`/specialist/${specialist.slug}`}
          className="contents"
        >
          <div className="flex w-min cursor-pointer flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-primary bg-primary px-3 py-2 shadow-md lg:px-4">
            <span className="text-xs font-medium whitespace-nowrap text-white lg:text-sm">
              Read more
            </span>
          </div>
        </Wouter.Link>
      </div>
    </article>
  );
}
