import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import logo from "../assets/logo.png";
import { LANGS, useLang } from "../i18n/context.js";

const LINKS = [
  ["services", "#services"],
  ["ai", "#ia"],
  ["about", "#a-propos"],
  ["portfolio", "#realisations"],
  ["process", "#processus"],
  ["contact", "#contact"],
];

function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="langs" role="group" aria-label={t.ui.lang}>
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} aria-label={l.name} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>
          {l.label}
        </button>
      ))}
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
