import * as React from "react";
import { cn } from "./cn";

function EmptyStateRoot({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "border border-dashed border-brand-base/30 bg-brand-surface/40 px-6 py-14 text-center",
        className,
      )}
      {...props}
    />
  );
}

function EmptyStateTitle({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-sm font-medium text-brand-text sm:text-base", className)}
      {...props}
    />
  );
}

function EmptyStateDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "mx-auto mt-2 max-w-md text-xs leading-relaxed text-brand-text-muted",
        className,
      )}
      {...props}
    />
  );
}

function EmptyStateActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-5 flex flex-wrap items-center justify-center gap-2", className)}
      {...props}
    />
  );
}

export const EmptyState = {
  Root: EmptyStateRoot,
  Title: EmptyStateTitle,
  Description: EmptyStateDescription,
  Actions: EmptyStateActions,
} as const;
