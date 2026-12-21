/*
  Bande de l'accueil : les services défilent, chacun avec son icône.
  Même ordre que src/i18n/*.json (services.items) et SERVICE_VISUALS.
*/
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

const ICONS = [
  svg('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>'), // site web
  svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'), // IA
  svg('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12"/>'), // publicité
  svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'), // SEO
  svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>'), // sécurité
  svg('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'), // application web
  svg('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'), // mobile
  svg('<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>'), // stock
  svg('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>'), // pointage
];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** HTML de la bande : la liste deux fois de suite (la 2e copie est cachée aux lecteurs d'écran). */
export function serviceMarquee(items) {
  const one = (hidden) =>
    items
      .map((s, i) => `<li${hidden ? ' aria-hidden="true"' : ""}><a href="#services" data-svc="${i}"${hidden ? ' tabindex="-1"' : ""}>${ICONS[i] ?? ""}${escape(s.title)}</a></li>`)
      .join("");
  return one(false) + one(true);
}
