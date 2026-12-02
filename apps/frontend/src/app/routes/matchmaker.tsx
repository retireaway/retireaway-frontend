import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { MatchmakerQuizView } from "#/features/matchmaker/components/quiz-view";
import { MatchmakerRankingsView } from "#/features/matchmaker/components/rankings-view";

export function MatchmakerRankingsRoute() {
  return (
    <SectionErrorBoundary sectionName="Matchmaker rankings">
      <MatchmakerRankingsView />
    </SectionErrorBoundary>
  );
}

export function MatchmakerQuizRoute() {
  return (
    <SectionErrorBoundary sectionName="Matchmaker quiz">
      <MatchmakerQuizView />
    </SectionErrorBoundary>
  );
}
