import { Button } from "@base-ui/react/button";
import * as Lucide from "lucide-react";

export function QuestionTitle({ children }: React.PropsWithChildren) {
  return (
    <header className="">
      <h1 className="text-xl font-medium tracking-tight text-brand-primary sm:text-2xl">
        {children}
      </h1>
    </header>
  );
}

export function QuestionDescription({ children }: React.PropsWithChildren) {
  return (
    <p className="text-sm leading-relaxed text-brand-primary sm:text-base">
      {children}
    </p>
  );
}

export function ButtonNext({
  isDisabled,
  handleClick,
}: {
  isDisabled?: boolean;
  handleClick?: () => void;
}) {
  return (
    <Button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      className="data-disabled:opacity-20"
    >
      <div className="flex w-min cursor-pointer items-center gap-1 rounded-s-full rounded-e-full">
        <p className="text-base font-medium">Next</p>
        <Lucide.ArrowRight className="size-4 stroke-brand-base" />
      </div>
    </Button>
  );
}

export function ButtonBack({
  isDisabled,
  handleClick,
}: {
  isDisabled?: boolean;
  handleClick?: () => void;
}) {
  return (
    <Button
      disabled={isDisabled}
      type="button"
      onClick={handleClick}

      className="data-disabled:opacity-20"
    >
      <div className="flex w-min cursor-pointer items-center gap-1 rounded-s-full rounded-e-full">
        <Lucide.ArrowLeft className="size-4 stroke-brand-base" />
        <p className="text-base font-medium">Back</p>
      </div>
    </Button>
  );
}

export function OptionList({ children }: React.PropsWithChildren) {
  return (
    <ul className="flex flex-col gap-2 divide-brand-base/20">{children}</ul>
  );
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
  slug: string;
  title: string;
  subtitle: string;
  isDisabled?: boolean;
  isSelected?: boolean;
  isMultichoice?: boolean;
  handleClick: (slug: string) => void;
}) {
  if (isSelected) {
    return (
      <li className="">
        <Button
          type="button"
          className="w-full cursor-pointer rounded-lg border border-brand-primary bg-brand-primary-light/30 px-4 py-4 text-left shadow-lg"
          onClick={() => {
            handleClick(slug);
          }}
        >
          {isMultichoice ? (
            <div className="flex items-center gap-4">
              <Lucide.SquareCheckBig className="size-5 shrink-0 stroke-brand-primary stroke-2" />
              <p className="text-base font-medium tracking-tight text-brand-primary">
                {title}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Lucide.CircleCheckBig className="size-5 shrink-0 stroke-brand-primary stroke-2" />
              <p className="text-base font-medium tracking-tight text-brand-primary">
                {title}
              </p>
            </div>
          )}

          <div className="h-2" />

          <div className="flex items-center gap-4">
            <Lucide.Check className="size-5 shrink-0 stroke-transparent stroke-2" />
            <p className="text-sm leading-relaxed font-normal text-brand-primary">
              {subtitle}
            </p>
          </div>
        </Button>
      </li>
    );
  }

  return (
    <li className="">
      <Button
        disabled={isDisabled}
        type="button"
        className="w-full cursor-pointer rounded-lg border border-transparent px-4 py-4 text-left data-disabled:opacity-20"
        onClick={() => {
          handleClick(slug);
        }}
      >
        {isMultichoice ? (
          <div className="flex items-center gap-4">
            <Lucide.Square className="size-5 shrink-0 stroke-brand-primary stroke-2" />
            <p className="text-base font-medium tracking-tight text-brand-primary">
              {title}
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Lucide.Circle className="size-5 shrink-0 stroke-brand-primary stroke-2" />
            <p className="text-base font-medium tracking-tight text-brand-primary">
              {title}
            </p>
          </div>
        )}

        <div className="h-2" />

        <div className="flex items-center gap-4">
          <Lucide.Check className="size-5 shrink-0 stroke-transparent stroke-3" />
          <p className="text-sm leading-relaxed font-normal text-brand-primary">
            {subtitle}
          </p>
        </div>
      </Button>
    </li>
  );
}
