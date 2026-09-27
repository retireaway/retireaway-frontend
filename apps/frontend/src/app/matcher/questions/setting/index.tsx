import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type SettingOptionSlug =
  | "city-large"
  | "city-small"
  | "town-small"
  | "coastal"
  | "countryside"
  | "island";

export type SettingOption = {
  readonly slug: SettingOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_SETTING: SettingOption[] = [
  {
    slug: "city-large",
    title: "Bustling metropolis or big city",
    subtitle:
      "Vibrant metropolitan living with world-class dining, top hospitals, direct transit, and rich arts & culture.",
  },
  {
    slug: "city-small",
    title: "Charming mid-sized city",
    subtitle:
      "A balanced urban feel with full amenities, vibrant culture, and manageable crowds without big-city frenzy.",
  },
  {
    slug: "town-small",
    title: "Picturesque town or historic village",
    subtitle:
      "Charming, tight-knit community living with a peaceful daily pace, historic character, and local markets.",
  },
  {
    slug: "coastal",
    title: "Seaside town or coastal beach haven",
    subtitle:
      "Relaxed seaside living with ocean breezes, beach promenades, fresh seafood, and al fresco dining.",
  },
  {
    slug: "countryside",
    title: "Tranquil countryside or nature retreat",
    subtitle:
      "Tranquil rural landscapes, expansive natural beauty, fresh air, and spacious living away from urban hustle.",
  },
  {
    slug: "island",
    title: "Idyllic island escape",
    subtitle:
      "Laid-back island pace surrounded by the sea, distinct maritime culture, and close-knit communities.",
  },
];

export function Setting({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: SettingOptionSlug | undefined;
  handleBack: (value: SettingOptionSlug | undefined) => void;
  handleNext: (value: SettingOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        What type of setting or surroundings do you picture living in?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Whether you thrive in the energy of a bustling metropolis, the relaxed
        rhythm of a coastal town, or the quiet beauty of the countryside, your
        surroundings define your daily retirement lifestyle.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_SETTING.map((option) => (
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
