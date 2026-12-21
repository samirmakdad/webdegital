import { clients } from "../data/clients.js";
import { useLang } from "../i18n/context.js";

/** Logos des entreprises clientes ; le nom remplace le logo tant qu'il n'est pas ajouté. */
export default function Clients() {
  const { t } = useLang();
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="clients__head">
          <h2 id="clients-title">{t.clients.title}</h2>
          <p>{t.clients.subtitle}</p>
        </div>
        <ul className="clients__grid">
          {clients.map((c) => (
            <li key={c.name}>
              {c.logo ? <img src={c.logo} alt={c.name} loading="lazy" /> : <span>{c.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
