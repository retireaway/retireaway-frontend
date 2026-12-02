import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";
import { assertNonEmptyString } from "#/utils/assert";

const flagVariants = cva(
  "shrink-0 border border-brand-base/25 bg-brand-surface object-cover",
  {
    variants: {
      shape: {
        circle: "rounded-full",
        rect: "rounded-none",
      },
      size: {
        xs: "size-3.5",
        sm: "size-4",
        md: "size-6",
        lg: "size-7",
      },
    },
    compoundVariants: [
      { shape: "rect", size: "sm", className: "h-3 w-4.5" },
      { shape: "rect", size: "md", className: "h-4 w-6" },
    ],
    defaultVariants: {
      shape: "circle",
      size: "md",
    },
  },
);

export type FlagProps = VariantProps<typeof flagVariants> & {
  readonly code: string;
  readonly label: string;
  readonly className?: string | undefined;
};

export function Flag({ code, label, shape, size, className }: FlagProps) {
  assertNonEmptyString(code, "Flag country code");
  assertNonEmptyString(label, "Flag label");

  return (
    <img
      src={`https://flagcdn.com/${code.toLowerCase()}.svg`}
      alt={`Flag of ${label}`}
      loading="lazy"
      className={cn(flagVariants({ shape, size }), className)}
    />
  );
}
