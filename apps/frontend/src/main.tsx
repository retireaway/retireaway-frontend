import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AppProvider } from "#/app/provider";
import { AppRouter } from "#/app/router";
import { assertConfigConstantsValid } from "#/config/constants";
import { assertDefined } from "#/utils/assert";

function mountApp(): void {
  assertConfigConstantsValid();
  const rootElement = document.querySelector("#root");
  assertDefined(rootElement, "root element #root must exist in index.html");

  createRoot(rootElement).render(
    <StrictMode>
      <AppProvider>
        <AppRouter />
      </AppProvider>
    </StrictMode>,
  );
}

mountApp();
