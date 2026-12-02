import * as Result from "effect/Result";
import * as Lucide from "lucide-react";
import * as React from "react";
import * as Wouter from "wouter";
import {
  QuizOptionItem,
  QuizOptionList,
  QuizStepNav,
} from "./quiz-option-list";
import { AppFrame, type FrameCrumb } from "#/components/layouts/app-frame";
import { Callout } from "#/components/ui/callout";
import { ProgressBar } from "#/components/ui/progress-bar";
import { Spinner } from "#/components/ui/spinner";
import { MutedText, PageTitle } from "#/components/ui/typography";
import { MATCHMAKER_QUESTION_COUNT } from "#/config/constants";
import { paths } from "#/config/paths";
import {
  type QuizStepDescriptor,
  resolveQuizStep,
  toggleQuizSlug,
} from "#/features/matchmaker/utils/quiz-steps";
import { updateMatchmakerEffect } from "#/lib/api/profile-service";
import { useCurrency } from "#/lib/contexts/currency-context";
import { useMatcher } from "#/lib/contexts/matcher-context";
import { useSession } from "#/lib/contexts/session-context";
import { runAppEffect } from "#/lib/runtime";
import type { MatchCriteria } from "#/types/match-criteria";

function QuizStepOptions({
  step,
  selectedSlugs,
  isCapReached,
  onSelect,
}: {
  readonly step: QuizStepDescriptor;
  readonly selectedSlugs: readonly string[];
  readonly isCapReached: boolean;
  readonly onSelect: (slug: string) => void;
}) {
  return (
    <QuizOptionList>
      {step.options.map((option) => {
        const isSelected = selectedSlugs.includes(option.slug);
        return (
          <QuizOptionItem
            key={option.slug}
            slug={option.slug}
            title={option.title}
            subtitle={option.subtitle}
            isSelected={isSelected}
            isMultichoice={step.isMultichoice}
            isDisabled={step.isMultichoice && isCapReached && !isSelected}
            onSelect={onSelect}
          />
        );
      })}
    </QuizOptionList>
  );
}

function QuizStepCard({
  step,
  isFirstStep,
  isLastStep,
  onBack,
  onNext,
}: {
  readonly step: QuizStepDescriptor;
  readonly isFirstStep: boolean;
  readonly isLastStep: boolean;
  readonly onBack: (selected: readonly string[]) => void;
  readonly onNext: (selected: readonly string[]) => void;
}) {
  const [selectedSlugs, setSelectedSlugs] = React.useState<readonly string[]>(
    step.initialSelected,
  );
  const isCapReached =
    step.maxSelections !== undefined &&
    selectedSlugs.length >= step.maxSelections;
  const isReadyToAdvance =
    selectedSlugs.length >= step.minSelections &&
    (step.maxSelections === undefined ||
      selectedSlugs.length <= step.maxSelections);

  return (
    <div className="flex flex-col">
      <header>
        <PageTitle>{step.title}</PageTitle>
        <MutedText className="mt-3 max-w-2xl">{step.description}</MutedText>
      </header>

      <div className="mt-6">
        <QuizStepOptions
          step={step}
          selectedSlugs={selectedSlugs}
          isCapReached={isCapReached}
          onSelect={(slug) => {
            setSelectedSlugs((previous) =>
              toggleQuizSlug(
                previous,
                slug,
                step.isMultichoice,
                step.maxSelections,
              ),
            );
          }}
        />
      </div>

      <QuizStepNav
        isBackDisabled={isFirstStep}
        isNextDisabled={!isReadyToAdvance}
        nextLabel={isLastStep ? "See Matches" : "Next"}
        onBack={() => {
          onBack(selectedSlugs);
        }}
        onNext={() => {
          onNext(selectedSlugs);
        }}
      />
    </div>
  );
}

function QuizProgressHeader({
  questionIndex,
  saveErrorMessage,
}: {
  readonly questionIndex: number;
  readonly saveErrorMessage: string | undefined;
}) {
  const progressPercent = Math.round(
    ((questionIndex + 1) / MATCHMAKER_QUESTION_COUNT) * 100,
  );

  return (
    <>
      <div className="mb-8 flex flex-col gap-2.5 border-b border-dashed border-brand-base/30 pb-5">
        <div className="flex items-center justify-between font-roboto-mono text-[11px] text-brand-text-muted">
          <span>
            Question {questionIndex + 1} of {MATCHMAKER_QUESTION_COUNT}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <ProgressBar percent={progressPercent} />
      </div>

      {saveErrorMessage !== undefined && (
        <Callout
          variant="error"
          title="Could not save matchmaker persona"
          icon={<Lucide.CircleAlert className="size-4" />}
          className="mb-6"
        >
          <p>{saveErrorMessage}</p>
        </Callout>
      )}
    </>
  );
}

function QuizSavingPlaceholder() {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-3 border border-dashed border-brand-base/30 bg-brand-surface/40 p-10">
      <Spinner className="size-5" />
      <p className="font-roboto-mono text-xs text-brand-text-muted">
        Saving your retirement persona...
      </p>
    </div>
  );
}

function persistQuizCriteria(
  uid: string,
  nextCriteria: MatchCriteria,
  handlers: {
    readonly setIsSaving: (isSaving: boolean) => void;
    readonly setError: (message: string) => void;
    readonly navigateToRankings: () => void;
  },
): void {
  handlers.setIsSaving(true);
  void runAppEffect(updateMatchmakerEffect(uid, nextCriteria)).then(
    (outcome) => {
      handlers.setIsSaving(false);
      Result.match(outcome, {
        onFailure(error) {
          handlers.setError(error.message);
        },
        onSuccess() {
          handlers.navigateToRankings();
        },
      });
    },
  );
}

function buildQuizCrumbs(
  setLocation: (href: string) => void,
): readonly FrameCrumb[] {
  return [
    {
      label: "Matchmaker",
      onClick() {
        setLocation(paths.matchmaker.rankings.getHref());
      },
    },
    { label: "Quiz" },
  ];
}

export function MatchmakerQuizView() {
  const session = useSession();
  const [currency] = useCurrency();
  const [criteria, setCriteria] = useMatcher();
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [isSavingCriteria, setIsSavingCriteria] = React.useState(false);
  const [saveErrorMessage, setSaveErrorMessage] = React.useState<
    string | undefined
  >();
  const [, setLocation] = Wouter.useLocation();

  const activeStep = resolveQuizStep(questionIndex, criteria, currency);

  function finishQuiz(nextCriteria: MatchCriteria): void {
    setSaveErrorMessage(undefined);
    setCriteria(nextCriteria);
    if (session.tag === "Loading") {
      return;
    }

    const rankingsHref = paths.matchmaker.rankings.getHref();
    if (session.tag === "NotAuthenticated" || session.profile === undefined) {
      setLocation(rankingsHref);
      return;
    }

    persistQuizCriteria(session.uid, nextCriteria, {
      setIsSaving: setIsSavingCriteria,
      setError: setSaveErrorMessage,
      navigateToRankings() {
        setLocation(rankingsHref);
      },
    });
  }

  return (
    <AppFrame activeSection="Matchmaker" crumbs={buildQuizCrumbs(setLocation)}>
      <div className="mx-auto flex w-full max-w-2xl flex-col">
        <QuizProgressHeader
          questionIndex={questionIndex}
          saveErrorMessage={saveErrorMessage}
        />

        {isSavingCriteria ? (
          <QuizSavingPlaceholder />
        ) : (
          <QuizStepCard
            key={`${String(questionIndex)}:${activeStep.id}`}
            step={activeStep}
            isFirstStep={questionIndex === 0}
            isLastStep={questionIndex === MATCHMAKER_QUESTION_COUNT - 1}
            onBack={(selected) => {
              setCriteria(activeStep.applySelection(criteria, selected));
              setQuestionIndex((previous) => Math.max(0, previous - 1));
            }}
            onNext={(selected) => {
              const updated = activeStep.applySelection(criteria, selected);
              if (questionIndex >= MATCHMAKER_QUESTION_COUNT - 1) {
                finishQuiz(updated);
                return;
              }

              setCriteria(updated);
              setQuestionIndex((previous) => previous + 1);
            }}
          />
        )}
      </div>
    </AppFrame>
  );
}
