import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { normalizeDirectoryPath, takeLegacyReleasePath } from "./app/pageLocations";
import GlobalCss from "./global.js";

const base = import.meta.env.BASE_URL;
const previousReleasePath = takeLegacyReleasePath(base);
if (previousReleasePath) history.replaceState(history.state, "", previousReleasePath);
const normalized = normalizeDirectoryPath(location.pathname, base);
if (normalized !== location.pathname) {
  history.replaceState(history.state, "", normalized + location.search + location.hash);
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <GlobalCss />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
