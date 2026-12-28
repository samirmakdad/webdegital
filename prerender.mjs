/*
  Après « vite build » :
  1. écrit le contenu de l'accueil dans dist/index.html (français), en.html et ar.html,
     pour les moteurs de recherche et les assistants IA qui n'exécutent pas JavaScript ;
  2. crée une page par service (textes : src/data/pages.js) ;
  3. écrit le sitemap.
  React reprend ensuite l'accueil dans le navigateur.
*/
import { readFile, readdir, rm, writeFile } from "node:fs/promises";
import { build } from "vite";
import { esc, servicePage } from "./service-page.mjs";
import { shrinkPng } from "./shrink-png.mjs";
import { iconLinks, svgLink, writeIcons } from "./icons.mjs";

const SITE = "https://webdegital.com/";
const out = "node_modules/.prerender";
await build({ logLevel: "warn", build: { ssr: "src/prerender-entry.jsx", outDir: out, emptyOutDir: true, copyPublicDir: false } });

// Fonctions du navigateur appelées dès le chargement des modules.
globalThis.addEventListener ??= () => {};
globalThis.document ??= { querySelectorAll: () => [], getElementById: () => null };
globalThis.innerHeight ??= 0;

const { render, faq, pages, homeMeta } = await import(new URL(`./${out}/prerender-entry.js`, import.meta.url));

// Logos à la taille affichée (écrans à haute densité compris)
const built = await readdir("dist/assets");
for (const f of built.filter((f) => /^logo-.*\.png$/.test(f))) await shrinkPng(`dist/assets/${f}`, 360);
for (const f of await readdir("dist/clients")) if (f.endsWith(".png")) await shrinkPng(`dist/clients/${f}`, 270);

// Polices du premier écran, demandées avant la feuille de style
const preload = (...names) => names.map((name) => {
  const file = built.find((f) => f.startsWith(name));
  if (!file) throw new Error(`police ${name} introuvable`);
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`;
}).join("\n    ");
const latin = preload("bricolage-grotesque-latin-opsz", "hanken-grotesk-latin-wght");

await writeIcons("dist");
const swap = (html, from, to) => {
  if (!(from instanceof RegExp ? from.test(html) : html.includes(from))) throw new Error(`dist/index.html : ${from} introuvable`);
  return html.replace(from, () => to);
};
const base = swap(await readFile("dist/index.html", "utf8"), svgLink, iconLinks);
const address = { fr: SITE, en: `${SITE}en`, ar: `${SITE}ar` };
const alternates = [...Object.entries(address), ["x-default", SITE]].map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}" />`).join("\n    ");

const homes = {};
for (const lang of ["fr", "en", "ar"]) {
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq[lang].items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };
  let html = swap(base, "</head>", `  ${lang === "ar" ? preload("alexandria-arabic-wght") : latin}\n    ${alternates}\n    <script type="application/ld+json">${JSON.stringify(faqPage)}</script>\n  </head>`);
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(lang)}</div>`);
  if (lang !== "fr") {
    const { title, description } = homeMeta[lang];
    html = swap(html, '<html lang="fr">', `<html lang="${lang}"${lang === "ar" ? ' dir="rtl"' : ""}>`);
    html = swap(html, /<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
    html = swap(html, /<meta name="description".*?>/, `<meta name="description" content="${esc(description)}" />`);
    html = swap(html, /<link rel="canonical".*?>/, `<link rel="canonical" href="${address[lang]}" />`);
    html = swap(html, /<meta property="og:url".*?>/, `<meta property="og:url" content="${address[lang]}" />`);
    html = swap(html, /<meta property="og:title".*?>/, `<meta property="og:title" content="${esc(title)}" />`);
    html = swap(html, /<meta property="og:description".*?>/, `<meta property="og:description" content="${esc(description)}" />`);
  }
  homes[lang] = html;
  await writeFile(`dist/${lang === "fr" ? "index" : lang}.html`, html);
}

const find = (pattern) => homes.fr.match(pattern)?.[1] ?? (() => { throw new Error(`${pattern} introuvable`); })();
const assets = {
  preload: latin,
  stylesheet: find(/<link rel="stylesheet"[^>]*href="([^"]+)"/),
  logo: find(/src="([^"]*\/logo-(?!light)[^"]+\.png)"/),
  logoLight: find(/src="([^"]*\/logo-light[^"]*\.png)"/),
};
for (const page of pages) await writeFile(`dist/${page.slug}.html`, swap(servicePage(page, pages, assets), svgLink, iconLinks));

const urls = [...Object.values(address), ...pages.map((p) => SITE + p.slug)];
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);

// llms.txt : la liste des pages, pour les assistants IA
const llms = await readFile("dist/llms.txt", "utf8");
const links = [
  `- [Accueil](${SITE}) : présentation, services, réalisations et contact`,
  `- [English](${address.en}) : ${homeMeta.en.description}`,
  `- [العربية](${address.ar}) : ${homeMeta.ar.description}`,
  ...pages.map((p) => `- [${p.nav}](${SITE}${p.slug}) : ${p.description}`),
];
await writeFile("dist/llms.txt", swap(llms, "## Contact", `## Pages\n${links.join("\n")}\n\n## Contact`));
await rm(out, { recursive: true, force: true });
console.log(`${urls.length} pages écrites dans dist/`);
process.exit(0);
