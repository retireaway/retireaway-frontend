import { Footer } from "#/components/footer";
import { GlobalNavbar } from "#/components/global-navbar";

export function Compare() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-brand-surface">
      <GlobalNavbar />
      <section className="flex grow items-center justify-center">
        <header className="flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold text-brand-primary">Compare</h1>
        </header>
      </section>
      <Footer />
    </div>
  );
}
