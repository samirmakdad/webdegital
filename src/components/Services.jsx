import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { SERVICE_VISUALS } from "../data/service-visuals.js";
import { useLang } from "../i18n/context.js";


export default function Services() {
  const { t } = useLang();
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="services">
      <div className="wrap services__grid">
        <div>
          <h2>{t.services.title}</h2>
          <ul className="services__list">
            {t.services.items.map((s, i) => {
              const on = i === active;
              return (
                <li key={i} className={on ? "is-on" : ""}>
                  <h3>
                    <button type="button" aria-expanded={on} aria-controls={`service-${i}`} onClick={() => setActive(i)}>
                      <span>{s.title}</span>
                      <LuPlus aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`service-${i}`} className="services__panel"><p>{s.desc}</p></div>
                </li>
              );
            })}
          </ul>
          <a href="#simulateur" className="btn btn--blue">{t.services.estimate}</a>
        </div>
        {/* Maquette du service ouvert ; key relance l'animation à chaque changement */}
        <div key={active} className="svc-visual" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SERVICE_VISUALS[active] }} />
      </div>
    </section>
  );
}
