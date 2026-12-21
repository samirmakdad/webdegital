import { processSteps } from "../data/process-steps.js";
import { useLang } from "../i18n/context.js";

/** Les 7 étapes du processus (textes et globes dans src/data/process-steps.js). */
export default function Process() {
  const { lang } = useLang();
  const p = processSteps(lang);
  return (
    <section id="processus" className="process">
      <div className="wrap">
        <h2>{p.title}</h2>
        <p className="lead">{p.subtitle}</p>
        <div className="prh" dangerouslySetInnerHTML={{ __html: p.html }} />
        <a href="#contact" className="btn btn--navy pr-cta">{p.cta}</a>
      </div>
    </section>
  );
}
