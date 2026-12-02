import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { LoginView } from "#/features/auth/components/login-view";
import { OnboardView } from "#/features/auth/components/onboard-view";
import { VerifyView } from "#/features/auth/components/verify-view";

export function LoginRoute() {
  return (
    <SectionErrorBoundary sectionName="Sign in">
      <LoginView />
    </SectionErrorBoundary>
  );
}

export function VerifyRoute() {
  return (
    <SectionErrorBoundary sectionName="Email verification">
      <VerifyView />
    </SectionErrorBoundary>
  );
}

export function OnboardRoute() {
  return (
    <SectionErrorBoundary sectionName="Profile onboarding">
      <OnboardView />
    </SectionErrorBoundary>
  );
}
