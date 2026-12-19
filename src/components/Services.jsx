import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import Globe from "./Globe.jsx";
import { useLang } from "../i18n/context.js";

// Un point du globe par service ; le globe tourne vers le service ouvert.
const POINTS = [0, 1, 2, 3, 4, 5].map((i) => ({ lat: i % 2 ? 8 : 30, lon: i * 60 }));
const POSE = { lon: 0, tilt: 24, roll: 14 };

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
        <Globe className="services__globe" pose={POSE} points={POINTS} active={active} focus={POINTS[active].lon} ink="#ffffff" paper="#12203F" />
      </div>
    </section>
  );
}
