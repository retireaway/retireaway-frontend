import * as Lucide from "lucide-react";
import * as React from "react";
import { cn } from "./cn";
import { Eyebrow } from "./typography";

function FieldRoot({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)} {...props} />
  );
}

function FieldGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("text-xs font-medium text-brand-text", className)}
      {...props}
    />
  );
}

function FieldMonoLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return <Eyebrow className={className} {...props} />;
}

function FieldHint({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "font-roboto-mono text-[10px] text-brand-text-light",
        className,
      )}
      {...props}
    />
  );
}

function FieldError({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      role="alert"
      className={cn("font-roboto-mono text-[11px] text-brand-accent", className)}
      {...props}
    />
  );
}

export const Field = {
  Root: FieldRoot,
  Group: FieldGroup,
  Label: FieldLabel,
  MonoLabel: FieldMonoLabel,
  Hint: FieldHint,
  Error: FieldError,
} as const;

export function TextInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function NumberInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type="number"
      className={cn(
        "h-11 border border-brand-base/25 bg-brand-surface-light px-3.5 font-roboto-mono text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function TextArea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "border border-brand-base/25 bg-brand-surface-light p-3.5 text-sm text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function NativeSelect({
  className,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-11 w-full border border-brand-base/25 bg-brand-surface-light px-3 font-roboto-mono text-xs text-brand-text outline-none focus:border-brand-primary disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function SearchInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <div className="relative">
      <Lucide.Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-brand-text-lighter"
      />
      <input
        type="search"
        className={cn(
          "h-9 w-full border border-brand-base/25 bg-brand-surface-light pr-3 pl-8.5 text-xs text-brand-text outline-none placeholder:text-brand-text-lighter focus:border-brand-primary",
          className,
        )}
        {...props}
      />
    </div>
  );
}
