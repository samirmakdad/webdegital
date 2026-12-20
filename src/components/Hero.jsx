import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import Globe from "./Globe.jsx";
import { whatsappLink } from "../data/site.js";
import { useLang } from "../i18n/context.js";

export default function Hero() {
  const { t } = useLang();
  const points = useMemo(() => [
    { lat: 33.6, lon: -7.6, label: t.ui.city },
    // France à l'opposé de Casablanca : les deux se relaient quand le globe tourne
    { lat: 33.6, lon: 172.4, label: t.ui.city_fr },
  ], [t]);

  return (
    <section id="accueil" className="hero">
      <div className="wrap hero__inner">
        <h1>{t.hero.title}</h1>
        <Globe className="hero__globe" label={t.ui.globe} points={points} spin={7} draggable />
        <div className="hero__side">
          <p>{t.hero.desc}</p>
          <div className="actions">
            <a href="#contact" className="btn btn--navy">{t.nav.quote}</a>
            <a href={whatsappLink(t.whatsapp_message)} className="btn btn--line" target="_blank" rel="noreferrer">
              <FaWhatsapp aria-hidden="true" /> {t.ui.whatsapp}
            </a>
          </div>
        </div>
      </div>
      <ul className="wrap hero__types">
        {t.hero.types.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </section>
  );
}
