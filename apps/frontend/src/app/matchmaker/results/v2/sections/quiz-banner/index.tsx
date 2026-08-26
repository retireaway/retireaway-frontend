import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function QuizBanner() {
  return (
    <section className="mx-auto max-w-310 px-6 py-4 lg:px-8">
      <div className="flex flex-wrap items-center gap-6 rounded-xl bg-brand-text p-6 lg:gap-8 lg:p-8">
        <p className="min-w-70 grow text-lg font-medium tracking-tight text-brand-surface lg:text-xl">
          Want to change your preferences or explore other countries
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Wouter.Link href="~/matchmaker">
            <div className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-surface px-6 py-3.5 transition-colors hover:bg-white">
              <span className="text-sm font-semibold text-brand-text lg:text-base">
                Retake quiz
              </span>
              <Lucide.RotateCcw className="size-4 shrink-0 text-brand-text" />
            </div>
          </Wouter.Link>

          <Wouter.Link href="~/explore">
            <span className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-surface/30 px-6 py-3.5 transition-colors hover:border-brand-surface">
              <span className="text-sm font-semibold text-brand-surface lg:text-base">
                Explore
              </span>
              <Lucide.MoveRight className="size-4 shrink-0 stroke-brand-surface" />
            </span>
          </Wouter.Link>
        </div>
      </div>
    </section>
  );
}
