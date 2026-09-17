import * as React from "react";
import * as Lucide from "lucide-react";
import type { ResourceT } from "#/types/resource";
import { useToggleSave } from "#/hooks";

export function ResourceCard({ resource }: { resource: ResourceT }) {
  const formatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    year: "numeric",
  });

  return (
    <article className="flex h-116 flex-col rounded-md border border-neutral-300 bg-white p-2 lg:h-130">
      <div className="relative h-48 overflow-hidden rounded-sm border border-neutral-200 bg-neutral-50 lg:h-52 lg:rounded-md">
        {resource.platform === "YouTube" ? (
          <iframe
            // eslint-disable-next-line @eslint-react/dom-no-unsafe-iframe-sandbox
            sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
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
            alt={resource.title}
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
          {resource.tags.map((tag) => (
            <React.Fragment key={tag}>
              <p className="text-xs font-semibold text-neutral-800 capitalize lg:text-sm">
                {tag}
              </p>
              <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 last:hidden" />
            </React.Fragment>
          ))}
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
          <a href={resource.url} target="_blank" rel="noopener noreferrer">
            <div className="flex w-min flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2 outline outline-primary">
              {resource.platform === "YouTube" ? (
                <>
                  <Lucide.Play className="size-3.5 fill-amber-300 stroke-neutral-800" />
                  <span className="text-xs font-medium whitespace-nowrap text-neutral-900">
                    Watch video
                  </span>
                </>
              ) : (
                <>
                  <span className="text-xs font-medium whitespace-nowrap text-neutral-900">
                    Read more
                  </span>
                  <Lucide.ArrowRight className="size-4 stroke-primary" />
                </>
              )}
            </div>
          </a>

          <div className="grow" />

          <button
            type="button"

            className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-900 bg-white"
          >
            <Lucide.Share2 className="size-5 stroke-neutral-600" />
          </button>

          <ButtonToggleResource id={resource.id} />
        </div>

        <div className="h-2" />
      </div>
    </article>
  );
}

export function ButtonToggleResource({ id }: { id: string }) {
  const [isSaved, loading, toggle] = useToggleSave(id, "Resource");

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
