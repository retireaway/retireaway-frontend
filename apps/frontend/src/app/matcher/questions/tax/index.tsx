import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type TaxOptionSlug = "low" | "moderate" | "flexible";

export type TaxOption = {
  readonly slug: TaxOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_TAX: TaxOption[] = [
  {
    slug: "low",
    title: "Very important — I strongly prefer low tax",
    subtitle:
      "Prioritize zero-tax countries, territorial tax systems, or destinations with flat expat pensioner tax programs.",
  },
  {
    slug: "moderate",
    title: "Important — Tax should be reasonably favourable",
    subtitle:
      "Comfortable with reasonable taxation, provided there are clear double-tax treaties and sensible rates.",
  },
  {
    slug: "flexible",
    title: "Somewhat important — I’ll balance tax against lifestyle",
    subtitle:
      "Open to standard local taxes in exchange for world-class public healthcare, infrastructure, and culture.",
  },
];

export function Tax({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: TaxOptionSlug | undefined;
  handleBack: (value: TaxOptionSlug | undefined) => void;
  handleNext: (value: TaxOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        How important are low taxes to your relocation decision?
      </QuestionTitle>

      <div className="h-4" />

      <QuestionDescription>
        Tax systems vary dramatically across destinations—from zero-tax havens
        and territorial systems to standard progressive regimes. Tell us how
        heavily tax considerations should guide your destination matches.
      </QuestionDescription>

      <div className="h-6" />

      <OptionList>
        {OPTIONS_TAX.map((item) => (
          <OptionListItem
            key={item.slug}
            slug={item.slug}
            title={item.title}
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
        ))}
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
