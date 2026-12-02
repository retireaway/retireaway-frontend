import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { RequireProfile } from "#/components/layouts/require-profile";
import { WorkspaceView } from "#/features/workspace/components/workspace-view";

export function WorkspaceRoute() {
  return (
    <RequireProfile>
      {({ profile }) => (
        <SectionErrorBoundary sectionName="Workspace">
          <WorkspaceView profile={profile} />
        </SectionErrorBoundary>
      )}
    </RequireProfile>
  );
}
