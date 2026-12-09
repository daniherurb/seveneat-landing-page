import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Used only at build time by prerender.js to produce static HTML for each language.
export function render(lang) {
  return renderToString(
    <StrictMode>
      <App initialLanguage={lang === "es"} />
    </StrictMode>,
  );
}
