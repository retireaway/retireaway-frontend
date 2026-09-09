import { Footer } from "#/components/footer";
import { GlobalNavbar } from "#/components/global-navbar";

export function Page({ children }: React.PropsWithChildren) {
  return (
    <section>
      <div className="mx-auto flex min-h-svh flex-col">
        <GlobalNavbar />
        {children}
      </div>
      <Footer />
    </section>
  );
}
