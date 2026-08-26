import { assert } from "chai";
import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { useMatchmaker } from "#/contexts/matchmaker";
import QUESTIONS from "#/data/questions.json" with { type: "json" };
import ANSWERS from "#/data/answers.json" with { type: "json" };
import { Page } from "#/components/page";
import { useSession } from "#/contexts/session";
import { saveMatchmakerResponses } from "#/lib/firebase";

export function Matchmaker() {
  const session = useSession();
  const [, setLocation] = Wouter.useLocation();
  const [currentStep, setCurrentStep] = React.useState(0);
  const { responses, toggleAnswer } = useMatchmaker();
  const [isSavingResponses, setIsSavingResponses] = React.useState(false);

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;
  const question = QUESTIONS[currentStep];
  assert.isDefined(question);

  const nextStep = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log(responses);

      switch (session.tag) {
        case "Loading": {
          return undefined;
        }

        case "NotAuthenticated": {
          setLocation("/results/v2");
          return undefined;
        }

        case "Authenticated": {
          setIsSavingResponses(true);

          saveMatchmakerResponses(session.uid, responses)
            .then(() => {
              setLocation("/results/v2");
            })
            .catch((error: unknown) => {
              throw error;
            })
            .finally(() => {
              setIsSavingResponses(false);
            });

          return undefined;
        }
      }
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      history.back();
    }
  };

  const currentSelection = responses[question.slug];
  const isAnswered = Array.isArray(currentSelection)
    ? currentSelection.length > 0
    : currentSelection !== undefined;

  return (
    <Page>
      <div className="flex grow flex-col bg-white text-neutral-900">
        {/* Questionnaire Content */}
        <main className="mx-auto flex w-full max-w-2xl flex-1 grow flex-col justify-start px-6 py-6">
          {/* Progress Bar */}
          <div className="mb-12 flex flex-col gap-2">
            <div className="mb-2 grid grid-cols-3 items-center text-sm font-semibold text-neutral-400">
              <button
                type="button"
                onClick={previousStep}
                className="flex items-center gap-1"
              >
                <Lucide.MoveLeft className="size-5" />
              </button>

              <Wouter.Link href="/">
                <div className="text-center text-lg leading-none font-bold tracking-tight text-neutral-900">
                  Match<span className="text-primary">maker</span>
                </div>
              </Wouter.Link>

              <span className="text-right tracking-wider">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Area */}
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-8">
              <h1 className="mb-4 text-2xl font-semibold tracking-tight text-neutral-900 md:text-2xl">
                {question.title}
              </h1>
              {question.isMultiselect && (
                <p className="text-sm font-medium text-neutral-400">
                  Select all that apply
                </p>
              )}
            </header>

            <div className="grid grid-cols-1 gap-2 lg:gap-2">
              {question.answers.map((answerSlug) => {
                const answer = ANSWERS.find((a) => a.slug === answerSlug);
                assert.isDefined(answer);

                const currentAnswers = responses[question.slug] ?? [];
                const isSelected = currentAnswers.includes(answerSlug);

                return (
                  <button
                    type="button"
                    key={answerSlug}
                    onClick={() => {
                      toggleAnswer(
                        question.slug,
                        answerSlug,
                        question.isMultiselect,
                      );
                    }}
                    className={`flex items-center justify-between rounded-s-full rounded-e-full border-2 py-4 pr-4 pl-6 text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-neutral-100 bg-white hover:border-neutral-200"
                    }`}
                  >
                    <span
                      className={`text-sm font-medium ${isSelected ? "font-bold text-primary" : "text-neutral-600"}`}
                    >
                      {answer.title}
                    </span>
                    {isSelected && (
                      <Lucide.Check className="size-5 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <div className="grow" />

          {/* Footer Actions */}
          <footer className="flex flex-col gap-2">
            <button
              type="button"
              onClick={nextStep}
              disabled={!isAnswered}
              className={`flex h-14 w-full items-center justify-center rounded-full px-8 font-bold transition-all ${
                isAnswered
                  ? "bg-neutral-900 text-white shadow-md hover:bg-neutral-800 active:scale-95"
                  : "pointer-events-none bg-neutral-50 text-neutral-300"
              }`}
            >
              {isSavingResponses
                ? "Loading..."
                : currentStep === QUESTIONS.length - 1
                  ? "Get Results"
                  : "Next"}
            </button>
          </footer>
        </main>
      </div>
    </Page>
  );
}
