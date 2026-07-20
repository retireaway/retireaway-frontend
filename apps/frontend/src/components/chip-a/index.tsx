import { type LucideIcon } from "lucide-react";

export function ChipA({
  icon: Icon,
  text,
}: {
  icon?: undefined | LucideIcon;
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
