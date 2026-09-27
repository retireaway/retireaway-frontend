import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type VisasOptionSlug =
  "retirement" | "passive-income" | "savings" | "investment";

export type VisasOption = {
  readonly slug: VisasOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_VISAS: VisasOption[] = [
  {
    slug: "retirement",
    title: "Pension or statutory retirement visa",
    subtitle:
      "Qualifying through a government or private pension, social security, or reaching a country's official retirement age.",
  },
  {
    slug: "passive-income",
    title: "Passive income or independent means",
    subtitle:
      "Proving steady monthly income from investments, dividends, rental properties, royalties, or annuities.",
  },
  {
    slug: "savings",
    title: "Liquid savings or bank deposit",
    subtitle:
      "Depositing a lump sum in a local bank account or government-approved bond to secure residency.",
  },
  {
    slug: "investment",
    title: "Real estate or capital investment",
    subtitle:
      "Purchasing qualifying residential property or making a qualifying capital investment to gain residency.",
  },
];

export function Visa({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: VisasOptionSlug | undefined;
  handleBack: (value: VisasOptionSlug | undefined) => void;
  handleNext: (value: VisasOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        Which visa or residency pathway best fits your plans?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Countries offer different legal routes for long-term relocation. Choose
        the single primary pathway that best matches your financial situation
        and retirement profile.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_VISAS.map((option) => (
          <OptionListItem
            key={option.slug}
            slug={option.slug}
            title={option.title}
            isSelected={selected === option.slug}
            subtitle={option.subtitle}
            handleClick={() => {
              setSelected((value) => {
                if (value === option.slug) {
                  return undefined;
                }

                return option.slug;
              });
            }}
          />
        ))}
      </OptionList>

      <div className="h-12 shrink-0 grow" />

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
