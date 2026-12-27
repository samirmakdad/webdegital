import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { LangProvider } from "./i18n/index.jsx";
export { faq } from "./data/faq.js";
export { homeMeta, pages } from "./data/pages.js";

export const render = (lang) => renderToString(<LangProvider lang={lang}><App /></LangProvider>);
