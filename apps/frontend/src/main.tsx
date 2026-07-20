import { assert } from "chai";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./app";
import * as _firebase from "./lib/firebase";

const root = document.querySelector("#root");
assert.exists(root, "root element missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
