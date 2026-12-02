import * as React from "react";
import { cn } from "./cn";
import { assertDefined } from "#/utils/assert";

type SegmentedContextValue = {
  readonly value: string | undefined;
  readonly isDisabled: boolean;
  readonly onValueChange: (nextValue: string) => void;
};

const SegmentedContext = React.createContext<SegmentedContextValue | undefined>(
  undefined,
);

type SegmentedRootProps = {
  readonly value: string | undefined;
  readonly isDisabled?: boolean;
  readonly onValueChange: (nextValue: string) => void;
  readonly className?: string;
  readonly children: React.ReactNode;
};

function SegmentedRoot({
  value,
  isDisabled = false,
  onValueChange,
  className,
  children,
}: SegmentedRootProps) {
  return (
    <SegmentedContext value={{ value, isDisabled, onValueChange }}>
      <div
        role="radiogroup"
        className={cn(
          "grid h-11 auto-cols-fr grid-flow-col divide-x divide-brand-base/20 border border-brand-base/25 bg-brand-surface-light",
          className,
        )}
      >
        {children}
      </div>
    </SegmentedContext>
  );
}

type SegmentedItemProps = {
  readonly itemValue: string;
  readonly className?: string;
  readonly children: React.ReactNode;
};

function SegmentedItem({
  itemValue,
  className,
  children,
}: SegmentedItemProps) {
  const context = React.use(SegmentedContext);
  assertDefined(context, "SegmentedControl.Item must be inside Root");

  const isSelected = context.value === itemValue;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      disabled={context.isDisabled}
      onClick={() => {
        context.onValueChange(itemValue);
      }}
      className={cn(
        "cursor-pointer font-roboto-mono text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        isSelected
          ? "bg-brand-primary font-medium text-white"
          : "text-brand-text-muted hover:text-brand-text",
        className,
      )}
    >
      {children}
    </button>
  );
}

export const SegmentedControl = {
  Root: SegmentedRoot,
  Item: SegmentedItem,
} as const;
