import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { RequireProfile } from "#/components/layouts/require-profile";
import { SavedView } from "#/features/saved/components/saved-view";

export function SavedRoute() {
  return (
    <RequireProfile>
      {({ uid, profile }) => (
        <SectionErrorBoundary sectionName="Saved shortlist">
          <SavedView uid={uid} profile={profile} />
        </SectionErrorBoundary>
      )}
    </RequireProfile>
  );
}
