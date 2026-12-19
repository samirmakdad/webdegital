import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { SITE } from "../data/site.js";

const NETWORKS = [
  { name: "Instagram", url: SITE.instagram, Icon: FaInstagram },
  { name: "LinkedIn", url: SITE.linkedin, Icon: FaLinkedinIn },
];

/** Sans lien, l'icône n'apparaît qu'en développement : jamais de lien mort en ligne. */
export default function Socials() {
  const shown = NETWORKS.filter((n) => n.url || import.meta.env.DEV);
  if (!shown.length) return null;
  return (
    <ul className="socials">
      {shown.map(({ name, url, Icon }) => (
        <li key={name}>
          {url ? (
            <a href={url} target="_blank" rel="noreferrer"><Icon aria-hidden="true" /> {name}</a>
          ) : (
            <span title="Lien à ajouter dans src/data/site.js"><Icon aria-hidden="true" /> {name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
