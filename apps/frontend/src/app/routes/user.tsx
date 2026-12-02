import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { RequireProfile } from "#/components/layouts/require-profile";
import { UserProfileView } from "#/features/user/components/user-profile-view";

export function UserRoute() {
  return (
    <RequireProfile>
      {({ uid, email, profile }) => (
        <SectionErrorBoundary sectionName="Account profile">
          <UserProfileView uid={uid} email={email} profile={profile} />
        </SectionErrorBoundary>
      )}
    </RequireProfile>
  );
}
