import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import Globe from "./Globe.jsx";
import { whatsappLink } from "../data/site.js";
import { serviceMarquee } from "../data/service-marquee.js";
import { useLang } from "../i18n/context.js";

// Arc entre Casablanca (0) et la France (1)
const ARC = [0, 1];

// Prévient la section Services du service à ouvrir (le lien descend vers #services)
const openService = (e) => {
  const link = e.target.closest("a[data-svc]");
  if (link) dispatchEvent(new CustomEvent("open-service", { detail: Number(link.dataset.svc) }));
};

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
        <Globe className="hero__globe" label={t.ui.globe} points={points} arc={ARC} spin={7} draggable />
        <div className="hero__side">
          <p>{t.hero.desc}</p>
          <div className="actions">
            <a href="#contact" className="btn btn--navy">{t.nav.quote}</a>
            <a href={whatsappLink(t.whatsapp_message)} className="btn btn--line" target="_blank" rel="noreferrer">
              <FaWhatsapp aria-hidden="true" /> {t.ui.whatsapp}
            </a>
          </div>
          {/* Chiffres clés : le nombre monte à l'arrivée (CSS) */}
          <ul className="hero__stats">
            {t.hero.stats.map(([n, label, plus]) => (
              <li key={label}>
                <b style={{ "--to": n }} data-plus={plus} aria-hidden="true" />
                <span><span className="sr-only">{plus}{n} </span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Services qui défilent : un clic ouvre le service dans « Nos services » */}
      <div className="wrap hero__marquee" onClick={openService}>
        <ul className="hero__track" dangerouslySetInnerHTML={{ __html: serviceMarquee(t.services.items) }} />
      </div>
    </section>
  );
}
