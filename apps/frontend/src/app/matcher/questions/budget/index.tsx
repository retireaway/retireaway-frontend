import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";
import { useCurrency } from "#/contexts/currency";
import { formatCurrency } from "#/utils/currency";

type BudgetT =
  | "single-up-to-1800"
  | "single-up-to-2500"
  | "single-up-to-3500"
  | "single-up-to-5000"
  | "couple-up-to-2500"
  | "couple-up-to-3500"
  | "couple-up-to-4500"
  | "couple-up-to-6500";

export type BudgetOption = {
  readonly slug: BudgetT;
  readonly max: number;
  readonly title: string;
  readonly subtitle: string;
};

export const SINGLE_BUDGET_OPTIONS: BudgetOption[] = [
  {
    slug: "single-up-to-1800",
    max: 1800,
    title: "Up to $1,800 / month",
    subtitle:
      "High comfort and active leisure in emerging value havens; modest, thrifty living in regional Europe.",
  },
  {
    slug: "single-up-to-2500",
    max: 2500,
    title: "Up to $2,500 / month",
    subtitle:
      "The solo expat sweet spot: relaxed Mediterranean living and upper-tier luxury in emerging destinations.",
  },
  {
    slug: "single-up-to-3500",
    max: 3500,
    title: "Up to $3,500 / month",
    subtitle:
      "Generous flexibility: opens premier Mediterranean coastal towns and comfortable living across Western Europe.",
  },
  {
    slug: "single-up-to-5000",
    max: 5000,
    title: "Up to $5,000 / month",
    subtitle:
      "Unrestricted global reach: opens premier world capitals and the most sought-after destinations worldwide.",
  },
];

export const COUPLE_BUDGET_OPTIONS: BudgetOption[] = [
  {
    slug: "couple-up-to-2500",
    max: 2500,
    title: "Up to $2,500 / month",
    subtitle:
      "Sensible dual living: excellent lifestyle leverage in value havens, or thrifty living in rural Europe.",
  },
  {
    slug: "couple-up-to-3500",
    max: 3500,
    title: "Up to $3,500 / month",
    subtitle:
      "The classic couple's benchmark: relaxed Southern European living and premium comfort in the Americas.",
  },
  {
    slug: "couple-up-to-4500",
    max: 4500,
    title: "Up to $4,500 / month",
    subtitle:
      "Generous dual lifestyle: spacious living along prime Mediterranean coastlines and major cultural cities.",
  },
  {
    slug: "couple-up-to-6500",
    max: 6500,
    title: "Up to $6,500 / month",
    subtitle:
      "High-capacity dual budget: comfortable living in premier global capitals with zero lifestyle compromises.",
  },
];

export function Budget({
  household,
  defaultSelected,
  handleBack,
  handleNext,
}: {
  household: "single" | "couple" | "family";
  defaultSelected?: BudgetT | undefined;
  handleBack: (value: BudgetT | undefined) => void;
  handleNext: (value: BudgetT) => void;
}) {
  const [currency] = useCurrency();
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>What is your target monthly living budget?</QuestionTitle>

      <div className="h-2" />

      <QuestionDescription>
        Your estimated monthly spending covers rent, groceries, utilities,
        healthcare, and daily leisure. We'll prioritize destinations where your
        money stretches comfortably.
      </QuestionDescription>

      <div className="h-4" />

      <OptionList>
        {(household === "single"
          ? SINGLE_BUDGET_OPTIONS
          : COUPLE_BUDGET_OPTIONS
        ).map((item) => {
          const max = formatCurrency(item.max, currency, "Exact");

          return (
            <OptionListItem
              key={item.slug}
              slug={item.slug}
              title={`Up to ${max} / month`}
              isSelected={selected === item.slug}
              subtitle={item.subtitle}
              handleClick={() => {
                setSelected((value) => {
                  if (value === item.slug) {
                    return undefined;
                  }

                  return item.slug;
                });
              }}
            />
          );
        })}
      </OptionList>

      <div className="h-12 grow" />

      <div className="flex justify-between">
        <ButtonBack
          isDisabled={false}
          handleClick={() => {
            handleBack(selected);
          }}
        />
        {selected === undefined ? (
          <ButtonNext isDisabled={true} />
        ) : (
          <ButtonNext
            handleClick={() => {
              handleNext(selected);
            }}
          />
        )}
      </div>
    </>
  );
}
