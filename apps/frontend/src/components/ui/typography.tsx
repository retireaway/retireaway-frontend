import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const eyebrowVariants = cva(
  "font-roboto-mono text-[10px] tracking-wider uppercase",
  {
    variants: {
      tone: {
        muted: "text-brand-text-light",
        primary: "text-brand-primary font-medium",
        accent: "text-brand-accent font-medium",
        inverse: "text-brand-surface/65",
        inversePrimary: "text-brand-primary-light font-medium",
      },
    },
    defaultVariants: {
      tone: "muted",
    },
  },
);

export type EyebrowProps = React.ComponentProps<"span"> &
  VariantProps<typeof eyebrowVariants>;

export function Eyebrow({ className, tone, ...props }: EyebrowProps) {
  return (
    <span className={cn(eyebrowVariants({ tone }), className)} {...props} />
  );
}

export function PageTitle({
  className,
  ...props
}: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "text-2xl font-normal tracking-tight text-brand-text sm:text-3xl",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-lg font-medium tracking-tight text-brand-text sm:text-xl",
        className,
      )}
      {...props}
    />
  );
}

export function MutedText({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-xs leading-relaxed text-brand-text-muted sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function MonoValue({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("font-roboto-mono text-xs font-medium text-brand-text", className)}
      {...props}
    />
  );
}
