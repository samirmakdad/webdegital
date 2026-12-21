import { solutionsHtml, onSolutionsClick } from "../data/solutions-ia.js";
import { useLang } from "../i18n/context.js";

/** Section « Nos solutions IA » : 4 exemples d'interfaces, cliquables pour agrandir. */
export default function SolutionsIA() {
  const { lang } = useLang();
  return (
    <section id="solutions-ia" className="si">
      <div className="wrap" onClick={onSolutionsClick} dangerouslySetInnerHTML={{ __html: solutionsHtml(lang) }} />
    </section>
  );
}
