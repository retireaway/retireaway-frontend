import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type PriorityHighestOptionSlug =
  | "cost"
  | "healthcare"
  | "safety"
  | "residency"
  | "climate"
  | "tax"
  | "housing"
  | "lifestyle"
  | "english"
  | "connectivity";

export type PriorityHighestOption = {
  readonly slug: PriorityHighestOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_PRIORITY_HIGHEST: PriorityHighestOption[] = [
  {
    slug: "cost",
    title: "Affordable cost of living",
    subtitle:
      "Maximize your purchasing power so your retirement savings, pension, or passive income stretch further.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    subtitle:
      "World-class hospitals, accessible specialists, modern emergency care, and affordable health coverage.",
  },
  {
    slug: "safety",
    title: "Safety",
    subtitle:
      "A peaceful, low-crime environment where you can walk freely day or night without personal security worries.",
  },
  {
    slug: "residency",
    title: "Easy residency / visa",
    subtitle:
      "Straightforward visa requirements, low income thresholds, and clear pathways to long-term residency.",
  },
  {
    slug: "climate",
    title: "Climate",
    subtitle:
      "Pleasant year-round weather, abundant sunshine, and outdoor comfort tailored to your preferences.",
  },
  {
    slug: "tax",
    title: "Favourable taxes",
    subtitle:
      "Favorable tax treaties, low or zero tax on foreign pensions, and attractive expat tax regimes.",
  },
  {
    slug: "housing",
    title: "Housing",
    subtitle:
      "Accessible, high-standard rental housing or transparent foreign property ownership frameworks.",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle and location",
    subtitle:
      "Vibrant cultural scenes, scenic natural landscapes, rich culinary traditions, and active community life.",
  },
  {
    slug: "english",
    title: "Language",
    subtitle:
      "Widespread English proficiency or an easy language environment for effortless day-to-day living.",
  },
  {
    slug: "connectivity",
    title: "International connectivity",
    subtitle:
      "Major international airport hubs, direct flight routes back home, and reliable high-speed fiber internet.",
  },
];

export function PriorityHighest({
  priorities,
  defaultSelected,
  handleBack,
  handleNext,
}: {
  priorities: readonly PriorityHighestOptionSlug[] | undefined;
  defaultSelected?: PriorityHighestOptionSlug | undefined;
  handleBack: (value: PriorityHighestOptionSlug | undefined) => void;
  handleNext: (value: PriorityHighestOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        Out of your top 3 priorities, which is most important?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Every relocation involves trade-offs. Selecting your #1 priority tells
        our matching engine which of your 3 chosen pillars is most essential to
        your peace of mind.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {(priorities === undefined
          ? OPTIONS_PRIORITY_HIGHEST
          : OPTIONS_PRIORITY_HIGHEST.filter((_) => priorities.includes(_.slug))
        ).map((option) => (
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
