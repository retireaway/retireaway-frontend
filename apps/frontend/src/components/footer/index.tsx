export function Footer() {
  return (
    <footer className="border-t border-brand-base/10 bg-brand-surface px-6 py-8">
      <div className="mx-auto flex max-w-310 flex-col items-center gap-3 text-center">
        <p className="max-w-2xl text-xs leading-relaxed text-brand-text-muted">
          RetireAway provides planning tools and educational guidance. It does
          not replace regulated financial, legal, tax or healthcare advice.
        </p>
        <p className="text-xs font-medium text-brand-text-lighter">
          &copy; 2026 RetireAway. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
