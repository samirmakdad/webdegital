import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuMail, LuSendHorizontal, LuX } from "react-icons/lu";
import Globe from "./Globe.jsx";
import { SITE, whatsappLink } from "../data/site.js";
import { SERVICE_INTENTS, findIntent } from "../data/chat-intents.js";
import { useLang } from "../i18n/context.js";

const THINKING_MS = 900;

/**
 * Conversation. Les réponses viennent des textes du site, sans serveur.
 * Pour brancher un vrai modèle d'IA plus tard : remplacer `answer` par un appel
 * à votre propre serveur (jamais de clé d'API dans ce code, il est public).
 */
function Conversation({ onClose, onRequest }) {
  const { t } = useLang();
  const c = t.chat;
  const form = t.contact.form;

  const menu = ["services", "ai", "price", "quote", "work", "meeting", "faq", "contact"].map((intent) => ({ label: c.menu[intent], intent }));
  const [messages, setMessages] = useState([{ from: "bot", text: c.hello }]);
  const [chips, setChips] = useState(menu);
  const [step, setStep] = useState(null); // devis : null | type | need | budget
  const [lead, setLead] = useState({});
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState("");
  const timer = useRef(0);
  const log = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [messages, thinking, chips]);

  const toChips = (labels) => labels.map((label) => ({ label }));
  const cancel = { label: c.cancel, intent: "cancel" };
  const whatsapp = { label: c.whatsapp, href: whatsappLink(t.whatsapp_message) };

  /** Renvoie { text, chips, action?, step?, lead? } */
  const answer = (text, forced) => {
    if (forced === "cancel") return { text: c.cancelled, chips: menu };

    if (step === "type") return { text: c.ask_need, chips: [cancel], step: "need", lead: { type: text } };
    if (step === "need") return { text: c.ask_budget, chips: [...toChips(form.budgets), cancel], step: "budget", lead: { ...lead, need: text } };
    if (step === "budget") {
      const summary = `${form.project}: ${lead.type}\n${form.message}: ${lead.need}\n${form.budget}: ${text}`;
      return {
        text: `${c.summary}\n\n${summary}`,
        action: { label: c.send_whatsapp, href: whatsappLink(`${t.whatsapp_message}\n\n${summary}`) },
        request: { project: lead.type, budget: text, message: lead.need },
        chips: menu,
      };
    }

    const intent = forced ?? findIntent(text);
    const service = SERVICE_INTENTS.indexOf(intent);
    const next = menu.filter((m) => m.intent !== intent);
    if (service >= 0) return { text: `${t.services.items[service].desc}\n\n${c.offer_quote}`, chips: next };
    switch (intent) {
      case "quote":
        return { text: c.ask_type, chips: [...toChips(form.projects), cancel], step: "type" };
      case "services":
        return { text: c.services, chips: t.services.items.map((s, i) => ({ label: s.title, intent: SERVICE_INTENTS[i] })) };
      case "contact":
        return { text: `${c.contact}\n\n${SITE.phone}\n${SITE.phoneFr}\n${SITE.email}\n${SITE.emailSupport}`, action: whatsapp, chips: next };
      case "faq":
        return { text: c.faq, chips: Object.entries(c.faq_chips).map(([key, label]) => ({ label, intent: key })) };
      case "work":
      case "meeting":
        return { text: c[intent], action: { label: c.whatsapp, href: whatsappLink(c[`${intent}_msg`]) }, chips: next };
      case "unknown":
        return { text: c.unknown, action: whatsapp, chips: menu };
      case "price":
        return { text: c.price, action: { label: c.estimate, href: "#contact" }, chips: next };
      default: // delay, payment, domain, maintenance, ownership, robot, thanks, hello
        return { text: c[intent], chips: next };
    }
  };

  const send = (text, intent) => {
    const clean = text.trim();
    if (!clean || thinking) return;
    const reply = answer(clean, intent);
    setDraft("");
    setChips([]);
    setThinking(true);
    setMessages((m) => [...m, { from: "me", text: clean }]);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: reply.text, action: reply.action, request: reply.request }]);
      setChips(reply.chips);
      setStep(reply.step ?? null);
      setLead(reply.lead ?? {});
      setThinking(false);
    }, THINKING_MS);
  };

  return (
    <>
      <div className="chat__head">
        <div className="chat__avatar"><Globe simple spin={thinking ? 420 : 16} /></div>
        <div>
          <h2>{c.title}</h2>
          <p>{thinking ? c.thinking : c.subtitle}</p>
        </div>
        <button type="button" className="chat__close" aria-label={c.close} onClick={onClose}><LuX aria-hidden="true" /></button>
      </div>

      <div className="chat__log" ref={log} role="log" tabIndex={0} aria-label={c.title}>
        {messages.map((m, i) => (
          <div key={i} className={`msg msg--${m.from}`}>
            <p dir="auto">{m.text}</p>
            {m.request && (
              <button type="button" onClick={() => { onClose(); onRequest({ ...m.request }); }}><LuMail aria-hidden="true" /> {t.ui.by_email}</button>
            )}
            {m.action?.href.startsWith("#") && <a href={m.action.href} onClick={onClose}>{m.action.label}</a>}
            {m.action?.href.startsWith("https") && (
              <a href={m.action.href} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> {m.action.label}</a>
            )}
          </div>
        ))}
        {thinking && <div className="msg msg--bot msg--wait" aria-hidden="true"><i /><i /><i /></div>}
        {chips.length > 0 && (
          <div className="chat__chips">
            {chips.map((x) => (
              <button key={x.label} type="button" onClick={() => send(x.label, x.intent)}>{x.label}</button>
            ))}
          </div>
        )}
      </div>

      <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
        <input
          value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={400} autoComplete="off"
          placeholder={step === "need" ? c.need_placeholder : c.placeholder} aria-label={c.placeholder} dir="auto"
        />
        <button type="submit" aria-label={c.send} disabled={thinking || !draft.trim()}><LuSendHorizontal aria-hidden="true" /></button>
      </form>
    </>
  );
}

export default function Chat({ open, setOpen, onRequest }) {
  const { t, lang } = useLang();
  const panel = useRef(null);
  const launcher = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      // Au tactile, on n'ouvre pas le clavier tout seul.
      const target = matchMedia("(pointer: coarse)").matches ? ".chat__log" : "input";
      panel.current.querySelector(target).focus({ preventScroll: true });
    } else if (wasOpen.current) launcher.current.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  return (
    <>
      {/* Bouton WhatsApp (numéro Maroc) au-dessus de l'assistant */}
      <a className="wa-launcher" href={whatsappLink(t.whatsapp_message)} target="_blank" rel="noreferrer" aria-label={t.ui.whatsapp}>
        <FaWhatsapp aria-hidden="true" />
      </a>
      <button ref={launcher} type="button" className="chat-launcher" aria-label={t.chat.open} aria-expanded={open} aria-controls="chat" onClick={() => setOpen(!open)}>
        <Globe simple spin={28} line="#12203F" />
      </button>
      <section
        id="chat" ref={panel} className="chat" role="dialog" aria-label={t.chat.title} hidden={!open}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <Conversation key={lang} onClose={() => setOpen(false)} onRequest={onRequest} />
      </section>
    </>
  );
}
