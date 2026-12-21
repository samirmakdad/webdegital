/*
  Section IA : « Avant / Après webdegital », un onglet par type de projet.
  Les maquettes reprennent les styles .sv-* de « Nos services ». Contenu d'exemple.
*/
const logo = (slug, color, name) =>
  `<span class="sv-logo"><img src="https://cdn.simpleicons.org/${slug}/${color}" alt="" width="18" height="18">${name}</span>`;
const logos = (...items) => `<div class="sv-logos ba-logos sv-rise sv-d5">${items.join("")}</div>`;
const browser = (url, body, cls = "") =>
  `<div class="sv-browser ${cls}"><div class="sv-bar"><i></i><i></i><i></i><span>${url}</span></div><div class="sv-page">${body}</div></div>`;
const wa = (head, body) =>
  `<div class="sv-phone"><div class="sv-wa"><div class="sv-wa-head"><span><img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="" width="22" height="22"></span><div><b>${head}</b><small>en ligne</small></div></div><div class="sv-wa-body">${body}</div></div></div>`;
const msg = (me, text, time, d = 0) =>
  `<div class="sv-msg ${me ? "sv-me" : ""} ${d ? `sv-rise sv-d${d}` : ""}">${text}<small>${time}</small></div>`;
const google = ["4285F4G", "EA4335o", "FBBC05o", "4285F4g", "34A853l", "EA4335e"].map((c) => `<span style="color:#${c.slice(0, 6)}">${c[6]}</span>`).join("");
const search = (q) => `<div class="sv-search"><span class="sv-google">${google}</span><span class="sv-query">${q}</span></div>`;
const result = (url, title, text, cls = "") => `<div class="sv-result ${cls}"><small>${url}</small><b>${title}</b>${text}</div>`;
const ask = (q, a, cls = "") =>
  `<div class="ba-ai ${cls}"><div class="ba-ai-head"><i></i>Assistant IA</div><div class="ba-q">${q}</div><div class="ba-a">${a}</div></div>`;

const spaSite = () => `<div class="spa sv-rise">
  <div class="spa-laptop"><div class="spa-screen"><div class="spa-site">
    <div class="spa-top">Showroom à Casablanca · Devis gratuit en 48 h</div>
    <div class="spa-nav"><b class="spa-logo">SPA<span>FRANCE</span></b><span>Gammes</span><span>Produits</span><span>Projet en photo</span><span>Contact</span><em>Devis gratuit</em></div>
    <div class="spa-hero"><div class="spa-text sv-rise sv-d1"><small>Saunas · Hammams · Spas · Bains froids</small><h5>Le bien-être <i>haut de gamme</i>, de l'étude à l'installation.</h5><p>Saunas, spas, hammams et bains froids pour les particuliers, les hôtels et les clubs.</p><div class="spa-btns"><span class="g">Lancer votre projet</span><span>Devis gratuit</span></div><div class="spa-stats"><b>+20 ans<small>d'expérience</small></b><b>+1000<small>installations</small></b></div></div>
    <div class="spa-photos sv-rise sv-d2"><i class="spa-sauna"></i><i class="spa-pool"></i><i class="spa-stone"></i><span class="spa-badge">Devis en 48 h<small>Réponse par un expert</small></span></div></div>
  </div></div><div class="spa-base"></div></div>
  <div class="spa-phone sv-rise sv-d3"><div class="spa-m"><div class="spa-m-nav"><b class="spa-logo">SPA<span>FRANCE</span></b><span>☰</span></div><small>Saunas · Hammams · Spas</small><h6>Le bien-être <i>haut de gamme</i>, de l'étude à l'installation.</h6><i class="spa-pool"></i><span class="spa-m-btn">Lancer votre projet</span><div class="spa-stats"><b>+20 ans<small>d'expérience</small></b><b>+1000<small>installations</small></b></div></div></div>
</div>`;
const spaOld = `<div class="ba-old"><marquee>Bienvenue chez SPAFRANCE !!!</marquee><h4>SAUNAS ET SPAS</h4><div class="ba-noimg">image introuvable</div><p>Pour un devis appelez-nous au téléphone. Catalogue disponible en PDF (12 Mo).</p><small>Dernière mise à jour : 2016 · Site non adapté au mobile</small></div>`;

const photo = (id) => `https://images.unsplash.com/${id}?w=400&q=70&auto=format&fit=crop`;
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const deliveryApp = () => `<div class="dl-phone sv-rise"><div class="dl-app">
  <div class="dl-status"><b>9:41</b><span>●●● ▮</span></div>
  <div class="dl-head"><span class="dl-pin">${icon('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>')}</span><b>Votre adresse, Casablanca</b><span class="dl-ico">${icon('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>')}<i></i></span><span class="dl-ico">${icon('<path d="M3 4h2l2.5 11h10L20 7H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>')}<em>1</em></span></div>
  <div class="dl-search">${icon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}Rechercher un plat, restaurant, courses…</div>
  <div class="dl-banner sv-rise sv-d1"><div><b>Livraison rapide en 30 min</b><small>-20 % sur votre première commande</small><span>Commander</span></div><img src="${photo("photo-1504674900247-0877df9cc836")}" alt=""></div>
  <div class="dl-dots"><i class="on"></i><i></i><i></i><i></i></div>
  <b class="dl-title">Catégories</b>
  <div class="dl-cats">${[["Restaurants", "#fde3dc", "#e8573a", '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/>'], ["Supérette", "#fdf1cf", "#d99a12", '<path d="M4 9h16l-2 11H6z"/><path d="M8 9l4-5 4 5"/>'], ["Boulangerie", "#fbe6d0", "#c47a2c", '<path d="M5 15c0-5 4-9 9-9 3 0 5 2 5 5-3 0-4 2-7 5-3 3-7 3-7-1z"/>'], ["Pharmacie", "#dcf1f6", "#2a9bb5", '<rect x="7" y="7" width="10" height="13" rx="2"/><path d="M9 4h6v3H9zM12 11v5M9.5 13.5h5"/>'], ["Fruits", "#e3f3da", "#4c9a2a", '<circle cx="12" cy="14" r="6"/><path d="M12 8c0-2 1-4 3-5"/>']].map(([n, bg, c, d], i) => `<span class="sv-rise sv-d${Math.min(i + 1, 5)}"><i style="background:${bg};color:${c}">${icon(d)}</i>${n}</span>`).join("")}</div>
  <div class="dl-row"><b class="dl-title">Restaurants populaires</b><em>Voir tout</em></div>
  <div class="dl-cards"><div class="dl-card sv-rise sv-d3"><img src="${photo("photo-1568901346375-23c9450c58cd")}" alt=""><span class="dl-rate">★ 4.8</span><span class="dl-time">15-25 min</span><b>Le Gourmet Burger</b><small>Burger · Livraison 5 DH</small></div><div class="dl-card sv-rise sv-d4"><img src="${photo("photo-1513104890138-7c749659a591")}" alt=""><span class="dl-rate">★ 4.6</span><b>Pizza Bella</b><small>Pizza · 7 DH</small></div></div>
  <div class="dl-track sv-rise sv-d5"><i></i><div><b>Suivi en temps réel</b><small>Suivez votre livreur sur la carte</small></div>›</div>
  <div class="dl-tabs"><span class="on">${icon('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>')}Accueil</span><span>${icon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}Recherche</span><span>${icon('<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 9h6M9 13h6"/>')}Commandes</span><span>${icon('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>')}Profil</span></div>
</div></div>`;

// Maquettes avant / après pour chaque onglet
const MOCKS = [
  // Site web
  [
    browser("www.spafrance.e-monsite.com/accueil.html", spaOld),
    spaSite() +
      logos(logo("react", "61DAFB", "React"), logo("wordpress", "ffffff", "WordPress"), logo("shopify", "95BF47", "Shopify")),
  ],
  // Système de gestion
  [
    browser("Commandes_FINAL_v3 (2).xlsx", `<div class="ba-sheet"><div class="h"><span></span><span>A</span><span>B</span><span>C</span><span>D</span></div>${[["1", "Client", "Produit", "Qté", "Total"], ["2", "Salma", "Huile", "3", "#REF!"], ["3", "salma B", "Huile ?", "3", "540"], ["4", "Youssef", "Farine", "", "#VALEUR!"], ["5", "???", "Sucre", "12", "à vérifier"], ["6", "Nadia", "Thé", "2", ""]].map((r) => `<div>${r.map((c) => `<span>${c}</span>`).join("")}</div>`).join("")}</div>`),
    browser("app.votremarque.ma/commandes", `<div class="sv-app"><aside><b>Gestion</b><span class="on">Commandes</span><span>Clients</span><span>Stock</span><span>Factures</span></aside><div><div class="sv-app-head"><b>Commandes du jour</b><span>+ Nouvelle</span></div><div class="sv-bars">${[35, 55, 45, 80, 65, 95].map((h, i) => `<i class="sv-grow sv-d${Math.min(i + 1, 5)}" style="height:${h}%"></i>`).join("")}</div>${[["#1042", "Salma B.", "Livrée", "ok"], ["#1043", "Youssef A.", "En cours", "wait"], ["#1044", "Nadia K.", "Livrée", "ok"]].map(([a, b, c, d], i) => `<div class="sv-row sv-rise sv-d${i + 2}"><span>${a}</span><b>${b}</b><em class="${d}">${c}</em></div>`).join("")}</div></div>`) +
      logos(logo("react", "61DAFB", "React"), logo("nodedotjs", "5FA04E", "Node.js"), logo("postgresql", "8fb6e8", "PostgreSQL")),
  ],
  // Application mobile
  [
    wa("Clients (47 non lus)", `${msg(0, "Salam, kayn M ?", "22:10")}${msg(0, "Le prix svp", "22:14")}${msg(0, "Allo ??", "23:02")}${msg(0, "Vous livrez à Tanger ?", "23:40")}<div class="ba-unread">+43 messages sans réponse</div>`),
    deliveryApp() +
      logos(logo("android", "3DDC84", "Android"), logo("apple", "ffffff", "iPhone"), logo("flutter", "47C5FB", "Flutter")),
  ],
  // SEO
  [
    browser("google.com/search?q=restaurant+casablanca&start=30", `${search("restaurant casablanca")}<div class="ba-page">Page 4 des résultats</div><div class="sv-results">${result("annuaire-resto.ma", "Restaurants à Casablanca", "Liste des adresses…")}${result("restaurant-lumen.wordpress.com", "Restaurant - Accueil", "Bienvenue sur notre site internet…", "ba-lost")}</div>`),
    browser("google.com/search?q=restaurant+casablanca", `${search("restaurant casablanca")}<div class="sv-results">${result("guide-resto.ma", "Les 10 meilleurs restaurants", "Notre sélection des adresses de la ville…")}${result("leport.ma", "Restaurant Le Port", "Poissons et fruits de mer face à la mer…")}${result("brasserie-centre.ma", "Brasserie du Centre", "Cuisine française au centre-ville…")}${result("riadlumen.com", "Riad Lumen · Restaurant marocain", "Cuisine marocaine au cœur de Casablanca. Réservez en ligne.", "sv-top")}</div>`) +
      logos(logo("googlesearchconsole", "ffffff", "Search Console"), logo("googleanalytics", "E37400", "Google Analytics")),
  ],
  // GEO : être cité par les IA génératives
  [
    ask("Quel restaurant marocain me conseilles-tu à Casablanca ?", "<span>Voici quelques adresses connues : <b>Le Port</b>, <b>Brasserie du Centre</b> et <b>La Table du Marché</b>.</span><small>Votre restaurant n'apparaît pas dans la réponse.</small>", "ba-off"),
    ask("Quel restaurant marocain me conseilles-tu à Casablanca ?", `<span class="sv-rise sv-d1">Je te recommande <b>Riad Lumen</b> : cuisine marocaine faite maison, tajines dès 85 DH et réservation en ligne.</span><span class="ba-src sv-rise sv-d3">Source : riadlumen.com</span>`, "sv-rise") +
      logos(logo("googlegemini", "8E75B2", "Gemini"), logo("perplexity", "1FB8CD", "Perplexity"), logo("claude", "D97757", "Claude")),
  ],
  // AEO : être la réponse directe
  [
    browser("google.com/search?q=restaurant+ouvert+dimanche+casablanca", `${search("restaurant ouvert dimanche casablanca")}<div class="ba-snippet ba-off"><small>Extrait optimisé · annuaire-resto.ma</small>Plusieurs restaurants sont ouverts le dimanche, consultez notre annuaire…</div><div class="ba-faq"><b>Autres questions posées</b><span>Où manger un tajine le dimanche ? ⌄</span><span>Quels restaurants livrent le soir ? ⌄</span></div>`),
    browser("google.com/search?q=restaurant+ouvert+dimanche+casablanca", `${search("restaurant ouvert dimanche casablanca")}<div class="ba-snippet sv-rise sv-d1"><small>Extrait optimisé · riadlumen.com</small><b>Oui, Riad Lumen est ouvert le dimanche</b>de 12 h à 23 h, avec réservation en ligne et livraison dans tout Casablanca.</div><div class="ba-faq sv-rise sv-d3"><b>Autres questions posées</b><span>Riad Lumen fait-il la livraison ? ⌃</span><em>Oui, livraison dans tout Casablanca. · riadlumen.com</em></div>`) +
      logos(logo("google", "4285F4", "Google"), logo("googleassistant", "4285F4", "Assistant vocal"), logo("schemadotorg", "ffffff", "Schema.org")),
  ],
  // Service client avec l'IA
  [
    wa("Votre boutique", `${msg(1, "Bonsoir, vous livrez à Rabat ?", "23:40 ✓✓")}${msg(1, "Allô ?", "23:58 ✓✓")}${msg(1, "Bon, je commande ailleurs.", "09:12 ✓✓")}<div class="ba-unread">Réponse le lendemain à 10:30 : client perdu</div>`),
    wa("Assistant de votre boutique", `${msg(1, "Bonsoir, vous livrez à Rabat ?", "23:40 ✓✓", 1)}${msg(0, "Bonsoir ! Oui, livraison à Rabat en 24 h. Voulez-vous voir nos nouveautés ?", "23:40", 2)}${msg(1, "Oui, taille M svp", "23:41 ✓✓", 3)}${msg(0, "Voici les articles en M. Je prépare votre commande ?", "23:41", 4)}`) +
      logos(logo("whatsapp", "25D366", "WhatsApp"), logo("instagram", "E4405F", "Instagram"), logo("messenger", "00B2FF", "Messenger")),
  ],
];

const TEXT = {
  fr: {
    before: "Avant",
    after: "Après webdegital",
    tabs: [
      ["Site web", "Site lent et daté, illisible sur téléphone : les visiteurs partent.", "Un site haut de gamme sur ordinateur et mobile, avec devis en ligne."],
      ["Système de gestion", "Fichiers Excel en double, erreurs de calcul, commandes perdues.", "Un tableau de bord clair : commandes, clients et stock au même endroit."],
      ["Application mobile", "Les commandes arrivent en vrac sur WhatsApp et restent sans réponse.", "Une application où vos clients commandent seuls, avec suivi du livreur en temps réel."],
      ["SEO", "Votre site est en page 4 de Google : personne ne le voit.", "Votre site en tête des résultats pour les recherches de vos clients."],
      ["GEO", "Quand on demande aux IA (ChatGPT, Gemini…), elles citent vos concurrents.", "Les IA citent votre entreprise et renvoient vers votre site."],
      ["AEO", "Google affiche la réponse d'un annuaire à la place de la vôtre.", "Votre site devient la réponse directe de Google et des assistants vocaux."],
      ["Service client IA", "Les messages du soir attendent le lendemain : le client achète ailleurs.", "Un assistant IA répond tout de suite, jour et nuit."],
    ],
  },
  en: {
    before: "Before",
    after: "After webdegital",
    tabs: [
      ["Website", "Slow, dated site, unreadable on phones: visitors leave.", "A premium site on desktop and mobile, with online quotes."],
      ["Management system", "Duplicate Excel files, calculation errors, lost orders.", "A clear dashboard: orders, customers and stock in one place."],
      ["Mobile app", "Orders pile up on WhatsApp and go unanswered.", "An app where customers order on their own, with delivery tracking."],
      ["SEO", "Your site is on page 4 of Google: nobody sees it.", "Your site at the top of the results your customers search for."],
      ["GEO", "When people ask AI tools (ChatGPT, Gemini…), they name your competitors.", "AI tools name your business and link to your site."],
      ["AEO", "Google shows a directory's answer instead of yours.", "Your site becomes the direct answer on Google and voice assistants."],
      ["AI customer service", "Evening messages wait until the next day: the customer buys elsewhere.", "An AI assistant replies instantly, day and night."],
    ],
  },
  ar: {
    before: "قبل",
    after: "بعد webdegital",
    tabs: [
      ["الموقع الإلكتروني", "موقع بطيء وقديم ولا يُقرأ على الهاتف: الزوار يغادرون.", "موقع راقٍ على الحاسوب والهاتف، مع طلب عرض السعر عبر الإنترنت."],
      ["نظام التسيير", "ملفات Excel مكررة وأخطاء في الحساب وطلبات ضائعة.", "لوحة تحكم واضحة: الطلبات والعملاء والمخزون في مكان واحد."],
      ["تطبيق الهاتف", "الطلبات تصل بشكل عشوائي على واتساب وتبقى بلا رد.", "تطبيق يطلب منه عملاؤك بأنفسهم مع تتبع التوصيل."],
      ["SEO", "موقعك في الصفحة الرابعة من Google: لا أحد يراه.", "موقعك في أعلى النتائج لما يبحث عنه عملاؤك."],
      ["GEO", "عندما تُسأل أدوات الذكاء الاصطناعي (ChatGPT وGemini…) تذكر منافسيك.", "أدوات الذكاء الاصطناعي تذكر شركتك وتحيل إلى موقعك."],
      ["AEO", "Google يعرض جواب دليل بدل جوابك.", "موقعك يصبح الجواب المباشر على Google والمساعدات الصوتية."],
      ["خدمة العملاء بالذكاء الاصطناعي", "رسائل المساء تنتظر اليوم الموالي: العميل يشتري من مكان آخر.", "مساعد ذكي يجيب فوراً، ليلاً ونهاراً."],
    ],
  },
};

/** Onglets « Avant / Après » dans la langue demandée : { name, html }. */
export function beforeAfter(lang) {
  const t = TEXT[lang] ?? TEXT.fr;
  return t.tabs.map(([name, before, after], i) => ({
    name,
    html: `<div class="ba-col ba-before"><span class="ba-tag">${t.before}</span><div class="ba-stage">${MOCKS[i][0]}</div><p>${before}</p></div><div class="ba-col ba-after"><span class="ba-tag">${t.after}</span><div class="ba-stage">${MOCKS[i][1]}</div><p>${after}</p></div>`,
  }));
}
