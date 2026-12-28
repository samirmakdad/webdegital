import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "@fontsource-variable/alexandria/index.css";
import "./styles.css";
import App from "./App.jsx";
import { LangProvider, initialLang } from "./i18n/index.jsx";

const root = document.getElementById("root");
const app = (
  <LangProvider>
    <App />
  </LangProvider>
);
// La page arrive déjà écrite (prerender.mjs) : React la reprend telle quelle si elle est dans la bonne langue.
if (root.firstChild && document.documentElement.lang === initialLang()) hydrateRoot(root, app);
else createRoot(root).render(app);
