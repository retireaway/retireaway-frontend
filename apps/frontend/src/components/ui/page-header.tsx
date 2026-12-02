import * as React from "react";
import { cn } from "./cn";
import { Eyebrow, MutedText, PageTitle } from "./typography";

function PageHeaderRoot({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4 border-b border-dashed border-brand-base/30 pb-6 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
      {...props}
    />
  );
}

function PageHeaderHeading({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("min-w-0", className)} {...props} />;
}

function PageHeaderActions({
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

export const PageHeader = {
  Root: PageHeaderRoot,
  Heading: PageHeaderHeading,
  Eyebrow,
  Title: PageTitle,
  Description: MutedText,
  Actions: PageHeaderActions,
} as const;
