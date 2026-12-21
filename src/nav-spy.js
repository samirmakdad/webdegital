/*
  Menu : met en évidence la section visible à l'écran (classe « is-active » sur le lien).
*/
const IDS = ["services", "processus", "ia", "realisations", "contact"];

function update() {
  let current = "";
  const line = innerHeight * 0.35;
  for (const id of IDS) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= line) current = id;
  }
  document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
}

addEventListener("scroll", update, { passive: true });
addEventListener("load", update);
setTimeout(update, 1500);
