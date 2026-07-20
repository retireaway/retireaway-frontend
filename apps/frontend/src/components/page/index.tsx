import { Footer } from "#/components/footer";
import { Topbar } from "#/components/topbar";

export function Page({ children }: React.PropsWithChildren) {
  return (
    <section>
      <div className="mx-auto flex min-h-svh flex-col">
        <Topbar />
        {children}
      </div>
      <Footer />
    </section>
  );
}
