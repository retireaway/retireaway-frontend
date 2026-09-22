import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

export function Household({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected: "single" | "couple" | "family" | undefined;
  handleBack: (value: "single" | "couple" | "family" | undefined) => void;
  handleNext: (value: "single" | "couple" | "family") => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>Who are you retiring with?</QuestionTitle>

      <div className="h-4" />

      <QuestionDescription>
        Residency visa criteria, statutory income requirements, and living costs
        depend on your household configuration.
      </QuestionDescription>

      <div className="h-6" />

      <OptionList>
        <OptionListItem
          slug="single"
          title="Just me"
          isSelected={selected === "single"}
          subtitle="Moving independently with complete personal flexibility and streamlined paperwork."
          handleClick={() => {
            setSelected((value) => {
              if (value === "single") {
                return undefined;
              }

              return "single";
            });
          }}
        />

        <OptionListItem
          slug="couple"
          isSelected={selected === "couple"}
          title="With a spouse or partner"
          subtitle="Relocating together; aligning combined finances, joint healthcare, and spousal residency."
          handleClick={() => {
            setSelected((value) => {
              if (value === "couple") {
                return undefined;
              }

              return "couple";
            });
          }}
        />

        <OptionListItem
          slug="family"
          isSelected={selected === "family"}
          title="With dependents or family"
          subtitle="Relocating with children, elderly parents, or dependent family members."
          handleClick={() => {
            setSelected((value) => {
              if (value === "family") {
                return undefined;
              }

              return "family";
            });
          }}
        />
      </OptionList>

      <div className="h-12 grow" />

      <div className="flex justify-between">
        <ButtonBack
          isDisabled={true}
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
