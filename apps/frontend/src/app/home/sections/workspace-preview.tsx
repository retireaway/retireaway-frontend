import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { useSession } from "#/contexts/session";

export function WorkspacePreview() {
  const session = useSession();
  const workspaceHref =
    session.tag === "Authenticated" ? "/workspace" : "/auth/login";

  return (
    <section
      id="workspace-preview"
      className="scroll-mt-8 border-b border-dashed border-brand-base/30 bg-brand-surface/35 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
              Inside Your Workspace
            </span>
            <h2 className="mt-1.5 max-w-xl text-2xl font-normal tracking-tight text-brand-text sm:text-3xl">
              One command center for plans, tasks, matches & shortlist
            </h2>
          </div>

          <Wouter.Link
            href={workspaceHref}
            className="inline-flex items-center gap-1.5 font-roboto-mono text-xs font-medium text-brand-primary underline underline-offset-4 hover:text-brand-primary-dark"
          >
            <span>
              {session.tag === "Authenticated"
                ? "Go to your workspace"
                : "Create your workspace"}
            </span>
            <Lucide.ArrowRight className="size-3.5" />
          </Wouter.Link>
        </div>

        {/* Architectural mini-bento preview */}
        <div className="mt-8 border border-dashed border-brand-base/30 bg-brand-surface-light">
          {/* Top preview bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-brand-base/30 bg-brand-surface/50 px-4 py-2.5 font-roboto-mono text-[10px] text-brand-text-light">
            <span className="inline-flex items-center gap-1.5 font-medium text-brand-text">
              <Lucide.Birdhouse className="size-3.5 stroke-brand-primary" />
              Workspace · Live Overview
            </span>
            <span>Plans · Up Next · Matchmaker · Compare · Saved</span>
          </div>

          <div className="grid grid-cols-1 border-b border-dashed border-brand-base/30 lg:grid-cols-12">
            {/* Plans snippet */}
            <div className="border-b border-dashed border-brand-base/30 p-5 lg:col-span-7 lg:border-r lg:border-b-0">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Active Plans
              </span>
              <div className="mt-3 divide-y divide-brand-base/15 border-t border-brand-base/15">
                <div className="py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-brand-text">
                      Portugal 2027 · Stage: Prepare
                    </span>
                    <span className="font-roboto-mono text-brand-primary">
                      44%
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full bg-brand-base/15">
                    <div className="h-full w-[44%] bg-brand-primary" />
                  </div>
                </div>
                <div className="py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-brand-text">
                      Spain Exploratory · Stage: Define
                    </span>
                    <span className="font-roboto-mono text-brand-text-muted">
                      18%
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full bg-brand-base/15">
                    <div className="h-full w-[18%] bg-brand-primary" />
                  </div>
                </div>
              </div>
            </div>

            {/* Tasks snippet */}
            <div className="p-5 lg:col-span-5">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Up Next Tasks
              </span>
              <ul className="mt-3 divide-y divide-brand-base/15 border-t border-brand-base/15 text-xs">
                <li className="flex items-center justify-between gap-2 py-2.5">
                  <span className="flex items-center gap-2 text-brand-text">
                    <span className="size-2 rounded-full bg-brand-primary" />
                    Request criminal record check
                  </span>
                  <span className="font-roboto-mono text-[10px] text-brand-primary">
                    Active
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2 py-2.5">
                  <span className="flex items-center gap-2 text-brand-text-muted">
                    <span className="size-2 rounded-full border border-brand-base/40" />
                    Compare private health plans
                  </span>
                  <span className="font-roboto-mono text-[10px] text-brand-accent">
                    High
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2 py-2.5">
                  <span className="flex items-center gap-2 text-brand-text-muted">
                    <span className="size-2 rounded-full border border-brand-base/40" />
                    Book intro call with tax adviser
                  </span>
                  <span className="font-roboto-mono text-[10px] text-brand-text-light">
                    Moderate
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Top Matches + Persona */}
            <div className="border-b border-dashed border-brand-base/30 p-5 lg:col-span-7 lg:border-r lg:border-b-0">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Top Matches & Persona
              </span>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { rank: "#1", name: "Portugal", code: "pt", score: "94%" },
                  { rank: "#2", name: "Spain", code: "es", score: "89%" },
                  { rank: "#3", name: "Greece", code: "gr", score: "85%" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between border border-brand-base/20 bg-brand-surface/40 px-3 py-2.5"
                  >
                    <span className="flex items-center gap-2 text-xs font-medium text-brand-text">
                      <img
                        src={`https://flagcdn.com/${item.code}.svg`}
                        alt={item.name}
                        className="size-4 rounded-full object-cover"
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-roboto-mono text-[11px] font-medium text-brand-primary">
                      {item.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compare + Saved */}
            <div className="p-5 lg:col-span-5">
              <span className="font-roboto-mono text-[10px] tracking-wider text-brand-text-light uppercase">
                Head-to-Head & Shortlist
              </span>
              <div className="mt-3 grid grid-cols-2 divide-x divide-dashed divide-brand-base/25 border border-dashed border-brand-base/30 bg-brand-surface/35">
                <div className="px-3 py-2.5">
                  <span className="block font-roboto-mono text-[9px] text-brand-primary uppercase">
                    Portugal
                  </span>
                  <span className="mt-0.5 block font-roboto-mono text-xs font-medium text-brand-text">
                    $2,850/mo
                  </span>
                  <span className="font-roboto-mono text-[10px] text-brand-text-light">
                    Visa A · Health A
                  </span>
                </div>
                <div className="px-3 py-2.5">
                  <span className="block font-roboto-mono text-[9px] text-brand-accent uppercase">
                    Spain
                  </span>
                  <span className="mt-0.5 block font-roboto-mono text-xs font-medium text-brand-text">
                    $3,100/mo
                  </span>
                  <span className="font-roboto-mono text-[10px] text-brand-text-light">
                    Visa B · Health A
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
