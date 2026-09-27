import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type AgeOptionSlug =
  "under_50" | "50_54" | "55_59" | "60_64" | "65_69" | "70_plus";

export type AgeOption = {
  readonly slug: AgeOptionSlug;
  readonly title: string;
  readonly subtitle: string;
  readonly min: number;
  readonly max: number;
};

export const OPTIONS_AGE: AgeOption[] = [
  {
    slug: "under_50",
    title: "Under 50",
    subtitle:
      "Focuses on passive income visas, digital nomad permits, and investment residency pathways.",
    min: 18,
    max: 49,
  },
  {
    slug: "50_54",
    title: "50–54",
    subtitle:
      "Unlocks entry-level retirement and pensionado visa tracks across popular destinations.",
    min: 50,
    max: 54,
  },
  {
    slug: "55_59",
    title: "55–59",
    subtitle:
      "Expands qualification to additional senior retirement and long-term residency programs.",
    min: 55,
    max: 59,
  },
  {
    slug: "60_64",
    title: "60–64",
    subtitle:
      "Broad eligibility across traditional statutory retirement and senior visa frameworks.",
    min: 60,
    max: 64,
  },
  {
    slug: "65_69",
    title: "65–69",
    subtitle:
      "Universal qualification for pension-based visas, social treaties, and senior discounts.",
    min: 65,
    max: 69,
  },
  {
    slug: "70_plus",
    title: "70+",
    subtitle:
      "Universal eligibility with a focus on healthcare accessibility and seamless renewals.",
    min: 70,
    max: 120,
  },
];

export function Age({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: AgeOptionSlug | undefined;
  handleBack: (value: AgeOptionSlug | undefined) => void;
  handleNext: (value: AgeOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>What age group are you in?</QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Retirement visas, senior discounts, and residency tracks often open up
        at specific age milestones . We'll use your age group to find the
        destinations and pathways that fit you best.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_AGE.map((item) => (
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
