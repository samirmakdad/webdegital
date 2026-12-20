/*
  Maquettes affichées à droite de « Nos services » : une par service, dans l'ordre de services.items.
  Contenu d'exemple (restaurant, conversation, publicité...) : à adapter si besoin.
  Les logos viennent de cdn.simpleicons.org.
*/
const logo = (slug, color, name) =>
  `<span class="sv-logo"><img src="https://cdn.simpleicons.org/${slug}/${color}" alt="" width="18" height="18">${name}</span>`;
const logos = (...items) => `<div class="sv-logos sv-rise sv-d5">${items.join("")}</div>`;
const browser = (url, body, lock = false) =>
  `<div class="sv-browser sv-rise"><div class="sv-bar"><i></i><i></i><i></i><span>${lock ? '<svg class="sv-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>' : ""}${url}</span></div><div class="sv-page">${body}</div></div>`;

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
const site = spaSite() + logos(logo("react", "61DAFB", "React"), logo("wordpress", "ffffff", "WordPress"), logo("shopify", "95BF47", "Shopify"));

const msg = (me, text, time, d) =>
  `<div class="sv-msg ${me ? "sv-me" : ""} sv-rise sv-d${d}">${text}<small>${time}${me ? " ✓✓" : ""}</small></div>`;
const ai = `<div class="sv-phone sv-rise"><div class="sv-wa">
  <div class="sv-wa-head"><span><img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="" width="22" height="22"></span><div><b>Assistant de votre boutique</b><small>en ligne</small></div></div>
  <div class="sv-wa-body">${msg(1, "Salam, wach katwasslo l Rabat ?", "21:04", 1)}${msg(0, "Oui ! Livraison partout au Maroc en 24 à 48 h. Voulez-vous voir nos nouveautés ?", "21:04", 2)}${msg(1, "Oui, la taille M svp", "21:05", 3)}${msg(0, "Voici les articles disponibles en M. Je prépare votre commande ?", "21:05", 4)}<div class="sv-msg sv-typing sv-rise sv-d5"><i></i><i></i><i></i></div></div>
</div></div><p class="sv-note sv-rise sv-d5">Exemple de conversation : l'assistant répond à vos clients, jour et nuit</p>`;

const ads = `<div class="sv-post sv-rise">
  <div class="sv-post-head"><img src="https://cdn.simpleicons.org/instagram/E4405F" alt="" width="24" height="24"><div><b>votre.marque</b><small>Sponsorisé</small></div><span>···</span></div>
  <div class="sv-post-img sv-rise sv-d1"><small>NOUVELLE COLLECTION</small><strong>-20 %</strong>ce week-end seulement</div>
  <div class="sv-post-cta sv-rise sv-d2">Acheter <span>›</span></div>
  <div class="sv-post-foot"><b>1 248 J'aime</b> · exemple</div>
</div>` + logos(logo("meta", "0866FF", "Meta Ads"), logo("googleads", "FBBC04", "Google Ads"), logo("tiktok", "ffffff", "TikTok Ads"));

const result = (url, title, text, cls = "") =>
  `<div class="sv-result ${cls}"><small>${url}</small><b>${title}</b>${text}</div>`;
const google = ["4285F4G", "EA4335o", "FBBC05o", "4285F4g", "34A853l", "EA4335e"].map((c) => `<span style="color:#${c.slice(0, 6)}">${c[6]}</span>`).join("");
const seo = browser(
  "google.com/search?q=restaurant+casablanca",
  `<div class="sv-search"><span class="sv-google">${google}</span><span class="sv-query">restaurant casablanca</span></div>
  <div class="sv-results">${result("guide-resto.ma", "Les 10 meilleurs restaurants", "Notre sélection des adresses de la ville…")}${result("leport.ma", "Restaurant Le Port", "Poissons et fruits de mer face à la mer…")}${result("brasserie-centre.ma", "Brasserie du Centre", "Cuisine française au centre-ville…")}${result("riadlumen.com", "Riad Lumen · Restaurant marocain", "Cuisine marocaine au cœur de Casablanca. Réservez en ligne.", "sv-top")}</div>`
) + logos(logo("googlesearchconsole", "ffffff", "Search Console"), logo("googleanalytics", "E37400", "Google Analytics"));

const check = (title, text, d) =>
  `<div class="sv-check sv-rise sv-d${d}"><span class="sv-tick sv-d${d}">✓</span><div><b>${title}</b>${text}</div></div>`;
const security = browser(
  "https://riadlumen.com",
  `<div class="sv-status"><b>État du site</b><span>Tout est en ordre</span></div>
  ${check("Certificat SSL actif", "Connexion sécurisée https", 1)}${check("Sauvegarde", "Copie complète du site chaque jour", 2)}${check("Mises à jour", "Site et extensions à jour", 3)}${check("Protection", "Pare-feu contre les attaques", 4)}`,
  true
) + logos(logo("cloudflare", "F38020", "Cloudflare"), logo("letsencrypt", "ffffff", "Let's Encrypt"));

const order = (id, name, status, cls, d) =>
  `<div class="sv-row sv-rise sv-d${d}"><span>${id}</span><b>${name}</b><em class="${cls}">${status}</em></div>`;
const bars = [35, 55, 45, 80, 65, 95].map((h, i) => `<i class="sv-grow sv-d${Math.min(i + 1, 5)}" style="height:${h}%"></i>`).join("");
const app = browser(
  "app.votremarque.ma/commandes",
  `<div class="sv-app"><aside><b>Gestion</b><span class="on">Commandes</span><span>Clients</span><span>Stock</span><span>Factures</span></aside>
  <div><div class="sv-app-head"><b>Commandes du jour</b><span>+ Nouvelle</span></div><div class="sv-bars">${bars}</div>
  ${order("#1042", "Salma B.", "Livrée", "ok", 1)}${order("#1043", "Youssef A.", "En cours", "wait", 2)}${order("#1044", "Nadia K.", "Livrée", "ok", 3)}${order("#1045", "Omar T.", "Nouvelle", "new", 4)}<small>Données d'exemple</small></div></div>`
) + logos(logo("react", "61DAFB", "React"), logo("nodedotjs", "5FA04E", "Node.js"), logo("postgresql", "8fb6e8", "PostgreSQL"));

const product = (name, price, color, d) =>
  `<div class="sv-prod sv-rise sv-d${d}"><i style="background:${color}"></i><b>${name}</b>${price} DH</div>`;
const mobile = `<div class="sv-phone sv-rise"><div class="sv-mob">
  <div class="sv-notif"><b>Votre boutique</b>Votre commande est en route, livraison demain.</div>
  <div class="sv-mob-head"><b>Bonjour Salma</b><span>Panier · 2</span></div>
  <div class="sv-mob-search">Rechercher un produit</div>
  <div class="sv-prods">${product("Sneakers", 590, "#e8d5c4", 1)}${product("Sac en cuir", 450, "#c9d6c3", 2)}${product("Montre", 820, "#d3ddf9", 3)}${product("Lunettes", 260, "#f3d9a7", 4)}</div>
  <div class="sv-tabs"><span class="on">Accueil</span><span>Catégories</span><span>Commandes</span><span>Profil</span></div>
</div></div>` + logos(logo("android", "3DDC84", "Android"), logo("apple", "ffffff", "iPhone"), logo("flutter", "47C5FB", "Flutter"));

const item = (name, ref, qty, max, cls, label, d) =>
  `<div class="sv-item sv-rise sv-d${d}"><div><b>${name}</b>${ref}</div><span class="sv-qty"><i class="${cls}" style="width:${Math.round((qty / max) * 100)}%"></i></span><b>${qty}</b><em class="${cls}">${label}</em></div>`;
const stock = browser(
  "app.votremarque.ma/stock",
  `<div class="sv-stock"><div class="sv-kpis"><div class="sv-rise sv-d1"><small>Produits</small><b>1 240</b></div><div class="sv-rise sv-d2"><small>Entrées du jour</small><b>+86</b></div><div class="sv-rise sv-d3 alert"><small>Alertes</small><b>3</b></div></div>
  ${item("Huile d'olive 1 L", "REF 1042", 340, 400, "ok", "En stock", 2)}${item("Farine 25 kg", "REF 0871", 18, 400, "low", "Stock bas", 3)}${item("Sucre 1 kg", "REF 0315", 210, 400, "ok", "En stock", 4)}${item("Thé vert 500 g", "REF 0544", 6, 400, "low", "À commander", 5)}<small class="sv-ex">Données d'exemple</small></div>`
) + logos(logo("googlesheets", "34A853", "Export Sheets"), logo("whatsapp", "25D366", "Alertes WhatsApp"), logo("postgresql", "8fb6e8", "PostgreSQL"));

const present = (name, time, cls, label, d) =>
  `<div class="sv-pres sv-rise sv-d${d}"><b>${name}</b><span>${time}</span><em class="${cls}">${label}</em></div>`;
const attendance = `<div class="sv-kiosk sv-rise"><div class="sv-cam"><svg viewBox="0 0 120 140" aria-hidden="true"><path d="M20 4H6v14M100 4h14v14M20 136H6v-14M100 136h14v-14"></path><ellipse cx="60" cy="62" rx="28" ry="36"></ellipse><path d="M24 136c4-22 18-32 36-32s32 10 36 32"></path></svg><i></i></div>
  <div class="sv-ok sv-rise sv-d3"><b>Bonjour Salma</b>Arrivée enregistrée à 08:57</div>
  <div class="sv-list">${present("Youssef A.", "08:42", "ok", "À l'heure", 4)}${present("Nadia K.", "09:18", "late", "Retard", 5)}${present("Omar T.", "—", "out", "Absent", 5)}</div>
</div>` + logos(logo("fastapi", "009688", "FastAPI"), logo("react", "61DAFB", "React"), logo("postgresql", "8fb6e8", "PostgreSQL"));

export const SERVICE_VISUALS = [site, ai, ads, seo, security, app, mobile, stock, attendance].map((html) => `<div class="sv-wrap">${html}</div>`);
