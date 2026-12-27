import logo from "../assets/logo-light.png";
import Globe from "./Globe.jsx";
import Socials from "./Socials.jsx";
import { useLang } from "../i18n/context.js";
import { pages } from "../data/pages.js";

export default function Footer() {
  const { t, lang } = useLang();
  return (
    <>
      <footer className="footer">
        <div className="wrap footer__row">
          <img src={logo} alt="webdegital" width="518" height="194" loading="lazy" />
          <p>{t.footer.desc}</p>
          <Socials />
          <a href="#accueil">{t.ui.top}</a>
        </div>
        {lang === "fr" && (
          <nav className="wrap footer__pages" aria-label={t.nav.services}>
            {pages.map((p) => <a key={p.slug} href={`/${p.slug}`}>{p.nav}</a>)}
          </nav>
        )}
        <div className="footer__horizon"><Globe spin={3} /></div>
        <p className="footer__rights">© {new Date().getFullYear()} webdegital. {t.footer.rights}</p>
      </footer>
    </>
  );
}
