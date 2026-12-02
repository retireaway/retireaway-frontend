import * as React from "react";
import { cn } from "./cn";

function MetricGridRoot({
  className,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      className={cn(
        "grid border border-dashed border-brand-base/30 bg-brand-surface/35",
        className,
      )}
      {...props}
    />
  );
}

function MetricGridCell({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("border-dashed border-brand-base/25 px-3 py-2.5", className)}
      {...props}
    />
  );
}

function MetricGridLabel({
  className,
  ...props
}: React.ComponentProps<"dt">) {
  return (
    <dt
      className={cn(
        "font-roboto-mono text-[9px] tracking-wider text-brand-text-light uppercase",
        className,
      )}
      {...props}
    />
  );
}

function MetricGridValue({
  className,
  ...props
}: React.ComponentProps<"dd">) {
  return (
    <dd
      className={cn(
        "mt-0.5 font-roboto-mono text-xs font-medium text-brand-text",
        className,
      )}
      {...props}
    />
  );
}

export const MetricGrid = {
  Root: MetricGridRoot,
  Cell: MetricGridCell,
  Label: MetricGridLabel,
  Value: MetricGridValue,
} as const;
