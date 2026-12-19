import { projects } from "../data/projects.js";
import { useLang } from "../i18n/context.js";

export default function Work() {
  const { t } = useLang();
  const empty = projects.length === 0;
  return (
    <section id="realisations" className="work">
      <div className="wrap">
        <div className="work__head">
          <h2>{t.work.title}</h2>
          {empty && <p>{t.work.subtitle}</p>}
        </div>
        <ul className="work__grid">
          {empty
            ? [0, 1, 2].map((i) => (
                <li key={i} className="slot">
                  <div className="slot__bar"><i /><i /><i /></div>
                  <p>{t.work.soon}</p>
                </li>
              ))
            : projects.map((p) => (
                <li key={p.url} className="project">
                  <a href={p.url} target="_blank" rel="noreferrer">
                    <img src={p.image} alt="" loading="lazy" />
                    <h3>{p.name}</h3>
                    <p>{p.category}</p>
                    <span>{t.work.view}</span>
                  </a>
                </li>
              ))}
        </ul>
        <a href="#contact" className="btn btn--navy">{t.work.cta}</a>
      </div>
    </section>
  );
}
