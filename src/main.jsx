import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "@fontsource-variable/alexandria/index.css";
import "./styles.css";
import App from "./App.jsx";
import { LangProvider } from "./i18n/index.jsx";

createRoot(document.getElementById("root")).render(
  <LangProvider>
    <App />
  </LangProvider>,
);
