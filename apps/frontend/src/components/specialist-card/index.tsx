import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import type { SpecialistT } from "#/types/specialist";
import { useToggleSave } from "#/hooks";

export function SpecialistCard({ specialist }: { specialist: SpecialistT }) {
  return (
    <article className="flex h-116 flex-col overflow-hidden rounded-md bg-primary/10 lg:h-120">
      <div className="relative h-54 overflow-hidden bg-neutral-100">
        <img
          alt={specialist.name}
          src={specialist.coverImage}
          className="absolute top-0 left-0 size-full object-cover object-center"
        />

        <div className="absolute top-0 left-0 flex w-full justify-end gap-0.5 p-2">
          <button type="button" className="contents">
            <div className="flex size-9 items-center justify-center rounded-full border border-neutral-800 bg-white">
              <Lucide.Share2 className="size-5 stroke-neutral-800" />
            </div>
          </button>

          <ButtonToggleSpecialist id={specialist.id} />
        </div>
      </div>

      <div className="flex grow flex-col p-4">
        <h4 className="line-clamp-3 text-lg leading-tight font-semibold tracking-tight text-neutral-900 lg:text-xl">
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

        <p className="line-clamp-4 text-sm leading-relaxed text-neutral-700">
          {specialist.description}
        </p>

        <div className="grow" />

        <Wouter.Link
          href={`/explore/specialists/${specialist.slug}`}
          className="contents"
        >
          <div className="flex w-min cursor-pointer flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-primary bg-primary px-3 py-2 shadow-md lg:px-4">
            <span className="text-sm font-medium whitespace-nowrap text-white">
              Read more
            </span>
          </div>
        </Wouter.Link>
      </div>
    </article>
  );
}

export function ButtonToggleSpecialist({ id }: { id: string }) {
  const [isSaved, loading, toggle] = useToggleSave(id, "Specialist");

  if (loading) {
    return (
      <button
        disabled
        type="button"
        className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-900 bg-white"
      >
        <Lucide.LoaderCircle className="size-5 animate-spin stroke-neutral-800" />
      </button>
    );
  }

  if (isSaved === undefined) {
    return undefined;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-900 bg-white"
    >
      {isSaved ? (
        <Lucide.Bookmark className="size-5 fill-amber-300 stroke-neutral-800" />
      ) : (
        <Lucide.Bookmark className="size-5 stroke-neutral-800" />
      )}
    </button>
  );
}
