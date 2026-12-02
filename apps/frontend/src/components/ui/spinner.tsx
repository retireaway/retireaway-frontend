import * as Lucide from "lucide-react";
import { cn } from "./cn";

export function Spinner({ className }: { readonly className?: string }) {
  return (
    <Lucide.LoaderCircle
      aria-hidden="true"
      className={cn("size-4 shrink-0 animate-spin stroke-brand-primary", className)}
    />
  );
}

export function LoadingLabel({
  label,
  className,
}: {
  readonly label: string;
  readonly className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 font-roboto-mono text-xs text-brand-text-muted",
        className,
      )}
    >
      <Spinner />
      <span>{label}</span>
    </div>
  );
}
