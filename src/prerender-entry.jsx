import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { LangProvider } from "./i18n/index.jsx";
export { faq } from "./data/faq.js";

export const render = () => renderToString(<LangProvider><App /></LangProvider>);
