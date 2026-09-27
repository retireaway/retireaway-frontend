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

type BudgetOption = {
  readonly slug: string;
  readonly min: number;
  readonly max: number | undefined;
  readonly title: string;
  readonly subtitle: string;
};

const OPTIONS_BUDGET_PURCHASE: BudgetOption[] = [
  {
    slug: "purchase-budget-75000-150000",
    min: 75_000,
    max: 150_000,
    title: "$75,000 – $150,000",
    subtitle:
      "Outright ownership in emerging value havens; village homes or renovation properties in Southern Europe.",
  },
  {
    slug: "purchase-budget-150001-300000",
    min: 150_001,
    max: 300_000,
    title: "$150,001 – $300,000",
    subtitle:
      "Solid mid-market capital: detached homes in value hubs or quality coastal condos in Southern Europe.",
  },
  {
    slug: "purchase-budget-300001-500000",
    min: 300_001,
    max: 500_000,
    title: "$300,001 – $500,000",
    subtitle:
      "Substantial real estate capital: prime Mediterranean villas or luxury estates in emerging markets.",
  },
  {
    slug: "purchase-budget-500000-plus",
    min: 500_001,
    max: undefined,
    title: "$500,001+",
    subtitle:
      "Unrestricted global reach: prime luxury estates worldwide with effortless residency qualification.",
  },
];

export function PropertyBudgetPurchase({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: string | undefined;
  handleBack: (value: string | undefined) => void;
  handleNext: (value: string) => void;
}) {
  const [currency] = useCurrency();
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        What is your target property purchase budget?
      </QuestionTitle>

      <div className="h-2" />

      <QuestionDescription>
        Property purchasing power varies dramatically worldwide. Specifying your
        acquisition budget helps us match destinations where your capital
        delivers the property type, space, and legal protections you want.
      </QuestionDescription>

      <div className="h-4" />

      <OptionList>
        {OPTIONS_BUDGET_PURCHASE.map((item) => {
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

      <div className="grow" />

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
