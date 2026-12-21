import { useState } from "react";
import { LuMessageCircle } from "react-icons/lu";
import { beforeAfter } from "../data/before-after.js";
import { useLang } from "../i18n/context.js";

/** Pour chaque type de projet : avant, puis après webdegital (maquettes de src/data/before-after.js). */
export default function Ai({ onTryChat }) {
  const { t, lang } = useLang();
  // Onglet ouvert par défaut : « Application mobile » (3e onglet)
  const [i, setI] = useState(2);
  const items = beforeAfter(lang);

  return (
    <section id="ia" className="ai">
      <div className="wrap">
        <div className="ai__intro">
          <h2>{t.ai.title}</h2>
          <p>{t.ai.desc}</p>
        </div>
        <div className="ai__cases">
          {items.map((c, n) => (
            <button key={n} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{c.name}</button>
          ))}
        </div>
        {/* key relance les animations à chaque onglet */}
        <div key={`${lang}-${i}`} className="ba" dangerouslySetInnerHTML={{ __html: items[i].html }} />
        <div className="actions">
          <button type="button" className="btn btn--navy" onClick={onTryChat}><LuMessageCircle aria-hidden="true" /> {t.chat.try_it}</button>
          <a href="#contact" className="btn btn--line">{t.ai.cta}</a>
        </div>
      </div>
    </section>
  );
}
