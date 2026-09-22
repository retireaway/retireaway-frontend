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
    slug: "rent-budget-tier-1",
    min: 500,
    max: 900,
    title: "$500 – $900 / month",
    subtitle:
      "Affordable 1-bedroom apartments or cozy studios in value-friendly destinations.",
  },
  {
    slug: "rent-budget-tier-2",
    min: 901,
    max: 1500,
    title: "$901 – $1,500 / month",
    subtitle:
      "Modern 1 to 2-bedroom apartments in popular retiree coastal hubs and regional cities.",
  },
  {
    slug: "rent-budget-tier-3",
    min: 1501,
    max: 2500,
    title: "$1,501 – $2,500 / month",
    subtitle:
      "Generous 2 to 3-bedroom residences, sea-view flats, or prime city-center apartments.",
  },
  {
    slug: "rent-budget-tier-4",
    min: 2501,
    max: undefined,
    title: "$2,501+ / month",
    subtitle:
      "Premier luxury villas, penthouses, and high-amenity residences worldwide.",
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
        Rent is typically the largest component of living expenses abroad.
        Indicating your preferred monthly rent helps us match destinations
        offering the home style, location, and amenities you desire.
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
