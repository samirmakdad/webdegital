import { clients } from "../data/clients.js";
import { useLang } from "../i18n/context.js";

/** Slider de logos qui défile de droite à gauche ; survol = pause. */
export default function Clients() {
  const { t } = useLang();
  if (!clients.length) return null;
  const items = clients.map((c) => (
    <li key={c.name}>
      {c.logo ? <img src={c.logo} alt={c.name} loading="lazy" /> : <span>{c.name}</span>}
    </li>
  ));
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="clients__head">
          <h2 id="clients-title">{t.clients.title}</h2>
          <p>{t.clients.subtitle}</p>
        </div>
      </div>
      <div className="clients__viewport">
        <div className="clients__track">
          <ul>{items}</ul>
          <ul aria-hidden="true">{items}</ul>
        </div>
      </div>
    </section>
  );
}
