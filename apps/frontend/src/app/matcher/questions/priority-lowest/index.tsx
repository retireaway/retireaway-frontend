import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type PriorityLowestOptionSlug =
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

export type PriorityLowestOption = {
  readonly slug: PriorityLowestOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_PRIORITY_LOWEST: PriorityLowestOption[] = [
  {
    slug: "cost",
    title: "Affordable cost of living",
    subtitle:
      "Financially flexible and comfortable with higher living expenses in exchange for world-class amenities or premier locations.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    subtitle:
      "In robust health and comfortable with reliable basic clinics, willing to travel for specialized medical care.",
  },
  {
    slug: "safety",
    title: "Safety",
    subtitle:
      "Comfortable with standard urban awareness; open to vibrant, energetic destinations that may have developing safety ratings.",
  },
  {
    slug: "residency",
    title: "Easy residency / visa",
    subtitle:
      "Willing to navigate complex paperwork, higher financial criteria, or hire immigration legal help to secure residency.",
  },
  {
    slug: "climate",
    title: "Climate",
    subtitle:
      "Adaptable to different seasonal weather patterns, whether hot summers, seasonal rain, or cold, snowy winters.",
  },
  {
    slug: "tax",
    title: "Favourable taxes",
    subtitle:
      "Comfortable paying standard local taxes on pensions or income in exchange for exceptional public services and societal stability.",
  },
  {
    slug: "housing",
    title: "Housing",
    subtitle:
      "Flexible about living space and real estate ownership rules, prioritizing lifestyle and location over spacious properties.",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle and location",
    subtitle:
      "Focused on tranquility, practicality, or financial freedom rather than buzzing cultural scenes, nightlife, or luxury dining.",
  },
  {
    slug: "english",
    title: "Language",
    subtitle:
      "Eager or willing to learn a foreign language and adapt to an authentic local linguistic environment.",
  },
  {
    slug: "connectivity",
    title: "International connectivity",
    subtitle:
      "Content with remote, peaceful living; comfortable with multi-leg travel days or connecting flights to visit home.",
  },
];

export function PriorityLowest({
  priorities,
  defaultSelected,
  handleBack,
  handleNext,
}: {
  priorities: readonly PriorityLowestOptionSlug[] | undefined;
  defaultSelected?: PriorityLowestOptionSlug | undefined;
  handleBack: (value: PriorityLowestOptionSlug | undefined) => void;
  handleNext: (value: PriorityLowestOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        Out of your remaining priorities, which is least critical?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Understanding where you are most flexible among your chosen priorities
        allows our matching engine to balance trade-offs and maximize matches for
        your #1 priority.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {(priorities === undefined
          ? OPTIONS_PRIORITY_LOWEST
          : OPTIONS_PRIORITY_LOWEST.filter((_) => priorities.includes(_.slug))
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
