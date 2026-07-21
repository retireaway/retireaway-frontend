import * as Lucide from "lucide-react";
import * as React from "react";
import type { SpecialistT } from "#/types/specialist";
import { useSession } from "#/contexts/session";
import { remove, save } from "#/lib/firebase";

export function Hero({ specialist }: { specialist: SpecialistT }) {
  const session = useSession();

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
          <FactChip text={specialist.telephone} icon={Lucide.PhoneOutgoing} />
          <FactChip text={specialist.url} icon={Lucide.Globe} />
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
        {session.tag === "Authenticated" && session.profile !== undefined && (
          <ButtonToggleSpecialist
            uid={session.uid}
            id={specialist.id}
            isSaved={Object.hasOwn(session.profile.saved, specialist.id)}
          />
        )}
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

export function ButtonToggleSpecialist({
  uid,
  id,
  isSaved,
}: {
  uid: string;
  id: string;
  isSaved: boolean;
}) {
  type State = "Initial" | "Pending";

  const [status, setStatus] = React.useState<State>("Initial");

  if (status === "Pending") {
    return (
      <button
        disabled
        type="button"
        className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2"
      >
        <Lucide.LoaderCircle className="size-5 animate-spin stroke-neutral-800" />
        <span className="text-sm font-normal text-neutral-800">Loading</span>
      </button>
    );
  }

  if (isSaved) {
    return (
      <button
        type="button"
        onClick={() => {
          setStatus("Pending");
          setTimeout(() => {
            remove(uid, id)
              .catch(() => {
                console.error("Failed to remove specialist from saved");
              })
              .finally(() => {
                setStatus("Initial");
              });
          }, 2000);
        }}
        className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2"
      >
        <Lucide.Heart className="size-5 fill-red-500 stroke-neutral-800" />
        <span className="text-sm font-normal text-neutral-800">Saved</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setStatus("Pending");
        setTimeout(() => {
          save(uid, id, "Specialist")
            .catch(() => {
              console.error("Failed to save specialist");
            })
            .finally(() => {
              setStatus("Initial");
            });
        }, 2000);
      }}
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
