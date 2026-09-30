import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type PrioritiesOptionSlug =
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

export type PrioritiesOption = {
  readonly slug: PrioritiesOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_PRIORITIES: PrioritiesOption[] = [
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

export function Priorities({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: readonly PrioritiesOptionSlug[];
  handleBack: (value: readonly PrioritiesOptionSlug[]) => void;
  handleNext: (value: readonly PrioritiesOptionSlug[]) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected ?? []);

  return (
    <>
      <QuestionTitle>
        What are your top 3 priorities for your relocation?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Select the 3 factors that matter most to you. Our matching engine will
        weight these pillars highest when ranking your ideal retirement
        destinations.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_PRIORITIES.map((option) => (
          <OptionListItem
            key={option.slug}
            slug={option.slug}
            title={option.title}
            isSelected={selected.includes(option.slug)}
            isMultichoice={true}
            isDisabled={
              selected.length === 3 && !selected.includes(option.slug)
            }
            subtitle={option.subtitle}
            handleClick={() => {
              setSelected((value) => {
                if (value.includes(option.slug)) {
                  return value.filter((item) => item !== option.slug);
                }

                return [...value, option.slug];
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
        {selected.length < 3 ? (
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
