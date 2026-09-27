import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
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
import { GlobalNavbar } from "#/components/global-navbar";
import { useSession } from "#/contexts/session";
import { saveMatchmakerResponses as saveMatchCriteria } from "#/lib/firebase";
import { useMatcher } from "#/contexts/matcher";
import type { MatchCriteria } from "#/types/match-criteria";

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
        setLocation("/matcher/rankings");
        return undefined;
      }

      case "Authenticated": {
        setIsSavingCriteria(true);
        setTimeout(() => {
          saveMatchCriteria(session.uid, final)
            .then(() => {
              setCriteria(final);
              setLocation("/matcher/rankings");
            })
            .catch((error: unknown) => {
              throw error;
            })
            .finally(() => {
              setIsSavingCriteria(false);
            });
        }, 0);
        return undefined;
      }
    }
  }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-brand-surface">
      <GlobalNavbar />
      <div className="mx-auto grid h-full w-full grow grid-cols-1 overflow-y-hidden px-0 lg:grid-cols-2">
        <Cover />

        {isSavingCriteria && (
          <Question>
            <div className="flex grow items-center justify-center">
              <Lucide.LoaderCircle className="animate-spin stroke-brand-text-light" />
            </div>
          </Question>
        )}

        {!isSavingCriteria && (
          <Question>
            {questionNumber === 0 && (
              <Household
                defaultSelected={criteria.household}
                handleBack={(household) => {
                  const next =
                    criteria.household === household
                      ? { ...criteria }
                      : { ...criteria, household, budget: undefined };

                  setCriteria(next);
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(household) => {
                  const next =
                    criteria.household === household
                      ? { ...criteria }
                      : { ...criteria, household, budget: undefined };

                  setCriteria(next);
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 1 && (
              <Age
                defaultSelected={criteria.age}
                handleBack={(age) => {
                  setCriteria({ ...criteria, age });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(age) => {
                  setCriteria({ ...criteria, age });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 2 && (
              <Timeline
                defaultSelected={criteria.timeline}
                handleBack={(timeline) => {
                  setCriteria({ ...criteria, timeline });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(timeline) => {
                  setCriteria({ ...criteria, timeline });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 3 && (
              <Continents
                defaultSelected={criteria.continents ?? []}
                handleBack={(continents) => {
                  setCriteria({ ...criteria, continents });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(continents) => {
                  setCriteria({ ...criteria, continents });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 4 && (
              <Climate
                defaultSelected={criteria.climate}
                handleBack={(climate) => {
                  setCriteria({ ...criteria, climate });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(climate) => {
                  setCriteria({ ...criteria, climate });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 5 && (
              <Setting
                defaultSelected={criteria.setting}
                handleBack={(setting) => {
                  setCriteria({ ...criteria, setting });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(setting) => {
                  setCriteria({ ...criteria, setting });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 6 && (
              <English
                defaultSelected={criteria.english}
                handleBack={(english) => {
                  setCriteria({ ...criteria, english });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(english) => {
                  setCriteria({ ...criteria, english });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 7 && (
              <Community
                defaultSelected={criteria.community}
                handleBack={(community) => {
                  setCriteria({ ...criteria, community });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(community) => {
                  setCriteria({ ...criteria, community });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 8 && criteria.household !== undefined && (
              <Budget
                household={criteria.household}
                defaultSelected={criteria.budget}
                handleBack={(budget) => {
                  setCriteria({ ...criteria, budget });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(budget) => {
                  setCriteria({ ...criteria, budget });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 9 && (
              <Property
                defaultSelected={criteria.property}
                handleBack={(property) => {
                  const next =
                    criteria.property === property
                      ? { ...criteria }
                      : {
                          ...criteria,
                          property,
                          rent: undefined,
                          purchase: undefined,
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(property) => {
                  const next =
                    criteria.property === property
                      ? { ...criteria }
                      : {
                          ...criteria,
                          property,
                          rent: undefined,
                          purchase: undefined,
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 10 && criteria.property === "rent" && (
              <PropertyBudgetRent
                defaultSelected={criteria.rent}
                handleBack={(rent) => {
                  setCriteria({ ...criteria, rent });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(rent) => {
                  setCriteria({ ...criteria, rent });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 10 && criteria.property === "purchase" && (
              <PropertyBudgetPurchase
                defaultSelected={criteria.purchase}
                handleBack={(purchase) => {
                  setCriteria({ ...criteria, purchase });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(purchase) => {
                  setCriteria({ ...criteria, purchase });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 11 && (
              <Visa
                defaultSelected={criteria.visa}
                handleBack={(visa) => {
                  setCriteria({ ...criteria, visa });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(visa) => {
                  setCriteria({ ...criteria, visa });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 12 && (
              <Tax
                defaultSelected={criteria.tax}
                handleBack={(tax) => {
                  setCriteria({ ...criteria, tax });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(tax) => {
                  setCriteria({ ...criteria, tax });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 13 && (
              <Priorities
                defaultSelected={criteria.priorities ?? []}
                handleBack={(priorities) => {
                  setCriteria({ ...criteria, priorities });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(priorities) => {
                  setCriteria({ ...criteria, priorities });
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 14 && (
              <PriorityHighest
                priorities={criteria?.priorities}
                defaultSelected={criteria.priorityHighest}
                handleBack={(priorityHighest) => {
                  const next =
                    criteria.priorityHighest === priorityHighest
                      ? { ...criteria }
                      : {
                          ...criteria,
                          priorityHighest,
                          priorityLowest: undefined,
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(priorityHighest) => {
                  const next =
                    criteria.priorityHighest === priorityHighest
                      ? { ...criteria }
                      : {
                          ...criteria,
                          priorityHighest,
                          priorityLowest: undefined,
                        };

                  setCriteria(next);
                  setQuestionNumber((value) => value + 1);
                }}
              />
            )}

            {questionNumber === 15 &&
              criteria.priorityHighest !== undefined && (
                <PriorityLowest
                  priorities={criteria?.priorities?.filter(
                    (item) => item !== criteria.priorityHighest,
                  )}
                  defaultSelected={criteria.priorityLowest}
                  handleBack={(priorityLowest) => {
                    setCriteria({ ...criteria, priorityLowest });
                    setQuestionNumber((value) => value - 1);
                  }}
                  handleNext={(priorityLowest) => {
                    setCriteria({ ...criteria, priorityLowest });
                    setQuestionNumber((value) => value + 1);
                  }}
                />
              )}

            {questionNumber === 16 && (
              <Disqualifiers
                defaultSelected={criteria.disqualifiers ?? []}
                handleBack={(disqualifiers) => {
                  setCriteria({ ...criteria, disqualifiers });
                  setQuestionNumber((value) => value - 1);
                }}
                handleNext={(disqualifiers) => {
                  const next = { ...criteria, disqualifiers };
                  setCriteria(next);
                  handleComplete(next);
                }}
              />
            )}
          </Question>
        )}
      </div>
    </div>
  );
}

function Cover() {
  return (
    <div className="hidden flex-col p-8 lg:flex">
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
    <div className="mx-auto flex h-full w-full max-w-2xl flex-col justify-start overflow-y-auto border-brand-base/20 px-4 py-8 sm:px-8 sm:py-12 lg:mr-24 lg:max-w-none lg:border-l lg:px-8 lg:py-16">
      {children}
    </div>
  );
}
