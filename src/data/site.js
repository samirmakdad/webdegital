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

// Le formulaire est envoyé à SITE.email par FormSubmit (https://formsubmit.co).
// Au premier envoi, FormSubmit écrit à cette adresse : cliquer sur le lien pour activer.
export const formEndpoint = `https://formsubmit.co/ajax/${SITE.email}`;

export const whatsappLink = (message, number = SITE.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

// Ouvre la messagerie du visiteur avec un objet et un message déjà écrits.
export const mailLink = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
