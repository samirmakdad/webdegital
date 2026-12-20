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

const site = browser(
  "darzitoun.ma",
  `<div class="sv-nav"><b>Dar Zitoun</b><span>Menu</span><span>Réserver</span><span>Contact</span></div>
  <div class="sv-hero sv-rise sv-d1"><strong>Cuisine marocaine<br>au cœur de Casablanca</strong><em>Réserver une table</em></div>
  <div class="sv-dishes"><div class="sv-rise sv-d2"><b>Tajines</b>dès 85 DH</div><div class="sv-rise sv-d3"><b>Couscous</b>le vendredi</div><div class="sv-rise sv-d4"><b>Pâtisseries</b>maison</div></div>`
) + logos(logo("react", "61DAFB", "React"), logo("wordpress", "ffffff", "WordPress"), logo("shopify", "95BF47", "Shopify"));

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
  <div class="sv-results">${result("guide-resto.ma", "Les 10 meilleurs restaurants", "Notre sélection des adresses de la ville…")}${result("leport.ma", "Restaurant Le Port", "Poissons et fruits de mer face à la mer…")}${result("brasserie-centre.ma", "Brasserie du Centre", "Cuisine française au centre-ville…")}${result("darzitoun.ma", "Dar Zitoun · Restaurant marocain", "Cuisine marocaine au cœur de Casablanca. Réservez en ligne.", "sv-top")}</div>`
) + logos(logo("googlesearchconsole", "ffffff", "Search Console"), logo("googleanalytics", "E37400", "Google Analytics"));

const check = (title, text, d) =>
  `<div class="sv-check sv-rise sv-d${d}"><span class="sv-tick sv-d${d}">✓</span><div><b>${title}</b>${text}</div></div>`;
const security = browser(
  "https://darzitoun.ma",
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

export const SERVICE_VISUALS = [site, ai, ads, seo, security, app].map((html) => `<div class="sv-wrap">${html}</div>`);
