import * as React from "react";
import {
  ButtonBack,
  ButtonNext,
  OptionList,
  OptionListItem,
  QuestionDescription,
  QuestionTitle,
} from "#/components/matchmaker";

type Option = "rent" | "purchase";

export function Property({
  defaultSelected,
  handleBack,
  handleNext,
}: {
  defaultSelected: Option | undefined;
  handleBack: (value: Option | undefined) => void;
  handleNext: (value: Option) => void;
}) {
  const [selected, setSelected] = React.useState(defaultSelected);

  return (
    <>
      <QuestionTitle>
        Are you planning to rent long-term or purchase property?
      </QuestionTitle>

      <div className="h-4" />

      <QuestionDescription>
        Property ownership rules for foreign nationals vary widely worldwide,
        impacting both your residency visa pathway and upfront capital
        commitments.
      </QuestionDescription>

      <div className="h-6" />

      <OptionList>
        <OptionListItem
          slug="rent"
          title="Rent"
          isSelected={selected === "rent"}
          subtitle="Moving independently with complete personal flexibility and streamlined paperwork."
          handleClick={() => {
            setSelected((value) => {
              if (value === "rent") {
                return undefined;
              }

              return "rent";
            });
          }}
        />

        <OptionListItem
          slug="purchase"
          isSelected={selected === "purchase"}
          title="Purchase property"
          subtitle="Acquiring real estate to establish permanent roots, build equity, or access investor visa routes."
          handleClick={() => {
            setSelected((value) => {
              if (value === "purchase") {
                return undefined;
              }

              return "purchase";
            });
          }}
        />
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
