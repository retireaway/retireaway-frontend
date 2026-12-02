import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { RequireProfile } from "#/components/layouts/require-profile";
import { PlansWorkspace } from "#/features/plans/components/plans-workspace";

export function PlansRoute() {
  return (
    <RequireProfile>
      {({ uid, profile }) => (
        <SectionErrorBoundary sectionName="Plans">
          <PlansWorkspace uid={uid} profile={profile} />
        </SectionErrorBoundary>
      )}
    </RequireProfile>
  );
}
