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

const OPTIONS_BUDGET_RENT: BudgetOption[] = [
  {
    slug: "rent-budget-500-900",
    min: 500,
    max: 900,
    title: "$500 – $900 / month",
    subtitle:
      "Modest comfort in Southern Europe; expansive, serviced living in Southeast Asia & Latin America.",
  },
  {
    slug: "rent-budget-901-1500",
    min: 901,
    max: 1500,
    title: "$901 – $1,500 / month",
    subtitle:
      "The expat sweet spot: quality living across Southern Europe, and full luxury in emerging havens.",
  },
  {
    slug: "rent-budget-1500-2500",
    min: 1501,
    max: 2500,
    title: "$1,501 – $2,500 / month",
    subtitle:
      "Prime coastal living in Europe; elite luxury with private amenities in emerging markets.",
  },
  {
    slug: "rent-budget-2501-plus",
    min: 2501,
    max: undefined,
    title: "$2,501+ / month",
    subtitle:
      "Global access: premium residences in top world capitals and bespoke coastal retreats worldwide.",
  },
];

export function PropertyBudgetRent({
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
      <QuestionTitle>What is your target monthly rental budget?</QuestionTitle>

      <div className="h-2" />

      <QuestionDescription>
        Rent varies widely across international markets. Indicating your
        preferred monthly rent helps us match destinations offering the home
        standard, lifestyle, and purchasing power you desire.
      </QuestionDescription>

      <div className="h-4" />

      <OptionList>
        {OPTIONS_BUDGET_RENT.map((item) => {
          const min = formatCurrency(item.min, currency, "Exact");
          const max =
            item.max === undefined
              ? undefined
              : formatCurrency(item.min, currency, "Exact");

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
