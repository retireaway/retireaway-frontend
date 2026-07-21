import * as Lucide from "lucide-react";
import * as React from "react";
import type { CountryT } from "#/types/country";
import { ICONS } from "#/config";
import { useSession } from "#/contexts/session";
import { remove, save } from "#/lib/firebase";

export function Hero({ country }: { country: CountryT }) {
  const session = useSession();

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
    compactDisplay: "short",
  });

  return (
    <div className="px-6">
      <div className="flex items-center gap-x-1 gap-y-0">
        <p className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
          #{country.region}
        </p>

        <Lucide.ChevronRight className="mt-1 size-3.5 shrink-0" />

        <p className="truncate border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
          #{country.subregion}
        </p>

        <Lucide.ChevronRight className="mt-1 size-3.5 shrink-0" />

        <p className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
          #{country.name}
        </p>
      </div>

      <div className="h-4" />

      <div className="flex items-center justify-between">
        <div>
          <header>
            <h1 className="text-2xl leading-tight font-extrabold tracking-tight text-neutral-800 lg:text-4xl">
              {country.name}
            </h1>
          </header>

          <div className="h-2" />

          <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
            <div className="flex items-center gap-1 lg:gap-2">
              <Chip icon={ICONS.get(country.climate)} text={country.climate} />

              <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 lg:size-2" />

              <Chip icon={Lucide.MapPinned} text={country.subregion} />
            </div>

            <Lucide.CircleSmall className="hidden size-1.5 fill-neutral-700 stroke-neutral-400 lg:block lg:size-2" />

            <div className="flex items-center gap-1 lg:gap-2">
              <Chip
                icon={Lucide.UserRound}
                text={`Single ${formatter.format(country.expenditure.single)}/month`}
              />

              <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 lg:size-2" />

              <Chip
                icon={Lucide.UsersRound}
                text={`Couple ${formatter.format(country.expenditure.couple)}/month`}
              />
            </div>
          </div>
        </div>

        <div className="hidden gap-1 lg:flex">
          {session.tag === "Authenticated" && session.profile !== undefined && (
            <ButtonToggleCountry
              id={country.id}
              uid={session.uid}
              isSaved={Object.hasOwn(session.profile.saved, country.id)}
            />
          )}
          <ButtonShare />
          <ButtonCompare />
        </div>
      </div>

      <div className="lg:hidden">
        <div className="h-4" />

        <div className="flex gap-1">
          {session.tag === "Authenticated" && session.profile !== undefined && (
            <ButtonToggleCountry
              id={country.id}
              uid={session.uid}
              isSaved={Object.hasOwn(session.profile.saved, country.id)}
            />
          )}
          <ButtonShare />
          <ButtonCompare />
        </div>
      </div>
    </div>
  );
}

export function Chip({
  icon: Icon,
  text,
}: {
  icon?: undefined | Lucide.LucideIcon;
  text: string;
}) {
  return (
    <div className="flex flex-row items-center justify-start gap-1 lg:gap-1.5">
      {Icon && (
        <Icon className="size-4 shrink-0 stroke-neutral-800 lg:size-4.5" />
      )}

      <div className="flex w-min items-center gap-1 border-b border-neutral-800">
        <span className="text-sm font-medium whitespace-nowrap text-neutral-800">
          {text}
        </span>
      </div>
    </div>
  );
}

export function ButtonToggleCountry({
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
        className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white p-2"
      >
        <Lucide.LoaderCircle className="size-4 animate-spin stroke-neutral-800" />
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
                console.error("Failed to remove country from saved");
              })
              .finally(() => {
                setStatus("Initial");
              });
          }, 2000);
        }}
        className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white p-2"
      >
        <Lucide.Heart className="size-4 fill-red-500 stroke-neutral-800" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setStatus("Pending");
        setTimeout(() => {
          save(uid, id, "Country")
            .catch(() => {
              console.error("Failed to save country");
            })
            .finally(() => {
              setStatus("Initial");
            });
        }, 2000);
      }}
      className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white p-2"
    >
      <Lucide.Heart className="size-4 stroke-neutral-800" />
    </button>
  );
}

function ButtonShare() {
  return (
    <button
      type="button"
      className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white p-2"
    >
      <Lucide.Share2 className="size-4 stroke-neutral-800" />
    </button>
  );
}

function ButtonCompare() {
  return (
    <button
      type="button"
      className="flex flex-row items-center justify-center gap-0.5 rounded-s-full rounded-e-full border border-neutral-600 bg-white px-3 py-2"
    >
      <Lucide.GitCompareArrows className="size-4 stroke-neutral-800" />
      <span className="text-xs font-semibold tracking-tight text-neutral-800">
        Compare
      </span>
    </button>
  );
}
