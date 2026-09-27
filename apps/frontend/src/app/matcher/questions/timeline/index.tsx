import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type TimelineOptionSlug =
  | "year-1"
  | "year-1-3"
  | "year-3-5"
  | "undecided";

export type TimelineOption = {
  readonly slug: TimelineOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_TIMELINE: TimelineOption[] = [
  {
    slug: "year-1",
    title: "Within 12 months",
    subtitle:
      "Ready to relocate in the near future; focusing on immediate visa processing, active rentals, and logistics.",
  },
  {
    slug: "year-1-3",
    title: "1–3 years",
    subtitle:
      "Active mid-term planning; researching top destinations, planning scouting trips, and organizing finances.",
  },
  {
    slug: "year-3-5",
    title: "3–5 years",
    subtitle:
      "Strategic forward planning; building language skills, tracking long-term trends, and growing nest eggs.",
  },
  {
    slug: "undecided",
    title: "Just exploring",
    subtitle:
      "Gathering inspiration and discovering what’s possible without any fixed departure deadline.",
  },
];

export function Timeline({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: TimelineOptionSlug | undefined;
  handleBack: (value: TimelineOptionSlug | undefined) => void;
  handleNext: (value: TimelineOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        When are you planning to make your move?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Whether you are ready to relocate in the near future or forward
        planning for down the road, your timeframe helps us highlight
        destinations with matching visa processing speeds and readiness.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_TIMELINE.map((option) => (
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
