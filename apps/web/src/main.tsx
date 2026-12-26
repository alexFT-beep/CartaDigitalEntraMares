import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/login.css";
import "./styles/panel.css";
import "./styles/footer.css";
import { App } from "./App";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("No se encontró el contenedor #root.");
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);
