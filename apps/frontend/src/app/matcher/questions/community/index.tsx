import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type CommunityOptionSlug = "high" | "moderate" | "low";

export type CommunityOption = {
  readonly slug: CommunityOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_COMMUNITY: CommunityOption[] = [
  {
    slug: "high",
    title: "High — Prefer established expat community",
    subtitle:
      "A vibrant, active international community with instant social connections and English-speaking services.",
  },
  {
    slug: "moderate",
    title: "Moderate — Balanced local and expat mix",
    subtitle:
      "Authentic local neighborhoods with an accessible foreign expat network nearby when needed.",
  },
  {
    slug: "low",
    title: "Low — Prefer full local immersion",
    subtitle:
      "True cultural immersion living primarily among locals away from foreign retiree enclaves.",
  },
];

export function Community({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: CommunityOptionSlug | undefined;
  handleBack: (value: CommunityOptionSlug | undefined) => void;
  handleNext: (value: CommunityOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        How important is living near an active foreign expat community?
      </QuestionTitle>

      <div className="h-4" />

      <QuestionDescription>
        The presence of fellow international retirees affects how quickly you
        build a social circle, the availability of English-speaking services,
        and your day-to-day cultural immersion.
      </QuestionDescription>

      <div className="h-6" />

      <OptionList>
        {OPTIONS_COMMUNITY.map((item) => (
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
