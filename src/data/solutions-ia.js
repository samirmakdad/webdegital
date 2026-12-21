/*
  Section « Nos solutions IA » : exemples d'interfaces IA réalisées par webdegital.
  Images dans public/ (ia-*.webp).
*/
const T = {
  fr: { t: "Nos solutions IA en action", s: "Des exemples concrets d’interfaces que nous mettons en place pour les entreprises.", open: "Agrandir", close: "Fermer", items: [
    ["ia-assistant", "Assistant IA 24h/24", "Répond à vos clients sur votre site et WhatsApp, jour et nuit."],
    ["ia-entreprise", "IA entraînée sur vos données", "Documents, emails, fichiers Excel et CRM réunis dans un seul moteur IA."],
    ["ia-integration", "Intégration IA dans vos systèmes", "Site web, CRM, WhatsApp et emails connectés en temps réel."],
    ["ia-agence", "Tableau de bord de pilotage", "Suivez vos projets, vos automatisations et l’activité de votre IA."] ] },
  en: { t: "Our AI solutions in action", s: "Real examples of interfaces we build for businesses.", open: "Enlarge", close: "Close", items: [
    ["ia-assistant", "24/7 AI assistant", "Answers your customers on your website and WhatsApp, day and night."],
    ["ia-entreprise", "AI trained on your data", "Documents, emails, Excel files and CRM in a single AI engine."],
    ["ia-integration", "AI integrated into your systems", "Website, CRM, WhatsApp and emails connected in real time."],
    ["ia-agence", "Control dashboard", "Track your projects, automations and AI activity."] ] },
  ar: { t: "حلولنا في الذكاء الاصطناعي", s: "أمثلة ملموسة لواجهات ننجزها للشركات.", open: "تكبير", close: "إغلاق", items: [
    ["ia-assistant", "مساعد ذكي 24/24", "يجيب عملاءك على موقعك وواتساب ليلاً ونهاراً."],
    ["ia-entreprise", "ذكاء اصطناعي مدرَّب على بياناتك", "الوثائق والرسائل وملفات Excel ونظام CRM في محرك واحد."],
    ["ia-integration", "دمج الذكاء الاصطناعي في أنظمتك", "الموقع وCRM وواتساب والبريد مترابطة في الوقت الحقيقي."],
    ["ia-agence", "لوحة قيادة", "تابع مشاريعك وأتمتتك ونشاط الذكاء الاصطناعي."] ] },
};
function html(lang) {
  const d = T[lang] ?? T.fr;
  const cards = d.items.map(([img, t, s]) => `<li><button type="button" class="si__card" data-si="${img}">
  <span class="si__img"><img src="${img}.webp" alt="${t}" loading="lazy" width="1600" height="1000"><em>${d.open} ⤢</em></span>
  <span class="si__body"><b>${t}</b><small>${s}</small></span></button></li>`).join("");
  return `<div class="si__head"><h2>${d.t}</h2><p>${d.s}</p></div><ul class="si__grid">${cards}</ul>
<dialog class="si__dialog"><button type="button" class="si__close" data-si-close>${d.close} ✕</button><img alt=""></dialog>`;
}
function click(e) {
  const root = e.currentTarget, dlg = root.querySelector(".si__dialog");
  const card = e.target.closest("[data-si]");
  if (card) { const im = dlg.querySelector("img"); im.src = card.dataset.si + ".webp"; im.alt = card.querySelector("b").textContent; return dlg.showModal(); }
  if (e.target.closest("[data-si-close]") || e.target === dlg) dlg.close();
}
export { html as solutionsHtml, click as onSolutionsClick };
