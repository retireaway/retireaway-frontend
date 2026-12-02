import { Button as BaseButton } from "@base-ui/react/button";
import * as Lucide from "lucide-react";
import type * as React from "react";
import { Button } from "#/components/ui/button";
import { cn } from "#/components/ui/cn";

export function QuizOptionList({ children }: React.PropsWithChildren) {
  return <ul className="flex flex-col gap-2.5">{children}</ul>;
}

export type QuizOptionItemProps = {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly isSelected: boolean;
  readonly isMultichoice: boolean;
  readonly isDisabled?: boolean | undefined;
  readonly onSelect: (slug: string) => void;
};

function SelectionIndicator({
  isSelected,
  isMultichoice,
}: {
  readonly isSelected: boolean;
  readonly isMultichoice: boolean;
}) {
  const iconClass = cn(
    "size-4 shrink-0",
    isSelected ? "stroke-brand-primary" : "stroke-brand-text-lighter",
  );

  if (isMultichoice) {
    return isSelected ? (
      <Lucide.SquareCheck className={iconClass} />
    ) : (
      <Lucide.Square className={iconClass} />
    );
  }

  return isSelected ? (
    <Lucide.CircleCheck className={iconClass} />
  ) : (
    <Lucide.Circle className={iconClass} />
  );
}

export function QuizOptionItem({
  slug,
  title,
  subtitle,
  isSelected,
  isMultichoice,
  isDisabled = false,
  onSelect,
}: QuizOptionItemProps) {
  return (
    <li>
      <BaseButton
        disabled={isDisabled}
        type="button"
        onClick={() => {
          onSelect(slug);
        }}
        className={cn(
          "flex w-full cursor-pointer items-start gap-3.5 border px-4 py-3.5 text-left transition-colors data-disabled:cursor-not-allowed data-disabled:opacity-30",
          isSelected
            ? "border-brand-primary bg-brand-primary/[0.06]"
            : "border-brand-base/20 bg-brand-surface-light hover:border-brand-base/40 hover:bg-brand-surface/50",
        )}
      >
        <span className="mt-0.5">
          <SelectionIndicator
            isSelected={isSelected}
            isMultichoice={isMultichoice}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "block text-sm font-medium tracking-tight",
              isSelected ? "text-brand-primary" : "text-brand-text",
            )}
          >
            {title}
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-brand-text-muted">
            {subtitle}
          </span>
        </span>
      </BaseButton>
    </li>
  );
}

export function QuizStepNav({
  isBackDisabled,
  isNextDisabled,
  nextLabel = "Next",
  onBack,
  onNext,
}: {
  readonly isBackDisabled: boolean;
  readonly isNextDisabled: boolean;
  readonly nextLabel?: string | undefined;
  readonly onBack: () => void;
  readonly onNext: () => void;
}) {
  return (
    <div className="mt-10 flex items-center justify-between gap-4">
      <Button
        variant="secondary"
        size="md"
        disabled={isBackDisabled}
        onClick={onBack}
        className="text-brand-text-muted disabled:opacity-30"
      >
        <Lucide.ArrowLeft className="size-3.5" />
        <span>Back</span>
      </Button>

      <Button
        variant="primary"
        size="md"
        disabled={isNextDisabled}
        onClick={onNext}
        className="px-5 disabled:opacity-35"
      >
        <span>{nextLabel}</span>
        <Lucide.ArrowRight className="size-3.5" />
      </Button>
    </div>
  );
}
