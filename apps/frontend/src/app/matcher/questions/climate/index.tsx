import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type ClimateOptionSlug =
  | "mediterranean"
  | "tropical"
  | "temperate"
  | "arid"
  | "subtropical"
  | "cold"
  | "mixed";

export type ClimateOption = {
  readonly slug: ClimateOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_CLIMATE: ClimateOption[] = [
  {
    slug: "mediterranean",
    title: "Mediterranean",
    subtitle:
      "Warm, dry summers and mild, wet winters with abundant year-round sunshine.",
  },
  {
    slug: "tropical",
    title: "Tropical",
    subtitle:
      "Warm and humid year-round with lush green landscapes and seasonal rainfall.",
  },
  {
    slug: "temperate",
    title: "Temperate",
    subtitle:
      "Moderate temperatures with four distinct, balanced seasons and comfortable summers.",
  },
  {
    slug: "arid",
    title: "Arid",
    subtitle:
      "Hot, dry, and sunny year-round with minimal rainfall and low humidity.",
  },
  {
    slug: "subtropical",
    title: "Subtropical",
    subtitle:
      "Warm, humid summers and mild, frost-free winters with lush year-round flora.",
  },
  {
    slug: "cold",
    title: "Cold",
    subtitle:
      "Low temperatures for much of the year; winters are long and snowy with crisp, mild summers.",
  },
  {
    slug: "mixed",
    title: "Mixed",
    subtitle:
      "Diverse regional climates within a single country, from highland spring weather to coastal heat.",
  },
];

export function Climate({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: ClimateOptionSlug | undefined;
  handleBack: (value: ClimateOptionSlug | undefined) => void;
  handleNext: (value: ClimateOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        What type of climate and temperature range do you prefer?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Weather shapes your daily energy, outdoor lifestyle, seasonal rhythm,
        and heating/cooling costs. Which of these climates best supports your
        retirement well-being.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_CLIMATE.map((option) => (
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
