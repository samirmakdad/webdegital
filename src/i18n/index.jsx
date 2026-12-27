import { useEffect, useState } from "react";
import { LangContext } from "./context.js";
import fr from "./fr.json";
import en from "./en.json";
import ar from "./ar.json";

const dictionaries = { fr, en, ar };

// Adresses : / (français), /en et /ar.
const pathLang = () => location.pathname.replace(/\W/g, "");
export const initialLang = () => {
  try {
    if (dictionaries[pathLang()]) return pathLang();
    const saved = localStorage.getItem("lang");
    return dictionaries[saved] ? saved : "fr";
  } catch {
    return "fr";
  }
};

export function LangProvider({ children, lang: fixed }) {
  const [lang, setLang] = useState(fixed ?? initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (pathLang() && pathLang() !== lang) history.replaceState(null, "", (lang === "fr" ? "/" : `/${lang}`) + location.hash);
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* stockage indisponible : la langue reste valable pour la visite */
    }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</LangContext.Provider>;
}
