export const SITE = {
  phone: "+212 638-711276",
  phoneHref: "tel:+212638711276",
  email: "contact@webdegital.com",
  whatsapp: "212638711276",
  // Collez les liens ici ; tant qu'ils sont vides, les icônes sont masquées en ligne.
  instagram: "https://www.instagram.com/webdegital_agence",
  linkedin: "https://www.linkedin.com/in/web-degital-a67606457/",
};

// Le formulaire est envoyé à SITE.email par FormSubmit (https://formsubmit.co).
// Au premier envoi, FormSubmit écrit à cette adresse : cliquer sur le lien pour activer.
export const formEndpoint = `https://formsubmit.co/ajax/${SITE.email}`;

export const whatsappLink = (message) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
