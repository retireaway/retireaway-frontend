import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type ContinentsOptionSlug =
  "europe" | "americas" | "asia" | "oceania" | "africa-middle-east";

export type ContinentsOption = {
  readonly slug: ContinentsOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_CONTINENTS: ContinentsOption[] = [
  {
    slug: "europe",
    title: "Europe",
    subtitle:
      "Rich history, world-class healthcare, walkable cities, and diverse Mediterranean to Nordic lifestyles.",
  },
  {
    slug: "americas",
    title: "The Americas",
    subtitle:
      "Vibrant cultures, tropical coastlines, low living costs, and convenient proximity to North America.",
  },
  {
    slug: "asia",
    title: "Asia",
    subtitle:
      "Unmatched financial value, world-renowned hospitality, tropical islands, and rich ancient traditions.",
  },
  {
    slug: "oceania",
    title: "Oceania",
    subtitle:
      "Breathtaking natural beauty, English-speaking stability, pristine beaches, and relaxed outdoor living.",
  },
  {
    slug: "africa-middle-east",
    title: "Africa & Middle East",
    subtitle:
      "Historic Mediterranean coastlines, desert mountain landscapes, and dynamic modern hubs.",
  },
];

export function Continents({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: readonly ContinentsOptionSlug[];
  handleBack: (value: readonly ContinentsOptionSlug[]) => void;
  handleNext: (value: readonly ContinentsOptionSlug[]) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected ?? []);

  return (
    <>
      <QuestionTitle>
        Which continents are on your radar for retirement?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Whether you have specific regions in mind or are drawn to several parts
        of the world, choosing the continents that appeal to you narrows down
        your destination search.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_CONTINENTS.map((option) => (
          <OptionListItem
            key={option.slug}
            slug={option.slug}
            title={option.title}
            isSelected={selected.includes(option.slug)}
            isMultichoice={true}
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
        {selected.length === 0 ? (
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
