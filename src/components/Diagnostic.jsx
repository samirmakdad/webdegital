import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import GlobeStage from "./GlobeStage.jsx";
import { whatsappLink } from "../data/site.js";
import { useLang } from "../i18n/context.js";

/*
  Chaque question concerne un des quatre usages de t.ai.cases
  (0 clients, 1 demandes, 2 contenu, 3 activité).
  Les trois réponses vont du besoin faible au besoin fort.
*/
const QUESTION_CASE = [0, 0, 1, 2, 3];
const NEED = [0, 2, 3];

/** Usages où l'IA peut aider, du plus utile au moins utile (deux au maximum). */
export function priorities(answers) {
  const scores = [0, 0, 0, 0];
  answers.forEach((a, q) => {
    scores[QUESTION_CASE[q]] = Math.max(scores[QUESTION_CASE[q]], NEED[a]);
  });
  return scores
    .map((score, id) => ({ score, id }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.id - b.id)
    .slice(0, 2)
    .map((x) => x.id);
}

export default function Diagnostic({ onRequest }) {
  const { t } = useLang();
  const d = t.diagnostic;
  const [answers, setAnswers] = useState([]);
  const heading = useRef(null);
  const moved = useRef(false);
  const total = d.questions.length;
  const done = answers.length === total;
  const question = d.questions[answers.length];
  const result = done ? priorities(answers) : [];

  useEffect(() => {
    if (moved.current) heading.current.focus({ preventScroll: true });
  }, [answers]);

  const go = (next) => {
    moved.current = true;
    setAnswers(next);
  };

  const summary = [
    d.title,
    ...answers.map((a, q) => `- ${d.questions[q].text} ${d.questions[q].answers[a]}`),
  ].join("\n");

  return (
    <div id="diagnostic" className="diag">
      <div className="diag__side">
        <h3>{d.title}</h3>
        <p>{d.desc}</p>
        <GlobeStage step={done ? 4 : Math.min(3, 1 + Math.floor(answers.length / 2))} />
      </div>
      {done ? (
        <div className="diag__main">
          <h4 ref={heading} tabIndex={-1}>{result.length ? d.result : d.result_none}</h4>
          {result.length ? (
            <ol>
              {result.map((id) => (
                <li key={id}>
                  <strong>{t.ai.cases[id].name}</strong>
                  <p>{t.ai.cases[id].after}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p>{d.none_desc}</p>
          )}
          <div className="actions">
            <button type="button" className="btn btn--navy" onClick={() => onRequest({ project: t.contact.form.projects[5], message: summary })}>
              <LuMail aria-hidden="true" /> {t.ui.by_email}
            </button>
            <a href={whatsappLink(`${t.whatsapp_message}\n\n${summary}`)} className="btn btn--line" target="_blank" rel="noreferrer">
              <FaWhatsapp aria-hidden="true" /> {d.send}
            </a>
            <button type="button" className="diag__restart" onClick={() => go([])}>{d.restart}</button>
          </div>
        </div>
      ) : (
        <div className="diag__main">
          <p>{d.progress.replace("{n}", answers.length + 1).replace("{total}", total)}</p>
          <h4 ref={heading} tabIndex={-1}>{question.text}</h4>
          <div className="diag__answers">
            {question.answers.map((a, i) => (
              <button key={a} type="button" onClick={() => go([...answers, i])}>{a}</button>
            ))}
          </div>
          {answers.length > 0 && (
            <button type="button" className="diag__back" onClick={() => go(answers.slice(0, -1))}>{d.back}</button>
          )}
        </div>
      )}
    </div>
  );
}
