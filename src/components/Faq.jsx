import { faq } from "../data/faq.js";
import { useLang } from "../i18n/context.js";
import "../faq.css";

/** Questions fréquentes (textes dans src/data/faq.js). */
export default function Faq() {
  const { lang } = useLang();
  const { title, items } = faq[lang];
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <h2 id="faq-title">{title}</h2>
        <div>
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary><h3>{question}</h3></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
