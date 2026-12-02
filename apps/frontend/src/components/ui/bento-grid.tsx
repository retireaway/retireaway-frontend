import * as React from "react";
import { cn } from "./cn";

function BentoGridRoot({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "border border-dashed border-brand-base/30 bg-brand-surface-light",
        className,
      )}
      {...props}
    />
  );
}

function BentoGridRow({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 border-b border-dashed border-brand-base/30 last:border-b-0 lg:grid-cols-12",
        className,
      )}
      {...props}
    />
  );
}

function BentoGridCell({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "border-b border-dashed border-brand-base/30 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0",
        className,
      )}
      {...props}
    />
  );
}

function BentoGridTile({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn("flex h-full flex-col p-5 sm:p-6", className)}
      {...props}
    />
  );
}

function BentoGridTileHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-start justify-between gap-3", className)}
      {...props}
    />
  );
}

export const BentoGrid = {
  Root: BentoGridRoot,
  Row: BentoGridRow,
  Cell: BentoGridCell,
  Tile: BentoGridTile,
  TileHeader: BentoGridTileHeader,
} as const;
