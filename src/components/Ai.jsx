import { useState } from "react";
import { LuMessageCircle } from "react-icons/lu";
import Globe from "./Globe.jsx";
import Diagnostic from "./Diagnostic.jsx";
import { useLang } from "../i18n/context.js";

/** Pour chaque tâche d'entreprise : la situation actuelle, puis avec l'IA. */
export default function Ai({ onTryChat, onRequest }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const current = t.ai.cases[i];

  return (
    <section id="ia" className="ai">
      <div className="wrap">
        <div className="ai__intro">
          <h2>{t.ai.title}</h2>
          <p>{t.ai.desc}</p>
        </div>
        <div className="ai__cases">
          {t.ai.cases.map((c, n) => (
            <button key={n} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{c.name}</button>
          ))}
        </div>
        <div className="ai__compare" aria-live="polite">
          <div className="ai__today">
            <h3>{t.ai.today}</h3>
            <p>{current.today}</p>
          </div>
          <div className="ai__after">
            <Globe className="ai__globe" focus={i * 90} />
            <h3>{t.ai.after}</h3>
            <p>{current.after}</p>
          </div>
        </div>
        <div className="actions">
          <button type="button" className="btn btn--navy" onClick={onTryChat}><LuMessageCircle aria-hidden="true" /> {t.chat.try_it}</button>
          <a href="#contact" className="btn btn--line">{t.ai.cta}</a>
        </div>
        <Diagnostic onRequest={onRequest} />
      </div>
    </section>
  );
}
