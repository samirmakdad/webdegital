import { useEffect, useState } from "react";
import { LangContext } from "./context.js";
import fr from "./fr.json";
import en from "./en.json";
import ar from "./ar.json";

const dictionaries = { fr, en, ar };

const initialLang = () => {
  try {
    const saved = localStorage.getItem("lang");
    return dictionaries[saved] ? saved : "fr";
  } catch {
    return "fr";
  }
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* stockage indisponible : la langue reste valable pour la visite */
    }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</LangContext.Provider>;
}
