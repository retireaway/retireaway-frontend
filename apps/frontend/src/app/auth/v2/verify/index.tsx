import { Navbar } from "./navbar";
import { Main } from "./main";
import { Footer } from "./footer";
import { Aside } from "./aside";

export function Verify() {
  return (
    <div className="h-svh bg-brand-surface">
      <div className="grid h-full grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col px-6">
          <Navbar />

          <Main />

          <Footer />
        </div>

        <Aside />
      </div>
    </div>
  );
}
