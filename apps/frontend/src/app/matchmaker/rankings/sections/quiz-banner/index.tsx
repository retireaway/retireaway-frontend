import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function QuizBanner() {
  return (
    <section className="mx-auto max-w-310 px-8">
      <div className="flex flex-wrap items-center gap-4 rounded-xl bg-brand-text p-8">
        <p className="min-w-70 grow text-xl font-medium tracking-tight text-brand-surface">
          Want to change your preferences or explore other countries
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <Wouter.Link href="~/matchmaker">
            <div className="flex items-center gap-2 rounded-full bg-brand-surface px-6 py-3">
              <p className="text-base font-semibold text-brand-text">
                Retake quiz
              </p>

              <Lucide.RotateCcw className="size-4 shrink-0 text-brand-text" />
            </div>
          </Wouter.Link>

          <Wouter.Link href="~/explore">
            <div className="flex items-center gap-2 rounded-full border border-brand-surface/30 px-6 py-3">
              <p className="text-base font-semibold text-brand-surface">
                Explore
              </p>

              <Lucide.MoveRight className="size-4 shrink-0 stroke-brand-surface" />
            </div>
          </Wouter.Link>
        </div>
      </div>
    </section>
  );
}
