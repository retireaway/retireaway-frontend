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

export type BudgetOption = {
  readonly slug: string;
  readonly min: number;
  readonly max: number | undefined;
  readonly title: string;
  readonly subtitle: string;
};

export const SINGLE_BUDGET_OPTIONS: BudgetOption[] = [
  {
    slug: "single-500-1000",
    min: 500,
    max: 1000,
    title: "$500 – $1,000 / month",
    subtitle: "Lean, affordable living in high-value destinations.",
  },
  {
    slug: "single-1000-1500",
    min: 1001,
    max: 1500,
    title: "$1,001 – $1,500 / month",
    subtitle:
      "Balanced living with modern amenities, dining out, and private healthcare.",
  },
  {
    slug: "single-1500-2000",
    min: 1501,
    max: 2000,
    title: "$1,501 – $2,000 / month",
    subtitle:
      "Spacious lifestyle in established cultural capitals and coastal towns.",
  },
  {
    slug: "single-2000-plus",
    min: 2001,
    max: undefined,
    title: "$2,001+ / month",
    subtitle:
      "High-end retirement with no lifestyle compromises anywhere in the world.",
  },
];

export const COUPLE_BUDGET_OPTIONS: BudgetOption[] = [
  {
    slug: "couple-1000-1400",
    min: 1000,
    max: 1400,
    title: "$1,000 – $1,400 / month",
    subtitle:
      "Sensible living for two in budget-friendly international communities.",
  },
  {
    slug: "couple-1400-2000",
    min: 1401,
    max: 2000,
    title: "$1,401 – $2,000 / month",
    subtitle:
      "Comfortable dual living in classic retirement spots across Europe and the Americas.",
  },
  {
    slug: "couple-2000-3000",
    min: 2001,
    max: 3000,
    title: "$2,001 – $3,000 / month",
    subtitle:
      "Spacious lifestyle in prime Mediterranean coastlines or European capitals.",
  },
  {
    slug: "couple-3000-plus",
    min: 3000,
    max: undefined,
    title: "$3,000+ / month",
    subtitle:
      "Luxury living in premier global destinations with complete peace of mind.",
  },
];

export function Budget({
  household,
  defaultSelected,
  handleBack,
  handleNext,
}: {
  household: "single" | "couple" | "family";
  defaultSelected?: string | undefined;
  handleBack: (value: string | undefined) => void;
  handleNext: (value: string) => void;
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
          const min = formatCurrency(item.min, currency, "Exact");
          const max =
            item.max === undefined
              ? undefined
              : formatCurrency(item.max, currency, "Exact");

          return (
            <OptionListItem
              key={item.slug}
              slug={item.slug}
              title={
                max === undefined
                  ? `${min} plus / month`
                  : `${min} - ${max}/ month`
              }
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
