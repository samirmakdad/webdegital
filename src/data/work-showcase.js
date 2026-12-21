/*
  Section « Nos réalisations » : projets présentés avec l'accord du client.
  Les noms des clients sont changés pour préserver leur confidentialité.
  Images dans public/ (chemin relatif : marche sur github.io et sur un domaine).
*/
const PROJECTS = [
  {
    id: "elite-drive",
    name: "Elite Drive",
    cover: "elite-drive-cover.webp",
    shots: ["elite-drive-accueil.webp", "elite-drive-reservation.webp", "elite-drive-dashboard.webp"],
    text: {
      fr: ["Location VTC & chauffeur privé · Casablanca", ["Site web", "Réservation en ligne", "Tableau de bord"]],
      en: ["VTC rental & private driver · Casablanca", ["Website", "Online booking", "Dashboard"]],
      ar: ["تأجير سيارات مع سائق خاص · الدار البيضاء", ["موقع إلكتروني", "حجز عبر الإنترنت", "لوحة تحكم"]],
    },
  },
  {
    id: "stockpro",
    name: "StockPro",
    cover: "stockpro-cover.webp",
    shots: ["stockpro-dashboard.webp", "stockpro-produits.webp", "stockpro-alertes.webp", "stockpro-bons-sortie.webp"],
    text: {
      fr: ["Système de gestion de stock · Application web", ["Gestion de stock", "Alertes & bons", "Tableau de bord"]],
      en: ["Stock management system · Web app", ["Inventory", "Alerts & delivery notes", "Dashboard"]],
      ar: ["نظام تسيير المخزون · تطبيق ويب", ["تسيير المخزون", "تنبيهات ووصولات", "لوحة تحكم"]],
    },
  },
  {
    id: "ia-assistant",
    name: "Assistant IA 24h/24",
    cover: "ia-assistant.webp",
    shots: ["ia-assistant.webp"],
    note: { fr: "Projet exemple réalisé par webdegital.", en: "Sample project built by webdegital.", ar: "مشروع نموذجي من إنجاز webdegital." },
    text: {
      fr: ["Chatbot IA pour le service client · Projet exemple", ["Assistant IA", "WhatsApp", "Tableau de bord"]],
      en: ["AI customer service chatbot · Sample project", ["AI assistant", "WhatsApp", "Dashboard"]],
      ar: ["مساعد ذكي لخدمة العملاء · مشروع نموذجي", ["مساعد ذكي", "واتساب", "لوحة تحكم"]],
    },
  },
  {
    id: "ia-entreprise",
    name: "IA Entreprise",
    cover: "ia-entreprise.webp",
    shots: ["ia-entreprise.webp"],
    note: { fr: "Projet exemple réalisé par webdegital.", en: "Sample project built by webdegital.", ar: "مشروع نموذجي من إنجاز webdegital." },
    text: {
      fr: ["IA entraînée sur les données internes · Projet exemple", ["IA sur mesure", "Documents & CRM", "Indexation"]],
      en: ["AI trained on internal data · Sample project", ["Custom AI", "Documents & CRM", "Indexing"]],
      ar: ["ذكاء اصطناعي مدرَّب على بيانات الشركة · مشروع نموذجي", ["ذكاء مخصص", "وثائق وCRM", "فهرسة"]],
    },
  },
  {
    id: "ia-integration",
    name: "Hub d’intégration IA",
    cover: "ia-integration.webp",
    shots: ["ia-integration.webp"],
    note: { fr: "Projet exemple réalisé par webdegital.", en: "Sample project built by webdegital.", ar: "مشروع نموذجي من إنجاز webdegital." },
    text: {
      fr: ["Connexion de l’IA aux outils existants · Projet exemple", ["API", "CRM", "WhatsApp Business"]],
      en: ["AI connected to existing tools · Sample project", ["API", "CRM", "WhatsApp Business"]],
      ar: ["ربط الذكاء الاصطناعي بالأنظمة · مشروع نموذجي", ["API", "CRM", "واتساب للأعمال"]],
    },
  },
  {
    id: "ia-agence",
    name: "Plateforme de pilotage",
    cover: "ia-agence.webp",
    shots: ["ia-agence.webp"],
    note: { fr: "Projet exemple réalisé par webdegital.", en: "Sample project built by webdegital.", ar: "مشروع نموذجي من إنجاز webdegital." },
    text: {
      fr: ["Tableau de bord Web & IA · Projet exemple", ["Tableau de bord", "Automatisation", "Statistiques"]],
      en: ["Web & AI control dashboard · Sample project", ["Dashboard", "Automation", "Analytics"]],
      ar: ["لوحة قيادة للويب والذكاء الاصطناعي · مشروع نموذجي", ["لوحة تحكم", "أتمتة", "إحصائيات"]],
    },
  },
];

const NOTE = {
  fr: "Nom du client modifié pour préserver sa confidentialité.",
  en: "Client name changed for confidentiality.",
  ar: "تم تغيير اسم العميل حفاظاً على سريته.",
};
const CLOSE = { fr: "Fermer", en: "Close", ar: "إغلاق" };

/** HTML des cartes (et de leur galerie) ; complète la grille avec des cases « Projet à venir ». */
export function workShowcase(lang, view, soon) {
  const note = NOTE[lang] ?? NOTE.fr;
  const cards = PROJECTS.map((p) => {
    const [cat, tags] = p.text[lang] ?? p.text.fr;
    return `<li class="project">
  <button type="button" class="project__open" data-open="pj-${p.id}">
    <span class="project__img"><img src="${p.cover}" alt="${p.name}" loading="lazy" width="1400" height="875"></span>
    <span class="project__body"><b>${p.name}</b><small>${cat}</small>
      <span class="project__tags">${tags.map((x) => `<i>${x}</i>`).join("")}</span>
      <span class="project__cta">${view} →</span></span>
  </button>
  <dialog id="pj-${p.id}" class="project__dialog" aria-label="${p.name}">
    <div class="project__dhead"><b>${p.name}</b><small>${cat}</small><button type="button" data-close>${CLOSE[lang] ?? CLOSE.fr} ✕</button></div>
    ${p.shots.map((s) => `<img src="${s}" alt="${p.name}" loading="lazy" width="1200" height="750">`).join("")}
    <p class="project__note">${(p.note && (p.note[lang] ?? p.note.fr)) || note}</p>
  </dialog>
</li>`;
  });
  // 3 projets par ligne : on complète la dernière ligne avec des cases « Projet à venir »
  const slots = Array.from({ length: (3 - (PROJECTS.length % 3)) % 3 }, () => `<li class="slot"><div class="slot__bar"><i></i><i></i><i></i></div><p>${soon}</p></li>`);
  return cards.join("") + slots.join("");
}

/** Ouvre / ferme la galerie d'un projet (clic sur la carte, le bouton Fermer ou le fond). */
export function onWorkClick(e) {
  const open = e.target.closest("[data-open]");
  if (open) return document.getElementById(open.dataset.open)?.showModal();
  const dialog = e.target.closest("dialog");
  if (dialog && (e.target.closest("[data-close]") || e.target === dialog)) dialog.close();
}
