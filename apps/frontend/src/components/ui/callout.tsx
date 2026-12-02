import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "./cn";

const calloutVariants = cva(
  "border border-dashed px-4 py-3 text-xs leading-relaxed",
  {
    variants: {
      variant: {
        neutral: "border-brand-base/30 bg-brand-surface/50 text-brand-text-muted",
        primary: "border-brand-primary/40 bg-brand-primary/5 text-brand-primary",
        error: "border-brand-accent/40 bg-brand-accent/5 text-brand-accent",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export type CalloutProps = React.ComponentProps<"div"> &
  VariantProps<typeof calloutVariants> & {
    readonly icon?: React.ReactNode | undefined;
    readonly title?: string | undefined;
  };

export function Callout({
  className,
  variant,
  icon,
  title,
  children,
  ...props
}: CalloutProps) {
  return (
    <div className={cn(calloutVariants({ variant }), className)} {...props}>
      {icon !== undefined || title !== undefined ? (
        <div className="flex items-start gap-2.5">
          {icon !== undefined && (
            <span className="mt-0.5 shrink-0">{icon}</span>
          )}
          <div className="min-w-0 flex-1">
            {title !== undefined && (
              <p className="mb-1 font-medium">{title}</p>
            )}
            {children}
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
