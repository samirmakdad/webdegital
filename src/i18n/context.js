// Fichier séparé : modifier un texte (.json) se recharge à chaud sans recréer le contexte.
import { createContext, useContext } from "react";

export const LangContext = createContext(null);
export const useLang = () => useContext(LangContext);
export const LANGS = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "ع", name: "العربية" },
];
