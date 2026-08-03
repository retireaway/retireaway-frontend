import * as Lucide from "lucide-react";
import type { SpecialistT } from "#/types/specialist";
import { useToggleSave } from "#/hooks";

export function Hero({ specialist }: { specialist: SpecialistT }) {
  return (
    <div className="grid grid-cols-1 gap-4 px-6 lg:grid-cols-[min-content_auto_min-content] lg:gap-6 lg:p-0">
      <div className="relative hidden aspect-square h-32 overflow-hidden rounded-md border border-neutral-300 bg-neutral-50 lg:block">
        <img
          src={specialist.logo}
          className="absolute top-0 left-0 size-full object-contain object-center p-4"
          alt={specialist.name}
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
          <FactChip text={specialist.location} icon={Lucide.Building2} />
          <a href={`tel:${specialist.telephone}`} target="_blank">
            <FactChip text={specialist.telephone} icon={Lucide.PhoneOutgoing} />
          </a>
          <a href={specialist.url} target="_blank">
            <FactChip text={specialist.url} icon={Lucide.Globe} />
          </a>
        </div>
        <div className="h-4" />
        <div className="relative flex gap-1 overflow-hidden rounded-md">
          {specialist.tags.map((tag) => (
            <TagChip key={tag} text={tag} />
          ))}
        </div>
      </div>
      <div className="flex items-start gap-1">
        <ButtonShare />
        <ButtonToggleSpecialist id={specialist.id} />
      </div>
    </div>
  );
}

function FactChip({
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

function TagChip({ text }: { text: string }) {
  return (
    <div className="rounded-sm border-0 border-neutral-200 bg-primary/10 px-1.5 py-1">
      <p className="text-xs font-medium whitespace-nowrap text-neutral-900">
        {text}
      </p>
    </div>
  );
}

export function ButtonToggleSpecialist({ id }: { id: string }) {
  const [isSaved, loading, toggle] = useToggleSave(id, "Specialist");

  if (loading) {
    return (
      <button
        disabled
        type="button"
        className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white"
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
      className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white"
    >
      {isSaved ? (
        <Lucide.Bookmark className="size-5 fill-amber-300 stroke-neutral-800" />
      ) : (
        <Lucide.Bookmark className="size-5 stroke-neutral-800" />
      )}
    </button>
  );
}

function ButtonShare() {
  return (
    <button
      type="button"
      className="flex size-9 flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white"
    >
      <Lucide.Share className="size-4 stroke-neutral-800" />
    </button>
  );
}
