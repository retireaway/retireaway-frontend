import * as React from "react";
import { cn } from "./cn";
import { Eyebrow, MutedText, SectionTitle } from "./typography";

function SectionHeaderRoot({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-3 border-b border-brand-base/15 pb-3.5",
        className,
      )}
      {...props}
    />
  );
}

function SectionHeaderHeading({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("min-w-0", className)} {...props} />;
}

function SectionHeaderActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export const SectionHeader = {
  Root: SectionHeaderRoot,
  Heading: SectionHeaderHeading,
  Eyebrow,
  Title: SectionTitle,
  Description: MutedText,
  Actions: SectionHeaderActions,
} as const;
