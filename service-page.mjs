/* Modèle HTML des pages de services (textes : src/data/pages.js). */
const SITE = "https://webdegital.com/";
export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const css = `
.sp-visual{background:#12203f;border-radius:24px;padding:clamp(1.5rem,4vw,3.5rem) clamp(.75rem,4vw,3rem);color:#fff}
.sp-sec p+p{margin-top:.9rem}
.sp-nav{display:flex;gap:1.6rem}.sp-nav a{text-decoration:none;font-weight:550}.sp-nav a:hover{text-decoration:underline;text-underline-offset:.4em}
.sp-top{padding-block:clamp(2rem,5vw,4rem) clamp(2.5rem,6vw,5rem)}
.sp-crumb{font-size:.95rem;color:var(--slate);margin-bottom:1.5rem}
.sp h1{font-size:clamp(2.4rem,6vw,5rem);line-height:1;max-width:15em}
.sp .actions{margin-top:2rem}
.sp-img{margin:0 auto clamp(2rem,5vw,4rem)}.sp-img>img{width:100%;border-radius:24px;border:1px solid #dfe6fb}.sp-img figcaption{margin-top:.7rem;font-size:.95rem;color:var(--slate)}
.sp-sec{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:1.2rem clamp(2rem,6vw,6rem);padding-block:clamp(2rem,4vw,3.5rem);border-top:2px solid var(--blue-pale)}
.sp-sec h2{font-size:clamp(1.6rem,2.8vw,2.4rem);line-height:1.1}.sp-sec p{max-width:62ch}
.sp-sec ul{margin-top:1.2rem;display:grid;gap:.6rem}.sp-sec li{padding-inline-start:1.5rem;position:relative}
.sp-sec li::before{content:"";position:absolute;inset-inline-start:0;top:.55em;width:.6rem;height:.6rem;border-radius:50%;background:var(--blue)}
.sp-more{background:var(--blue-pale);padding-block:clamp(2.5rem,5vw,4rem)}.sp-more h2{font-size:clamp(1.6rem,2.8vw,2.4rem)}
.sp-more ul{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:1.5rem}.sp-more a{display:block;padding:.7rem 1.2rem;border-radius:999px;background:#fff;text-decoration:none;font-weight:600}.sp-more a:hover{background:var(--navy);color:#fff}
.sp-foot{padding-bottom:2.5rem}.sp-foot .footer__row{border:0}
@media(max-width:860px){.sp-nav{display:none}.sp-sec{grid-template-columns:minmax(0,1fr)}}
`;

export function servicePage(p, all, { preload, stylesheet, logo, logoLight }) {
  const url = SITE + p.slug;
  const wa = `https://wa.me/212638711276?text=${encodeURIComponent(`Bonjour webdegital, je souhaite un devis : ${p.nav}.`)}`;
  const actions = `<div class="actions"><a class="btn btn--navy" href="/#contact">Demander un devis gratuit</a><a class="btn btn--line" href="${esc(wa)}" target="_blank" rel="noreferrer">Discuter sur WhatsApp</a></div>`;
  const image = SITE + (p.image ? p.image[0] : "ia-agence.webp");
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: p.h1, description: p.description, url, areaServed: ["Maroc", "France"], provider: { "@id": `${SITE}#org`, "@type": "Organization", name: "webdegital", url: SITE } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: SITE }, { "@type": "ListItem", position: 2, name: p.nav, item: url }] },
      { "@type": "FAQPage", mainEntity: p.faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ],
  };
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <meta name="theme-color" content="#12203F" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="webdegital" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    ${preload}
    <link rel="stylesheet" href="${stylesheet}" />
    <style>${css}</style>
    ${json(data)}
  </head>
  <body class="sp">
    <header class="header"><div class="wrap header__bar">
      <a href="/" class="header__logo"><img src="${logo}" alt="webdegital, accueil" width="518" height="194" /></a>
      <nav class="sp-nav" aria-label="Menu"><a href="/#services">Services</a><a href="/#processus">Processus</a><a href="/#realisations">Réalisations</a></nav>
      <a href="/#contact" class="btn btn--navy header__cta">Demander un devis</a>
    </div></header>
    <main>
      <div class="wrap">
        <div class="sp-top">
          <p class="sp-crumb"><a href="/">Accueil</a> / ${esc(p.nav)}</p>
          <h1>${esc(p.h1)}</h1>
          <p class="lead">${esc(p.lead)}</p>
          ${actions}
        </div>
        ${p.image ? `<figure class="sp-img"><img src="/${p.image[0]}" alt="${esc(p.image[1])}" /><figcaption>${esc(p.image[1])}</figcaption></figure>` : ""}
        ${p.visual ? `<figure class="sp-img"><div class="svc-visual sp-visual" role="img" aria-label="${esc(p.visual[1])}">${p.visual[0]}</div><figcaption>${esc(p.visual[1])}</figcaption></figure>` : ""}
        ${p.sections.map(([h, texts, list]) => `<section class="sp-sec"><h2>${esc(h)}</h2><div>${texts.map((t) => `<p>${esc(t)}</p>`).join("")}${list ? `<ul>${list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}</div></section>`).join("\n        ")}
        <section class="sp-sec faq"><h2>Questions fréquentes</h2><div>${p.faq.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div></section>
        <section class="sp-sec"><h2>Parlons de votre projet</h2><div><p>Décrivez votre besoin en quelques lignes. Le devis est gratuit.</p>${actions}</div></section>
      </div>
      <nav class="sp-more" aria-labelledby="sp-more"><div class="wrap"><h2 id="sp-more">Nos autres services</h2><ul>${all.filter((o) => o !== p).map((o) => `<li><a href="/${o.slug}">${esc(o.nav)}</a></li>`).join("")}</ul></div></nav>
    </main>
    <footer class="footer sp-foot"><div class="wrap footer__row">
      <img src="${logoLight}" alt="webdegital" width="518" height="194" loading="lazy" />
      <p>Agence web et IA à Casablanca. contact@webdegital.com · +212 638-711276</p>
      <a href="/">Retour à l'accueil</a>
    </div></footer>
  </body>
</html>
`;
}
