import * as React from "react";
import { cn } from "./cn";

function SpecListRoot({
  className,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      className={cn("divide-y divide-dashed divide-brand-base/25", className)}
      {...props}
    />
  );
}

function SpecListRow({
  label,
  value,
  className,
}: {
  readonly label: React.ReactNode;
  readonly value: React.ReactNode;
  readonly className?: string;
}) {
  return (
    <div
      className={cn("flex items-baseline justify-between gap-3 py-2.5", className)}
    >
      <dt className="text-xs text-brand-text-muted">{label}</dt>
      <dd className="shrink-0 font-roboto-mono text-xs font-medium text-brand-text">
        {value}
      </dd>
    </div>
  );
}

function SpecListLeaderRow({
  label,
  value,
  className,
}: {
  readonly label: string;
  readonly value: React.ReactNode;
  readonly className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-2", className)}>
      <span className="text-xs text-brand-text-muted">{label}</span>
      <div className="mb-1 grow border-b border-dashed border-brand-base/25" />
      <span className="font-roboto-mono text-xs font-medium text-brand-text">
        {value}
      </span>
    </div>
  );
}

export const SpecList = {
  Root: SpecListRoot,
  Row: SpecListRow,
  LeaderRow: SpecListLeaderRow,
} as const;
