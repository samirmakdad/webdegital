import { useMemo, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import Globe from "./Globe.jsx";
import { EXAMPLE_PRICES, OPTIONS, TYPES, availableOptions, estimate } from "../data/pricing.js";
import { whatsappLink } from "../data/site.js";
import { useLang } from "../i18n/context.js";

const POSE = { lon: 0, tilt: 24, roll: 14 };
// Type du simulateur -> position dans t.contact.form.projects
const FORM_PROJECT = { vitrine: 0, landing: 2, entreprise: 3, ecommerce: 6, application: 6 };
const ALL = Object.keys(OPTIONS);

export default function Simulator({ onRequest }) {
  const { t, lang } = useLang();
  const s = t.simulator;
  const [type, setType] = useState("vitrine");
  const [pages, setPages] = useState(5);
  const [options, setOptions] = useState([]);

  const available = availableOptions(type);
  const chosen = available.filter((o) => options.includes(o));
  const countPages = TYPES[type].pages !== false;
  const money = new Intl.NumberFormat(lang === "en" ? "en-US" : "fr-FR");
  const [min, max] = estimate({ type, pages, options }).map((n) => money.format(n));

  // Chaque option choisie allume un point sur le globe.
  const key = chosen.join();
  const points = useMemo(
    () => ALL.filter((o) => key.split(",").includes(o)).map((o) => ({ lat: 34 - (ALL.indexOf(o) % 3) * 22, lon: (ALL.indexOf(o) - 2) * 28 })),
    [key],
  );

  const toggle = (o) => setOptions((list) => (list.includes(o) ? list.filter((x) => x !== o) : [...list, o]));

  const summary = [
    `${s.type}: ${s.types[type]}`,
    countPages && `${s.pages}: ${pages}`,
    chosen.length > 0 && `${s.options}: ${chosen.map((o) => s.option_names[o]).join(", ")}`,
    `${s.estimate}: ${min} - ${max} ${s.currency}`,
  ].filter((line) => line !== false).join("\n");

  return (
    <section id="simulateur" className="sim">
      <div className="wrap">
        <h2>{s.title}</h2>
        <p className="lead">{s.desc}</p>
        <div className="sim__grid">
          <div className="sim__form">
            <fieldset>
              <legend>{s.type}</legend>
              <div className="chips">
                {Object.keys(TYPES).map((k) => (
                  <label key={k}>
                    <input type="radio" name="sim-type" checked={type === k} onChange={() => setType(k)} />
                    <span>{s.types[k]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {countPages && (
              <label className="sim__pages">
                <span>{s.pages} <output>{pages}</output></span>
                <input type="range" min="1" max="40" value={pages} onChange={(e) => setPages(+e.target.value)} />
              </label>
            )}
            <fieldset>
              <legend>{s.options}</legend>
              <div className="chips">
                {available.map((o) => (
                  <label key={o}>
                    <input type="checkbox" checked={options.includes(o)} onChange={() => toggle(o)} />
                    <span>{s.option_names[o]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="sim__result">
            <Globe className="sim__globe" pose={POSE} points={points} focus={0} ink="#ffffff" paper="#12203F" />
            <div aria-live="polite">
              <h3>{s.estimate}</h3>
              <p className="sim__price"><bdi dir="ltr">{min} – {max}</bdi> {s.currency}</p>
              <p>{EXAMPLE_PRICES ? s.example : s.note}</p>
            </div>
            <div className="actions">
              <button type="button" className="btn btn--blue" onClick={() => onRequest({ project: t.contact.form.projects[FORM_PROJECT[type]], message: summary })}>
                <LuMail aria-hidden="true" /> {t.ui.by_email}
              </button>
              <a href={whatsappLink(`${t.whatsapp_message}\n\n${summary}`)} className="btn btn--ghost" target="_blank" rel="noreferrer">
                <FaWhatsapp aria-hidden="true" /> {s.send}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
