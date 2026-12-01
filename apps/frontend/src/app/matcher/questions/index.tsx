import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import * as Option from "effect/Option";
import {
  isReadonlyArrayNonEmpty,
  type NonEmptyReadonlyArray,
} from "effect/Array";
import { Household } from "./household";
import { Age } from "./age";
import { Timeline } from "./timeline";
import { Continents } from "./continents";
import { Climate } from "./climate";
import { Setting } from "./setting";
import { English } from "./english";
import { Community } from "./community";
import { Budget } from "./budget";
import { Property } from "./property";
import { PropertyBudgetRent } from "./property-budget-rent";
import { PropertyBudgetPurchase } from "./property-budget-purchase";
import { Visa } from "./visa";
import { Tax } from "./tax";
import { Priorities } from "./priorities";
import { PriorityHighest } from "./priority-highest";
import { PriorityLowest } from "./priority-lowest";
import { Disqualifiers } from "./disqualifiers";
import { AppFrame, type FrameCrumb } from "#/components/app-frame";
import { useSession } from "#/contexts/session";
import { update as matchmakerUpdate } from "#/lib/api/profile/matchmaker";
import { useMatcher } from "#/contexts/matcher";
import type { MatchCriteria } from "#/types/match-criteria";

const TOTAL_QUESTIONS = 17;

function toNonEmptyOption<T>(
  values: readonly T[],
): Option.Option<NonEmptyReadonlyArray<T>> {
  return Option.filter(Option.some(values), isReadonlyArrayNonEmpty);
}

// eslint-disable-next-line complexity
export function Questions() {
  const session = useSession();
  const [criteria, setCriteria] = useMatcher();
  const [questionNumber, setQuestionNumber] = React.useState(0);
  const [isSavingCriteria, setIsSavingCriteria] = React.useState(false);
  const [, setLocation] = Wouter.useLocation();

  function handleComplete(final: MatchCriteria): void {
    switch (session.tag) {
      case "Loading": {
        return undefined;
      }

      case "NotAuthenticated": {
        setCriteria(final);
        setLocation("/matchmaker");
        return undefined;
      }

      case "Authenticated": {
        if (session.profile === undefined) {
          setCriteria(final);
          setLocation("/matchmaker");
          return undefined;
        }

        setIsSavingCriteria(true);
        matchmakerUpdate(session.uid, final)
          .then(() => {
            setCriteria(final);
            setLocation("/matchmaker");
          })
          .catch((error: unknown) => {
            console.error("failed to save match criteria", error);
          })
          .finally(() => {
            setIsSavingCriteria(false);
          });
        return undefined;
      }
    }
  }

  const currentHousehold = Option.getOrUndefined(criteria.household);
  const currentProperty = Option.getOrUndefined(criteria.property);
  const currentPriorityHighest = Option.getOrUndefined(
    criteria.priorityHighest,
  );

  const progressPercent = Math.round(
    ((questionNumber + 1) / TOTAL_QUESTIONS) * 100,
  );

  const crumbs: readonly FrameCrumb[] = [
    {
      label: "Matchmaker",
      onClick() {
        setLocation("/matchmaker");
      },
    },
    { label: "Quiz" },
  ];

  return (
    <AppFrame activeSection="Matchmaker" crumbs={crumbs}>
      <div className="mx-auto flex w-full max-w-2xl flex-col">
        {/* Step progress bar */}
        <div className="mb-8 flex flex-col gap-2.5 border-b border-dashed border-brand-base/30 pb-5">
          <div className="flex items-center justify-between font-roboto-mono text-[11px] text-brand-text-muted">
            <span>
              Question {questionNumber + 1} of {TOTAL_QUESTIONS}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-1 w-full bg-brand-base/10">
            <div
              className="h-1 bg-brand-primary transition-[width] duration-200"
              style={{ width: `${String(progressPercent)}%` }}
            />
          </div>
        </div>

        {isSavingCriteria && (
          <div className="flex min-h-72 flex-col items-center justify-center gap-3 border border-dashed border-brand-base/30 bg-brand-surface/40 p-10">
            <Lucide.LoaderCircle className="size-5 animate-spin stroke-brand-primary" />
            <p className="font-roboto-mono text-xs text-brand-text-muted">
              Saving your retirement persona...
            </p>
          </div>
        )}

        {!isSavingCriteria && (
          <div className="flex flex-col">
            {questionNumber === 0 && (
              <Household
                defaultSelected={currentHousehold}
                handleBack={(household) => {
                  const next =
                    currentHousehold === household
                      ? { ...criteria }
                      : {
                          ...criteria,
                          household: Option.fromNullishOr(household),
                          budget: Option.none(),
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(household) => {
                  const next =
                    currentHousehold === household
                      ? { ...criteria }
                      : {
                          ...criteria,
                          household: Option.fromNullishOr(household),
                          budget: Option.none(),
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 1 && (
              <Age
                defaultSelected={Option.getOrUndefined(criteria.age)}
                handleBack={(age) => {
                  setCriteria({ ...criteria, age: Option.fromNullishOr(age) });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(age) => {
                  setCriteria({ ...criteria, age: Option.fromNullishOr(age) });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 2 && (
              <Timeline
                defaultSelected={Option.getOrUndefined(criteria.timeline)}
                handleBack={(timeline) => {
                  setCriteria({
                    ...criteria,
                    timeline: Option.fromNullishOr(timeline),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(timeline) => {
                  setCriteria({
                    ...criteria,
                    timeline: Option.fromNullishOr(timeline),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 3 && (
              <Continents
                defaultSelected={Option.getOrElse(
                  criteria.continents,
                  () => [],
                )}
                handleBack={(continents) => {
                  setCriteria({
                    ...criteria,
                    continents: toNonEmptyOption(continents),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(continents) => {
                  setCriteria({
                    ...criteria,
                    continents: toNonEmptyOption(continents),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 4 && (
              <Climate
                defaultSelected={Option.getOrUndefined(criteria.climate)}
                handleBack={(climate) => {
                  setCriteria({
                    ...criteria,
                    climate: Option.fromNullishOr(climate),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(climate) => {
                  setCriteria({
                    ...criteria,
                    climate: Option.fromNullishOr(climate),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 5 && (
              <Setting
                defaultSelected={Option.getOrUndefined(criteria.setting)}
                handleBack={(setting) => {
                  setCriteria({
                    ...criteria,
                    setting: Option.fromNullishOr(setting),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(setting) => {
                  setCriteria({
                    ...criteria,
                    setting: Option.fromNullishOr(setting),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 6 && (
              <English
                defaultSelected={Option.getOrUndefined(criteria.english)}
                handleBack={(english) => {
                  setCriteria({
                    ...criteria,
                    english: Option.fromNullishOr(english),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(english) => {
                  setCriteria({
                    ...criteria,
                    english: Option.fromNullishOr(english),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 7 && (
              <Community
                defaultSelected={Option.getOrUndefined(criteria.community)}
                handleBack={(community) => {
                  setCriteria({
                    ...criteria,
                    community: Option.fromNullishOr(community),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(community) => {
                  setCriteria({
                    ...criteria,
                    community: Option.fromNullishOr(community),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 8 && currentHousehold !== undefined && (
              <Budget
                household={currentHousehold}
                defaultSelected={Option.getOrUndefined(criteria.budget)}
                handleBack={(budget) => {
                  setCriteria({
                    ...criteria,
                    budget: Option.fromNullishOr(budget),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(budget) => {
                  setCriteria({
                    ...criteria,
                    budget: Option.fromNullishOr(budget),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 9 && (
              <Property
                defaultSelected={currentProperty}
                handleBack={(property) => {
                  const next =
                    currentProperty === property
                      ? { ...criteria }
                      : {
                          ...criteria,
                          property: Option.fromNullishOr(property),
                          rent: Option.none(),
                          purchase: Option.none(),
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(property) => {
                  const next =
                    currentProperty === property
                      ? { ...criteria }
                      : {
                          ...criteria,
                          property: Option.fromNullishOr(property),
                          rent: Option.none(),
                          purchase: Option.none(),
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 10 && currentProperty === "rent" && (
              <PropertyBudgetRent
                defaultSelected={Option.getOrUndefined(criteria.rent)}
                handleBack={(rent) => {
                  setCriteria({
                    ...criteria,
                    rent: Option.fromNullishOr(rent),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(rent) => {
                  setCriteria({
                    ...criteria,
                    rent: Option.fromNullishOr(rent),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 10 && currentProperty === "purchase" && (
              <PropertyBudgetPurchase
                defaultSelected={Option.getOrUndefined(criteria.purchase)}
                handleBack={(purchase) => {
                  setCriteria({
                    ...criteria,
                    purchase: Option.fromNullishOr(purchase),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(purchase) => {
                  setCriteria({
                    ...criteria,
                    purchase: Option.fromNullishOr(purchase),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 11 && (
              <Visa
                defaultSelected={Option.getOrUndefined(criteria.visa)}
                handleBack={(visa) => {
                  setCriteria({
                    ...criteria,
                    visa: Option.fromNullishOr(visa),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(visa) => {
                  setCriteria({
                    ...criteria,
                    visa: Option.fromNullishOr(visa),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 12 && (
              <Tax
                defaultSelected={Option.getOrUndefined(criteria.tax)}
                handleBack={(tax) => {
                  setCriteria({ ...criteria, tax: Option.fromNullishOr(tax) });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(tax) => {
                  setCriteria({ ...criteria, tax: Option.fromNullishOr(tax) });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 13 && (
              <Priorities
                defaultSelected={Option.getOrElse(
                  criteria.priorities,
                  () => [],
                )}
                handleBack={(priorities) => {
                  setCriteria({
                    ...criteria,
                    priorities: toNonEmptyOption(priorities),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(priorities) => {
                  setCriteria({
                    ...criteria,
                    priorities: toNonEmptyOption(priorities),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 14 && (
              <PriorityHighest
                priorities={Option.getOrUndefined(criteria.priorities)}
                defaultSelected={currentPriorityHighest}
                handleBack={(priorityHighest) => {
                  const next =
                    currentPriorityHighest === priorityHighest
                      ? { ...criteria }
                      : {
                          ...criteria,
                          priorityHighest:
                            Option.fromNullishOr(priorityHighest),
                          priorityLowest: Option.none(),
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(priorityHighest) => {
                  const next =
                    currentPriorityHighest === priorityHighest
                      ? { ...criteria }
                      : {
                          ...criteria,
                          priorityHighest:
                            Option.fromNullishOr(priorityHighest),
                          priorityLowest: Option.none(),
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 15 && currentPriorityHighest !== undefined && (
              <PriorityLowest
                priorities={Option.getOrElse(
                  criteria.priorities,
                  () => [],
                ).filter((item) => item !== currentPriorityHighest)}
                defaultSelected={Option.getOrUndefined(criteria.priorityLowest)}
                handleBack={(priorityLowest) => {
                  setCriteria({
                    ...criteria,
                    priorityLowest: Option.fromNullishOr(priorityLowest),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(priorityLowest) => {
                  setCriteria({
                    ...criteria,
                    priorityLowest: Option.fromNullishOr(priorityLowest),
                  });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 16 && (
              <Disqualifiers
                defaultSelected={Option.getOrElse(
                  criteria.disqualifiers,
                  () => [],
                )}
                handleBack={(disqualifiers) => {
                  setCriteria({
                    ...criteria,
                    disqualifiers: toNonEmptyOption(disqualifiers),
                  });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(disqualifiers) => {
                  const next = {
                    ...criteria,
                    disqualifiers: toNonEmptyOption(disqualifiers),
                  };
                  setCriteria(next);
                  handleComplete(next);
                }}
              />
            )}
          </div>
        )}
      </div>
    </AppFrame>
  );
}
