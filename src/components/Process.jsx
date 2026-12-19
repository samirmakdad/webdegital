import GlobeStage from "./GlobeStage.jsx";
import { useLang } from "../i18n/context.js";

export default function Process() {
  const { t } = useLang();
  return (
    <section id="processus" className="process">
      <div className="wrap">
        <h2>{t.process.title}</h2>
        <p className="lead">{t.process.subtitle}</p>
        <ol>
          {t.process.steps.map((s, i) => (
            <li key={i}>
              <GlobeStage step={i + 1} />
              <h3>{i + 1}. {s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
