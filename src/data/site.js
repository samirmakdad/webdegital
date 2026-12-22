export const SITE = {
  phone: "+212 638-711276",
  phoneHref: "tel:+212638711276",
  email: "contact@webdegital.com",
  whatsapp: "212638711276",
  // Deuxième numéro (France) et adresse du support.
  phoneFr: "+33 7 75 07 08 97",
  whatsappFr: "33775070897",
  emailSupport: "support@webdegital.com",
  // Collez les liens ici ; tant qu'ils sont vides, les icônes sont masquées en ligne.
  instagram: "https://www.instagram.com/webdegital_agence",
  linkedin: "https://www.linkedin.com/in/web-degital-a67606457/",
};

// Formspree : les demandes arrivent dans la boîte liée à votre compte (contact@webdegital.com).
// Créer le formulaire sur https://formspree.io (compte contact@webdegital.com), puis coller
// l'identifiant affiché (ex. "xabcdefg") ici. Tant qu'il est vide, le formulaire ouvre la
// messagerie du visiteur avec la demande déjà écrite.
export const FORMSPREE_ID = "moewpayp";

export const whatsappLink = (message, number = SITE.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

// Ouvre la messagerie du visiteur avec un objet et un message déjà écrits.
export const mailLink = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// Sur ordinateur, un lien mailto: ne fait souvent rien (aucun logiciel de messagerie) :
// on ouvre alors Gmail dans un nouvel onglet, avec l'objet et le message déjà écrits.
export function openMail(event) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const mail = new URL(event.currentTarget.href);
  const q = mail.searchParams;
  event.preventDefault();
  const params = new URLSearchParams({ view: "cm", fs: "1", to: decodeURIComponent(mail.pathname), su: q.get("subject") ?? "", body: q.get("body") ?? "" });
  window.open(`https://mail.google.com/mail/?${params}`, "_blank", "noopener");
}
