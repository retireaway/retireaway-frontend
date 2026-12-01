import * as React from "react";
import { Button } from "@base-ui/react/button";
import * as Lucide from "lucide-react";

export function QuestionTitle({ children }: React.PropsWithChildren) {
  return (
    <header>
      <h1 className="text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
        {children}
      </h1>
    </header>
  );
}

export function QuestionDescription({ children }: React.PropsWithChildren) {
  return (
    <p className="max-w-2xl text-sm leading-relaxed text-brand-text-muted">
      {children}
    </p>
  );
}

export function ButtonNext({
  isDisabled,
  handleClick,
}: {
  readonly isDisabled?: boolean;
  readonly handleClick?: () => void;
}) {
  return (
    <Button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-primary px-5 text-xs font-medium text-white transition-opacity hover:opacity-90 data-disabled:cursor-not-allowed data-disabled:opacity-35"
    >
      <span>Next</span>
      <Lucide.ArrowRight className="size-3.5" />
    </Button>
  );
}

export function ButtonBack({
  isDisabled,
  handleClick,
}: {
  readonly isDisabled?: boolean;
  readonly handleClick?: () => void;
}) {
  return (
    <Button
      disabled={isDisabled}
      type="button"
      onClick={handleClick}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-brand-base/25 bg-brand-surface-light px-4 text-xs font-medium text-brand-text-muted transition-colors hover:border-brand-base/45 hover:text-brand-text data-disabled:cursor-not-allowed data-disabled:opacity-30"
    >
      <Lucide.ArrowLeft className="size-3.5" />
      <span>Back</span>
    </Button>
  );
}

export function OptionList({ children }: React.PropsWithChildren) {
  return <ul className="flex flex-col gap-2.5">{children}</ul>;
}

export function OptionListItem({
  slug,
  title,
  subtitle,
  isDisabled,
  isSelected,
  isMultichoice,
  handleClick,
}: {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly isDisabled?: boolean;
  readonly isSelected?: boolean;
  readonly isMultichoice?: boolean;
  readonly handleClick: (slug: string) => void;
}) {
  const iconClass = isSelected
    ? "size-4 shrink-0 stroke-brand-primary"
    : "size-4 shrink-0 stroke-brand-text-lighter";

  let indicator: React.ReactNode;
  if (isMultichoice) {
    indicator = isSelected ? (
      <Lucide.SquareCheck className={iconClass} />
    ) : (
      <Lucide.Square className={iconClass} />
    );
  } else {
    indicator = isSelected ? (
      <Lucide.CircleCheck className={iconClass} />
    ) : (
      <Lucide.Circle className={iconClass} />
    );
  }

  return (
    <li>
      <Button
        disabled={isDisabled}
        type="button"
        onClick={() => {
          handleClick(slug);
        }}
        className={`flex w-full cursor-pointer items-start gap-3.5 border px-4 py-3.5 text-left transition-colors data-disabled:cursor-not-allowed data-disabled:opacity-30 ${
          isSelected
            ? "border-brand-primary bg-brand-primary/[0.06]"
            : "border-brand-base/20 bg-brand-surface-light hover:border-brand-base/40 hover:bg-brand-surface/50"
        }`}
      >
        <span className="mt-0.5">{indicator}</span>
        <span className="min-w-0 flex-1">
          <span
            className={`block text-sm font-medium tracking-tight ${
              isSelected ? "text-brand-primary" : "text-brand-text"
            }`}
          >
            {title}
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-brand-text-muted">
            {subtitle}
          </span>
        </span>
      </Button>
    </li>
  );
}
