import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import logo from "../assets/logo.png";
import { LANGS, useLang } from "../i18n/context.js";
import "../nav-spy.js";

const LINKS = [
  ["services", "#services"],
  ["process", "#processus"],
  ["ai", "#ia"],
  ["portfolio", "#realisations"],
  ["contact", "#contact"],
];

/** Choix de la langue : un seul bouton (langue actuelle) qui ouvre la liste des langues. */
function LangSwitch() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  useEffect(() => {
    if (!open) return;
    const away = (e) => !box.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="langs" ref={box}>
      <button type="button" className="langs__toggle" aria-haspopup="true" aria-expanded={open} aria-label={t.ui.lang} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" /></svg>
        <span lang={current.code}>{current.label}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="langs__chev"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <ul className="langs__menu">
          {LANGS.map((l) => (
            <li key={l.code}>
              <button type="button" lang={l.code} aria-pressed={lang === l.code} onClick={() => { setLang(l.code); setOpen(false); }}>{l.name}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 1240px)");
    const onWide = () => setOpen(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="wrap header__bar">
        <a href="#accueil" className="header__logo" onClick={close}>
          <img src={logo} alt="webdegital" width="518" height="194" />
        </a>
        <nav id="menu" className={`nav ${open ? "is-open" : ""}`}>
          <ul>
            {LINKS.map(([key, href]) => (
              <li key={key}><a href={href} onClick={close}>{t.nav[key]}</a></li>
            ))}
          </ul>
        </nav>
        <LangSwitch />
        <a href="#contact" className="btn btn--navy header__cta" onClick={close}>{t.nav.quote}</a>
        <button
          type="button" className="burger" aria-expanded={open} aria-controls="menu"
          aria-label={open ? t.nav.close_menu : t.nav.open_menu} onClick={() => setOpen(!open)}
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
      </div>
    </header>
  );
}
