import * as React from "react";

type ContextT = {
  responses: Readonly<Record<string, readonly string[]>>;
  toggleAnswer: (
    question: string,
    answer: string,
    isMultiselect: boolean,
  ) => void;
  resetAnswers: () => void;
};

const Context = React.createContext<ContextT | undefined>(undefined);

export function MatchmakerContext({ children }: React.PropsWithChildren) {
  const [responses, setResponses] = React.useState<
    Record<string, readonly string[]>
  >({});

  // const setAnswer = React.useCallback(
  //   (question: string, answer: string | string[]) => {
  //     setSelectedAnswers((previous) => ({
  //       ...previous,
  //       [question]: answer,
  //     }));
  //   },
  //   [],
  // );

  const toggleAnswer = React.useCallback(
    (question: string, answer: string, isMultiselect: boolean) => {
      setResponses((previous) => {
        const currentAnswers = previous[question] ?? [];

        if (isMultiselect) {
          const updatedAnswers = currentAnswers.includes(answer)
            ? currentAnswers.filter((_) => _ !== answer)
            : [...currentAnswers, answer];

          return { ...previous, [question]: updatedAnswers };
        }

        return { ...previous, [question]: [answer] };
      });
    },
    [],
  );

  const resetAnswers = React.useCallback(() => {
    setResponses({});
  }, []);

  const value = React.useMemo(
    () => ({
      responses,
      toggleAnswer,
      resetAnswers,
    }),
    [responses, toggleAnswer, resetAnswers],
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
