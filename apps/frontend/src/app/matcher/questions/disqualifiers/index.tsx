import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export type DisqualifiersOptionSlug =
  | "healthcare-bad"
  | "crime-high"
  | "visa-hard"
  | "cost-high"
  | "tax-high"
  | "climate-hot"
  | "climate-cold"
  | "english-low"
  | "poor-flights"
  | "infrastructure-bad";

export type DisqualifiersOption = {
  readonly slug: DisqualifiersOptionSlug;
  readonly title: string;
  readonly subtitle: string;
};

export const OPTIONS_DISQUALIFIERS: DisqualifiersOption[] = [
  {
    slug: "healthcare-bad",
    title: "Substandard or inaccessible healthcare",
    subtitle:
      "Rule out countries with inadequate hospital facilities, long specialist wait times, or unreliable emergency services.",
  },
  {
    slug: "crime-high",
    title: "High crime or personal safety concerns",
    subtitle:
      "Rule out destinations with elevated violent crime, safety concerns, or neighborhood instability.",
  },
  {
    slug: "visa-hard",
    title: "Complex or restrictive visa hurdles",
    subtitle:
      "Rule out places with prohibitive income barriers, heavy bureaucracy, or uncertain renewal rules.",
  },
  {
    slug: "cost-high",
    title: "High or inflated cost of living",
    subtitle:
      "Rule out expensive destinations where rent, dining, utilities, and daily essentials stretch budgets thin.",
  },
  {
    slug: "tax-high",
    title: "Heavy tax burdens on foreign income",
    subtitle:
      "Rule out jurisdictions with aggressive worldwide taxation, high capital gains, or heavy pension taxes.",
  },
  {
    slug: "climate-hot",
    title: "Extreme heat and humidity",
    subtitle:
      "Rule out places with oppressive summer heat, stifling humidity, or year-round tropical swelter.",
  },
  {
    slug: "climate-cold",
    title: "Harsh, freezing winters",
    subtitle:
      "Rule out destinations with prolonged freezing temperatures, heavy snowfall, or short, dark winter days.",
  },
  {
    slug: "english-low",
    title: "Steep language barrier (little English)",
    subtitle:
      "Rule out locations where navigating healthcare, daily commerce, and bureaucracy in English is difficult.",
  },
  {
    slug: "poor-flights",
    title: "Difficult or remote flight connections",
    subtitle:
      "Rule out isolated regions or destinations lacking convenient, direct flight routes back home.",
  },
  {
    slug: "infrastructure-bad",
    title: "Unreliable infrastructure & transport",
    subtitle:
      "Rule out countries with frequent utility outages, poor road quality, or inadequate public transportation.",
  },
];

export function Disqualifiers({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected?: readonly DisqualifiersOptionSlug[];
  handleBack: (value: readonly DisqualifiersOptionSlug[]) => void;
  handleNext: (value: readonly DisqualifiersOptionSlug[]) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected ?? []);

  return (
    <>
      <QuestionTitle>
        Are there any absolute deal-breakers for you?
      </QuestionTitle>

      <div className="h-4 shrink-0" />

      <QuestionDescription>
        Knowing what you want to avoid is just as crucial as knowing what you
        love. Select any conditions that completely rule a country out for you,
        even if it scores well on every other front.
      </QuestionDescription>

      <div className="h-6 shrink-0" />

      <OptionList>
        {OPTIONS_DISQUALIFIERS.map((option) => (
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
        <ButtonNext
          handleClick={() => {
            handleNext(selected);
          }}
        />
      </div>
    </>
  );
}
