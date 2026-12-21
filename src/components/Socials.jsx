import { FaInstagram, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import { SITE, mailLink, openMail } from "../data/site.js";
import { useLang } from "../i18n/context.js";

const NETWORKS = [
  { name: "Instagram", url: SITE.instagram, Icon: FaInstagram },
  { name: "LinkedIn", url: SITE.linkedin, Icon: FaLinkedinIn },
];

/** Sans lien, l'icône n'apparaît qu'en développement : jamais de lien mort en ligne. */
export default function Socials() {
  const { t } = useLang();
  const info = t.contact.info;
  // Bouton Email : ouvre la messagerie (ou Gmail sur ordinateur) avec un message déjà écrit.
  const email = { name: "Email", url: mailLink(SITE.email, info.mail_subject, info.mail_body), Icon: FaEnvelope, mail: true };
  const shown = [...NETWORKS, email].filter((n) => n.url || import.meta.env.DEV);
  if (!shown.length) return null;
  return (
    <ul className="socials">
      {shown.map(({ name, url, Icon, mail }) => (
        <li key={name}>
          {url ? (
            mail ? (
              <a href={url} onClick={openMail}><Icon aria-hidden="true" /> {name}</a>
            ) : (
              <a href={url} target="_blank" rel="noreferrer"><Icon aria-hidden="true" /> {name}</a>
            )
          ) : (
            <span title="Lien à ajouter dans src/data/site.js"><Icon aria-hidden="true" /> {name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
