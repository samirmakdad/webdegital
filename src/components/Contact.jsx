import { useEffect, useRef, useState } from "react";
import { SITE, WEB3FORMS_KEY, whatsappLink, mailLink, openMail } from "../data/site.js";
import Socials from "./Socials.jsx";
import { useLang } from "../i18n/context.js";

const validate = (d) => ({
  name: d.name.trim().length < 2,
  email: !/^\S+@\S+\.\S+$/.test(d.email.trim()),
  projectType: !d.projectType,
  message: d.message.trim().length < 10,
});

export default function Contact({ request }) {
  const { t } = useLang();
  const f = t.contact.form;
  const e = t.contact.errors;
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const messages = { name: e.name, email: e.email, projectType: e.project, message: e.message };

  const formRef = useRef(null);
  const [prefilled, setPrefilled] = useState(false);
  // Type de projet : un bouton qui ouvre la liste des choix.
  const [pickOpen, setPickOpen] = useState(false);
  const [picked, setPicked] = useState("");
  useEffect(() => setPicked(""), [f.projects]);

  useEffect(() => {
    if (!request) return;
    const fields = formRef.current.elements;
    for (const radio of fields.projectType) radio.checked = radio.value === request.project;
    setPicked([...fields.projectType].find((radio) => radio.checked)?.value ?? "");
    const budgets = [...fields.budget.options].map((o) => o.value);
    fields.budget.value = budgets.includes(request.budget) ? request.budget : "";
    // Une réponse libre de l'assistant ne correspond à aucun choix : on la garde dans le message.
    const known = [...fields.projectType].some((radio) => radio.checked);
    const free = [!known && request.project, request.budget && !budgets.includes(request.budget) && request.budget];
    fields.message.value = [...free, request.message].filter(Boolean).join("\n").slice(0, 1000);
    setErrors({});
    setStatus("idle");
    setPrefilled(true);
    const frame = requestAnimationFrame(() => {
      formRef.current.scrollIntoView();
      fields.name.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [request]);

  const submit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const body = new FormData(form);
    const bad = validate({ projectType: "", ...Object.fromEntries(body) });
    setErrors(bad);
    const first = Object.keys(bad).find((k) => bad[k]);
    if (first) {
      if (first === "projectType") setPickOpen(true);
      form.querySelector(`[name="${first}"]`).focus();
      setStatus("idle");
      return;
    }
    setStatus("sending");
    try {
      if (!WEB3FORMS_KEY) {
        // Pas de clé : la messagerie du visiteur s'ouvre avec la demande déjà écrite.
        const lines = [...body.entries()].filter(([k, v]) => v && !k.startsWith("_")).map(([k, v]) => `${k} : ${v}`);
        const mail = mailLink(SITE.email, t.contact.info.mail_subject, lines.join("\n"));
        if (matchMedia("(hover: hover) and (pointer: fine)").matches) openMail({ currentTarget: { href: mail }, preventDefault() {} });
        else window.location.href = mail;
        setStatus("opened");
        return;
      }
      body.append("access_key", WEB3FORMS_KEY);
      body.append("subject", "Nouvelle demande depuis webdegital.com");
      body.append("from_name", "webdegital.com");
      // Délai maximum : sans lui, un réseau lent laisse le bouton bloqué sur « Envoi en cours ».
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: AbortSignal.timeout(15000),
      });
      const reply = await res.json();
      if (!res.ok || reply.success !== true) throw new Error(reply.message ?? `HTTP ${res.status}`);
      form.reset();
      setPicked("");
      setPrefilled(false);
      setStatus("sent");
    } catch (error) {
      console.error("Formulaire non envoyé :", error.message);
      setStatus("failed");
    }
  };

  const err = (k) => errors[k] && <span className="error" id={`err-${k}`}>{messages[k]}</span>;
  const aria = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });

  return (
    <section id="contact" className="contact">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <h2>{t.contact.title}</h2>
          <p className="lead">{t.contact.subtitle}</p>
          <dl>
            {/* Un clic ouvre WhatsApp ou la messagerie avec un message déjà écrit */}
            <div><dt>{t.contact.info.phone}</dt><dd>
              <a href={whatsappLink(t.contact.info.wa_msg)} target="_blank" rel="noopener noreferrer" dir="ltr">{SITE.phone}</a>
              <a href={whatsappLink(t.contact.info.wa_msg, SITE.whatsappFr)} target="_blank" rel="noopener noreferrer" dir="ltr">{SITE.phoneFr}</a>
            </dd></div>
            <div><dt>{t.contact.info.email}</dt><dd>
              <a href={mailLink(SITE.email, t.contact.info.mail_subject, t.contact.info.mail_body)} onClick={openMail} dir="ltr">{SITE.email}</a>
              <a href={mailLink(SITE.emailSupport, t.contact.info.mail_subject, t.contact.info.mail_body)} onClick={openMail} dir="ltr">{SITE.emailSupport}</a>
            </dd></div>
          </dl>
          <Socials />
        </div>
        <form ref={formRef} onSubmit={submit} noValidate>
          <input type="hidden" name="_subject" value="Nouvelle demande depuis webdegital.com" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" className="honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {prefilled && <p className="form__note">{t.ui.prefilled}</p>}
          <label>{f.name}<input name="name" autoComplete="name" placeholder={f.name_ph} maxLength={100} {...aria("name")} />{err("name")}</label>
          <div className="form__row">
            <label>{f.email}<input name="email" type="email" autoComplete="email" placeholder={f.email_ph} maxLength={255} {...aria("email")} />{err("email")}</label>
            <label><span>{f.phone} <small>{f.optional}</small></span><input name="phone" type="tel" autoComplete="tel" placeholder={f.phone_ph} maxLength={30} /></label>
          </div>
          <fieldset aria-describedby={errors.projectType ? "err-projectType" : undefined}>
            <legend>{f.project}</legend>
            <button type="button" className={`pick ${picked ? "is-set" : ""}`} aria-expanded={pickOpen} onClick={() => setPickOpen(!pickOpen)}>
              <span>{picked || f.select_project}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div className="chips pick__list" hidden={!pickOpen}>
              {f.projects.map((p) => (
                <label key={p}><input type="radio" name="projectType" value={p} onChange={() => { setPicked(p); setPickOpen(false); }} /><span>{p}</span></label>
              ))}
            </div>
            {err("projectType")}
          </fieldset>
          <label>
            <span>{f.budget} <small>{f.optional}</small></span>
            <select name="budget" defaultValue="">
              <option value="">{f.select_budget}</option>
              {f.budgets.map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label>{f.message}<textarea name="message" rows="4" placeholder={f.message_ph} maxLength={1000} {...aria("message")} />{err("message")}</label>
          <button type="submit" className="btn btn--navy" disabled={status === "sending"}>{status === "sending" ? f.submitting : f.submit}</button>
          <p role="status" className={`form__status form__status--${status}`}>
            {status === "sent" && t.ui.sent}
            {status === "opened" && t.ui.opened}
            {status === "failed" && t.ui.failed}
          </p>
        </form>
      </div>
    </section>
  );
}
