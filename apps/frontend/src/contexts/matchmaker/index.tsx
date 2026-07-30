import * as React from "react";

type ContextT = {
  selectedAnswers: Record<string, string | string[]>;
  setAnswer: (question: string, answer: string | string[]) => void;
  toggleAnswer: (question: string, answer: string) => void;
  resetAnswers: () => void;
};

const Context = React.createContext<ContextT | undefined>(undefined);

export function MatchmakerContext({ children }: React.PropsWithChildren) {
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, string | string[]>
  >({});

  const setAnswer = React.useCallback(
    (question: string, answer: string | string[]) => {
      setSelectedAnswers((previous) => ({
        ...previous,
        [question]: answer,
      }));
    },
    [],
  );

  const toggleAnswer = React.useCallback((question: string, answer: string) => {
    setSelectedAnswers((previous) => {
      const current = previous[question];
      const currentArray = Array.isArray(current) ? current : [];

      if (currentArray.includes(answer)) {
        return {
          ...previous,
          [question]: currentArray.filter((id) => id !== answer),
        };
      }

      return {
        ...previous,
        [question]: [...currentArray, answer],
      };
    });
  }, []);

  const resetAnswers = React.useCallback(() => {
    setSelectedAnswers({});
  }, []);

  const value = React.useMemo(
    () => ({
      selectedAnswers,
      setAnswer,
      toggleAnswer,
      resetAnswers,
    }),
    [selectedAnswers, setAnswer, toggleAnswer, resetAnswers],
  );

  return <Context value={value}>{children}</Context>;
}

export function useMatchmaker() {
  const context = React.use(Context);

  if (context === undefined) {
    throw new Error("useMatchmaker must be used within a MatchmakerProvider");
  }

  return context;
}
