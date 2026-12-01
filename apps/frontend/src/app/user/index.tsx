import * as React from "react";
import * as Wouter from "wouter";
import { AccountView, EditAccountView } from "./account-views";
import { AppFrame, type FrameCrumb } from "#/components/app-frame";
import { RequireProfile } from "#/components/require-profile";
import { signOut } from "#/lib/api/auth";
import { update as profileUpdate } from "#/lib/api/profile";
import type { Profile } from "#/types/profile";

export function UserPage() {
  return (
    <RequireProfile>
      {({ uid, email, profile }) => (
        <UserAccountWorkspace uid={uid} email={email} profile={profile} />
      )}
    </RequireProfile>
  );
}

function UserAccountWorkspace({
  uid,
  email,
  profile,
}: {
  readonly uid: string;
  readonly email: string;
  readonly profile: Profile;
}) {
  const [, setLocation] = Wouter.useLocation();
  const [editing, setEditing] = React.useState(false);
  const [isBusy, setIsBusy] = React.useState(false);

  const crumbs: readonly FrameCrumb[] = editing
    ? [
        {
          label: profile.name,
          onClick() {
            setEditing(false);
          },
        },
        { label: "Edit" },
      ]
    : [{ label: profile.name }];

  return (
    <AppFrame activeSection="User" crumbs={crumbs}>
      {editing ? (
        <EditAccountView
          profile={profile}
          isBusy={isBusy}
          onCancel={() => {
            setEditing(false);
          }}
          onSave={async (values) => {
            setIsBusy(true);
            try {
              await profileUpdate(uid, values);
              setEditing(false);
            } finally {
              setIsBusy(false);
            }
          }}
        />
      ) : (
        <AccountView
          email={email}
          profile={profile}
          onEditProfile={() => {
            setEditing(true);
          }}
          onSignOut={async () => {
            await signOut();
          }}
          onStartPlanForCountry={(countrySlug) => {
            setLocation(`/plans?create=${countrySlug}`);
          }}
        />
      )}
    </AppFrame>
  );
}
