import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "./cn";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "cursor-pointer rounded-full bg-brand-primary font-medium text-white hover:opacity-90",
        secondary:
          "cursor-pointer rounded-full border border-brand-base/25 bg-brand-surface-light font-medium text-brand-text hover:border-brand-primary hover:text-brand-primary",
        accent:
          "cursor-pointer rounded-full bg-brand-accent font-medium text-white hover:opacity-90",
        dashed:
          "cursor-pointer rounded-full border border-dashed border-brand-base/40 bg-brand-surface-light font-medium text-brand-text-muted hover:border-brand-primary hover:text-brand-primary",
        outlineSquare:
          "cursor-pointer border border-brand-base/25 bg-brand-surface-light font-roboto-mono text-brand-text hover:border-brand-primary hover:text-brand-primary",
        outlineDanger:
          "cursor-pointer border border-brand-base/25 bg-brand-surface-light font-roboto-mono text-brand-text-muted hover:border-brand-accent hover:text-brand-accent",
        chip:
          "cursor-pointer border border-brand-base/20 bg-brand-surface-light font-roboto-mono text-brand-text-muted hover:border-brand-base/40 hover:text-brand-text",
        chipActive:
          "cursor-pointer border border-brand-primary bg-brand-primary font-roboto-mono text-white",
        inlinePrimary:
          "cursor-pointer font-roboto-mono font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark",
        inlineMuted:
          "cursor-pointer font-roboto-mono text-brand-text-muted underline underline-offset-4 hover:text-brand-text",
        inlineDanger:
          "cursor-pointer font-roboto-mono text-brand-text-muted underline underline-offset-4 hover:text-brand-accent",
        inverse:
          "cursor-pointer rounded-full bg-brand-surface font-semibold text-brand-primary hover:bg-white",
      },
      size: {
        xs: "h-7 px-2.5 text-[10px]",
        sm: "h-8 px-3.5 text-xs",
        md: "h-9 px-4 text-xs",
        lg: "h-11 px-6 text-sm",
        iconSm: "size-7 rounded-full p-0",
        iconMd: "size-8 rounded-full p-0",
        inline: "h-auto p-0 text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  const effectiveSize =
    size ?? (variant?.startsWith("inline") === true ? "inline" : "md");

  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size: effectiveSize }), className)}
      {...props}
    />
  );
}
