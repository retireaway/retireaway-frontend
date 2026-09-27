import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type EnglishOptionSlug = "essential" | "moderate" | "flexible";

export type EnglishOption = {
  readonly slug: EnglishOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_ENGLISH: EnglishOption[] = [
  {
    slug: "essential",
    title: "English is essential",
    subtitle:
      "I need English widely spoken for healthcare, official bureaucracy, and day-to-day interactions.",
  },
  {
    slug: "moderate",
    title: "Comfortable with basics & learning",
    subtitle:
      "I'm happy to learn conversational local phrases, as long as English is available for healthcare and emergencies.",
  },
  {
    slug: "flexible",
    title: "Open to full local immersion",
    subtitle:
      "I'm eager to learn a new language and embrace living like a local in authentic communities.",
  },
];

export function English({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: EnglishOptionSlug | undefined;
  handleBack: (value: EnglishOptionSlug | undefined) => void;
  handleNext: (value: EnglishOptionSlug) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        How comfortable are you navigating daily life in a language other than
        English?
      </QuestionTitle>

      <div className="h-4" />

      <QuestionDescription>
        Communication is fundamental to feeling independent and secure abroad.
        Tell us your linguistic comfort zone so we can match you with
        destinations where healthcare, daily shopping, and bureaucracy feel
        manageable.
      </QuestionDescription>

      <div className="h-6" />

      <OptionList>
        {OPTIONS_ENGLISH.map((item) => (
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
