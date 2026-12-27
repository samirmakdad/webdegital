/*
  Après « vite build » : écrit le contenu français de la page dans dist/index.html,
  pour les moteurs de recherche et les assistants IA qui n'exécutent pas JavaScript.
  React reprend ensuite la page dans le navigateur. Rien à modifier ici : les textes
  viennent de src/.
*/
import { readFile, rm, writeFile } from "node:fs/promises";
import { build } from "vite";

const out = "node_modules/.prerender";
await build({ logLevel: "warn", build: { ssr: "src/prerender-entry.jsx", outDir: out, emptyOutDir: true, copyPublicDir: false } });

// Fonctions du navigateur appelées dès le chargement des modules.
globalThis.addEventListener ??= () => {};
globalThis.document ??= { querySelectorAll: () => [], getElementById: () => null };
globalThis.innerHeight ??= 0;

const { render, faq } = await import(new URL(`./${out}/prerender-entry.js`, import.meta.url));

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.fr.items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};

let html = await readFile("dist/index.html", "utf8");
const empty = '<div id="root"></div>';
if (!html.includes(empty)) throw new Error("dist/index.html : <div id=\"root\"> introuvable");
html = html.replace("</head>", () => `<script type="application/ld+json">${JSON.stringify(faqPage)}</script>\n  </head>`);
html = html.replace(empty, () => `<div id="root">${render()}</div>`);
await writeFile("dist/index.html", html);
await rm(out, { recursive: true, force: true });
console.log("Contenu écrit dans dist/index.html");
process.exit(0);
