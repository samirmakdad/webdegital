/*
  Section « Nos réalisations » : projets présentés avec l'accord du client.
  Les noms des clients sont changés pour préserver leur confidentialité.
  Images dans public/ (chemin relatif : marche sur github.io et sur un domaine).
*/
const PROJECTS = [
  {
    id: "plateforme-ia",
    name: "Plateforme IA",
    cover: "ia-assistant.webp",
    shots: ["ia-assistant.webp", "ia-entreprise.webp", "ia-integration.webp", "ia-agence.webp"],
    note: { fr: "Projet exemple réalisé par webdegital.", en: "Sample project built by webdegital.", ar: "مشروع نموذجي من إنجاز webdegital." },
    text: {
      fr: ["Assistant IA, IA entraînée et intégrations · Projet exemple", ["Assistant IA", "Données & CRM", "Intégrations API"]],
      en: ["AI assistant, trained AI and integrations · Sample project", ["AI assistant", "Data & CRM", "API integrations"]],
      ar: ["مساعد ذكي وذكاء مدرَّب وربط بالأنظمة · مشروع نموذجي", ["مساعد ذكي", "البيانات وCRM", "ربط API"]],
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
    id: "yolaila",
    name: "Yolaila",
    cover: "projects/yolaila/accueil.jpg",
    shots: ["projects/yolaila/accueil.jpg", "projects/yolaila/villas.jpg", "projects/yolaila/liste-villas.jpg", "projects/yolaila/detail.jpg", "projects/yolaila/contact-agent.jpg"],
    note: { fr: "Captures de l'application mobile.", en: "Mobile app screenshots.", ar: "لقطات من التطبيق للهواتف." },
    text: {
      fr: ["Immobilier au Maroc · Application mobile", ["Villas & riads", "Recherche de biens", "Contact WhatsApp"]],
      en: ["Real estate in Morocco · Mobile app", ["Villas & riads", "Property search", "WhatsApp contact"]],
      ar: ["عقارات بالمغرب · تطبيق للهواتف", ["فلل ورياض", "البحث عن العقارات", "تواصل عبر واتساب"]],
    },
  },
  {
    id: "restaurantly",
    name: "Restaurantly",
    demo: true,
    cover: "projects/restaurantly/accueil.jpg",
    shots: ["projects/restaurantly/accueil.jpg", "projects/restaurantly/menu.jpg"],
    note: { fr: "Modèle de site (template) présenté à titre de démonstration, non réalisé par l'agence.", en: "Website template shown as a demo, not built by the agency.", ar: "قالب موقع معروض كعرض توضيحي، وليس من إنجاز الوكالة." },
    text: {
      fr: ["Modèle de site restaurant · Démonstration", ["Menu en ligne", "Réservation de table", "Design responsive"]],
      en: ["Restaurant website template · Demo", ["Online menu", "Table booking", "Responsive design"]],
      ar: ["قالب موقع مطعم · عرض توضيحي", ["قائمة الطعام", "حجز الطاولات", "تصميم متجاوب"]],
    },
  },
  {
    id: "yuzu-bowl",
    name: "Yuzu Bowl",
    demo: true,
    link: "demos/yuzu-bowl/index.html",
    cover: "projects/yuzu-bowl/bowls.jpg",
    shots: ["projects/yuzu-bowl/bowls.jpg", "projects/yuzu-bowl/ramen.jpg"],
    note: {
      fr: "Démonstration d'application de commande, créée par l'agence : nom, plats et prix sont fictifs.",
      en: "Ordering app demo created by the agency: name, dishes and prices are fictional.",
      ar: "عرض توضيحي لتطبيق طلب طعام من إنجاز الوكالة: الاسم والأطباق والأسعار وهمية.",
    },
    text: {
      fr: ["Application de commande · Démonstration", ["Menu en ligne", "Panier", "Commande en ligne"]],
      en: ["Ordering app · Demo", ["Online menu", "Cart", "Online ordering"]],
      ar: ["تطبيق طلب طعام · عرض توضيحي", ["قائمة إلكترونية", "سلة المشتريات", "طلب إلكتروني"]],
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
    <p class="project__note">${(p.note && (p.note[lang] ?? p.note.fr)) || note}${p.link ? ` <a href="${p.link}" target="_blank" rel="noopener">Ouvrir la démo ↗</a>` : ""}</p>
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
