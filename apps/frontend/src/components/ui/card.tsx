import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const cardRootVariants = cva("flex flex-col border transition-colors", {
  variants: {
    variant: {
      default: "border-brand-base/20 bg-brand-surface-light",
      selected:
        "border-brand-primary bg-brand-surface-light ring-1 ring-brand-primary/30",
      muted: "border-brand-base/20 bg-brand-surface/50",
      primary: "border-brand-primary bg-brand-primary text-brand-surface",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type CardRootProps = React.ComponentProps<"article"> &
  VariantProps<typeof cardRootVariants>;

function CardRoot({ className, variant, ...props }: CardRootProps) {
  return (
    <article
      className={cn(cardRootVariants({ variant }), className)}
      {...props}
    />
  );
}

function CardMedia({
  className,
  aspect = "wide",
  ...props
}: React.ComponentProps<"div"> & {
  readonly aspect?: "wide" | "cinema" | "video";
}) {
  const aspectClass =
    aspect === "cinema"
      ? "aspect-[16/9]"
      : aspect === "video"
        ? "aspect-video"
        : "aspect-[16/10]";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-b border-brand-base/15 bg-brand-surface",
        aspectClass,
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 border-b border-brand-base/15 bg-brand-surface/50 px-4 py-3",
        className,
      )}
      {...props}
    />
  );
}

function CardBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-1 flex-col p-4 sm:p-5", className)}
      {...props}
    />
  );
}

function CardFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mt-auto pt-4",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-t border-brand-base/15 pt-3.5">
        {props.children}
      </div>
    </div>
  );
}

export const Card = {
  Root: CardRoot,
  Media: CardMedia,
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
} as const;
