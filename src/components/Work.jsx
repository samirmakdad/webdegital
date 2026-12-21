import { workShowcase, onWorkClick } from "../data/work-showcase.js";
import { useLang } from "../i18n/context.js";

export default function Work() {
  const { t, lang } = useLang();
  return (
    <section id="realisations" className="work">
      <div className="wrap">
        <div className="work__head">
          <h2>{t.work.title}</h2>
        </div>
        {/* Cartes des projets + galerie (dialog) ; le clic est géré par onWorkClick */}
        <ul className="work__grid" onClick={onWorkClick} dangerouslySetInnerHTML={{ __html: workShowcase(lang, t.work.view, t.work.soon) }} />
        <a href="#contact" className="btn btn--navy">{t.work.cta}</a>
      </div>
    </section>
  );
}
