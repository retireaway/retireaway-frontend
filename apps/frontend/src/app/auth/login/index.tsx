import { Navbar } from "./navbar";
import { Main } from "./main";
import { Footer } from "./footer";
import { Aside } from "./aside";

export function Login() {
  return (
    <div className="h-svh bg-brand-surface">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6">
          <Navbar />

          <Main />

          <Footer />
        </div>

        <Aside />
      </div>
    </div>
  );
}
