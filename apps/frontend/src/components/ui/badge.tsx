import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "./cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 font-roboto-mono text-[10px]",
  {
    variants: {
      variant: {
        tag: "border border-brand-base/15 bg-brand-surface/70 px-2 py-0.5 text-brand-text-muted",
        tagPrimary:
          "border border-brand-primary/30 bg-brand-primary/5 px-2 py-0.5 font-medium text-brand-primary",
        tagAccent:
          "border border-brand-accent/35 bg-brand-accent/5 px-2 py-0.5 font-medium text-brand-accent",
        pillSurface:
          "h-7 rounded-full border border-brand-base/25 bg-brand-surface-light/95 px-2.5 font-medium text-brand-text",
        pillPrimary:
          "h-7 rounded-full border border-brand-primary bg-brand-primary/95 px-2.5 font-medium text-white",
        pillAccent:
          "h-7 rounded-full border border-brand-accent bg-brand-accent/95 px-2.5 font-medium text-white",
        outlinePill:
          "rounded-full border border-brand-base/20 px-2.5 py-0.5 text-[11px] text-brand-text-muted",
        outlinePillPrimary:
          "rounded-full border border-brand-primary/30 bg-brand-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-brand-primary",
        outlinePillAccent:
          "rounded-full border border-brand-accent/40 bg-brand-accent/5 px-2.5 py-0.5 text-[11px] font-medium text-brand-accent",
        statusActive:
          "rounded-full border border-brand-primary bg-brand-primary/[0.07] px-2.5 py-0.5 font-medium text-brand-primary",
        statusDone:
          "rounded-full border border-brand-primary-light bg-brand-primary-light px-2.5 py-0.5 font-medium text-brand-primary-dark",
      },
    },
    defaultVariants: {
      variant: "tag",
    },
  },
);

export type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
