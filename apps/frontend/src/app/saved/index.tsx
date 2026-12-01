import * as Wouter from "wouter";
import { AppFrame } from "#/components/app-frame";
import { RequireProfile } from "#/components/require-profile";
import { SavedView } from "#/app/user/account-views";
import { remove as savedRemove } from "#/lib/api/profile/saved";

export function SavedPage() {
  const [, setLocation] = Wouter.useLocation();

  return (
    <RequireProfile>
      {({ uid, profile }) => (
        <AppFrame activeSection="Saved" crumbs={[{ label: "Saved" }]}>
          <SavedView
            profile={profile}
            onRemoveSaved={async (itemId) => {
              await savedRemove(uid, itemId);
            }}
            onStartPlanForCountry={(countrySlug) => {
              setLocation(`/plans?create=${countrySlug}`);
            }}
          />
        </AppFrame>
      )}
    </RequireProfile>
  );
}
