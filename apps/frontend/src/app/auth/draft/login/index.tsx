import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { AuthNavbar } from "./components/navbar";
import { AuthRail, type AuthState } from "./components/auth-rail";
import { DefaultShowcase } from "./components/default-showcase";
import { RankingsShowcase } from "./components/rankings-showcase";
import { PlanningShowcase } from "./components/planning-showcase";

export type ShowcaseScenario = "default" | "rankings" | "planning";

export interface LoginDraftProps {
  initialState?: AuthState;
  initialScenario?: ShowcaseScenario;
}

export function LoginDraft({
  initialState = "initial",
  initialScenario = "default",
}: LoginDraftProps) {
  const [state, setState] = Wouter.useLocation();
  
  // Resolve context from path if applicable
  const currentPath = state;
  let resolvedState: AuthState = initialState;
  let resolvedScenario: ShowcaseScenario = initialScenario;

  if (currentPath.includes("/pending")) resolvedState = "pending";
  if (currentPath.includes("/success")) resolvedState = "success";
  if (currentPath.includes("/failure")) resolvedState = "failure";
  if (currentPath.includes("/rankings")) resolvedScenario = "rankings";
  if (currentPath.includes("/planning")) resolvedScenario = "planning";

  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-surface text-brand-text">
      {/* Test Harness Navigation Bar */}
      <div className="border-b border-brand-base/15 bg-brand-primary px-4 py-2.5 text-xs text-brand-surface">
        <div className="mx-auto flex max-w-310 flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex size-2 rounded-full bg-brand-primary-light" />
            <span className="font-semibold uppercase tracking-wider">
              UI Preview Harness
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-brand-surface/70">Auth State:</span>
              <Wouter.Link
                href="/auth/draft/login"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedState === "initial" && resolvedScenario === "default"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Initial
              </Wouter.Link>
              <Wouter.Link
                href="/auth/draft/login/pending"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedState === "pending"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Pending
              </Wouter.Link>
              <Wouter.Link
                href="/auth/draft/login/success"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedState === "success"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Success
              </Wouter.Link>
              <Wouter.Link
                href="/auth/draft/login/failure"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedState === "failure"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Failure
              </Wouter.Link>
            </div>

            <div className="h-4 w-px bg-brand-surface/20" />

            <div className="flex items-center gap-1.5">
              <span className="text-brand-surface/70">Context:</span>
              <Wouter.Link
                href="/auth/draft/login"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedScenario === "default" && resolvedState === "initial"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Generic
              </Wouter.Link>
              <Wouter.Link
                href="/auth/draft/login/rankings"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedScenario === "rankings"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Rankings Upsell
              </Wouter.Link>
              <Wouter.Link
                href="/auth/draft/login/planning"
                className={`rounded-full px-2.5 py-1 font-medium no-underline transition-colors ${
                  resolvedScenario === "planning"
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-surface/80 hover:text-white"
                }`}
              >
                Portugal Plan
              </Wouter.Link>
            </div>
          </div>
        </div>
      </div>

      <AuthNavbar />

      <main className="mx-auto max-w-310 px-6 py-8 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          {/* Left Column: Contextual Showcase */}
          <section className="flex flex-col">
            {resolvedScenario === "default" && <DefaultShowcase />}
            {resolvedScenario === "rankings" && <RankingsShowcase />}
            {resolvedScenario === "planning" && <PlanningShowcase />}
          </section>

          {/* Right Column: Core Auth Rail */}
          <section className="flex w-full justify-center lg:justify-end">
            <div className="w-full max-w-md lg:sticky lg:top-24">
              <AuthRail
                state={resolvedState}
                contextTitle={
                  resolvedScenario === "rankings"
                    ? "Save Your Match Results"
                    : resolvedScenario === "planning"
                      ? "Start Your Portugal Plan"
                      : undefined
                }
                contextSubtitle={
                  resolvedScenario === "rankings"
                    ? "Sign in to unlock all 15+ destination rankings, compare side-by-side, and receive alerts."
                    : resolvedScenario === "planning"
                      ? "Create your free account to generate and track your dated relocation roadmap."
                      : undefined
                }
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
