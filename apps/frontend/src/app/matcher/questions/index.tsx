import * as React from "react";
import { Household } from "./household";
import { Budget } from "./budget";
import { Property } from "./property";
import { PropertyBudgetRent } from "./property-budget-rent";
import { PropertyBudgetPurchase } from "./property-budget-purchase";
import { GlobalNavbar } from "#/components/global-navbar";

type MatchCriteria = {
  readonly household: undefined | "single" | "couple" | "family";
  readonly budget: undefined | string;
  readonly property: undefined | "purchase" | "rent";
  readonly rent: undefined | string;
  readonly purchase: undefined | string;
};

export function Questions() {
  const [criteria, setCriteria] = React.useState<MatchCriteria>({
    household: undefined,
    budget: undefined,
    property: undefined,
    rent: undefined,
    purchase: undefined,
  });
  const [questionNumber, setQuestionNumber] = React.useState(0);

  console.log(questionNumber, criteria);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-brand-surface">
      <GlobalNavbar />
      <div className="mx-auto grid w-full grow grid-cols-[1fr_1fr] px-0">
        <Cover />
        <Question>
          {questionNumber === 0 && (
            <Household
              defaultSelected={criteria.household}
              handleBack={(household) => {
                setCriteria((value) => {
                  if (value.household === household) {
                    return { ...value };
                  }

                  return { ...value, household, budget: undefined };
                });
                setQuestionNumber((value) => value - 1);
              }}
              handleNext={(household) => {
                setCriteria((value) => {
                  if (value.household === household) {
                    return { ...value };
                  }

                  return { ...value, household, budget: undefined };
                });
                setQuestionNumber((value) => value + 1);
              }}
            />
          )}

          {questionNumber === 1 && criteria.household !== undefined && (
            <Budget
              household={criteria.household}
              defaultSelected={criteria.budget}
              handleBack={(budget) => {
                setCriteria((value) => ({ ...value, budget }));
                setQuestionNumber((value) => value - 1);
              }}
              handleNext={(budget) => {
                setCriteria((value) => ({ ...value, budget }));
                setQuestionNumber((value) => value + 1);
              }}
            />
          )}

          {questionNumber === 2 && (
            <Property
              defaultSelected={criteria.property}
              handleBack={(property) => {
                setCriteria((value) => ({ ...value, property }));
                setQuestionNumber((value) => value - 1);
              }}
              handleNext={(property) => {
                setCriteria((value) => ({ ...value, property }));
                setQuestionNumber((value) => value + 1);
              }}
            />
          )}

          {questionNumber === 3 && criteria.property === "rent" && (
            <PropertyBudgetRent
              defaultSelected={criteria.rent}
              handleBack={(rent) => {
                setCriteria((value) => ({ ...value, rent }));
                setQuestionNumber((value) => value - 1);
              }}
              handleNext={(rent) => {
                setCriteria((value) => ({ ...value, rent }));
                setQuestionNumber((value) => value + 1);
              }}
            />
          )}

          {questionNumber === 3 && criteria.property === "purchase" && (
            <PropertyBudgetPurchase
              defaultSelected={criteria.purchase}
              handleBack={(purchase) => {
                setCriteria((value) => ({ ...value, purchase }));
                setQuestionNumber((value) => value - 1);
              }}
              handleNext={(purchase) => {
                setCriteria((value) => ({ ...value, purchase }));
                setQuestionNumber((value) => value + 1);
              }}
            />
          )}
        </Question>
      </div>
    </div>
  );
}

function Cover() {
  return (
    <div className="flex flex-col p-8">
      <div className="relative grow overflow-hidden rounded-none border-0 border-brand-base/30 shadow-lg">
        <img
          className="absolute top-0 left-0 size-full object-cover object-center"
          src="/images/matcher/household/question_hero_banner.jpg"
        />
      </div>
    </div>
  );
}

function Question({ children }: React.PropsWithChildren) {
  return (
    <div className="mr-24 flex flex-col justify-start border-l border-brand-base/20 px-8 py-16">
      {children}
    </div>
  );
}
