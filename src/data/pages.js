/*
  Pages de services et de métiers (en français), une adresse par page : webdegital.com/<slug>
  prerender.mjs en fait des pages HTML et les ajoute au sitemap.
  sections : [titre, [paragraphes], [points de la liste]]
*/
import { SERVICE_VISUALS } from "./service-visuals.js";

export const pages = [
  {
    slug: "creation-site-web-casablanca",
    nav: "Création de site web",
    title: "Création de site web à Casablanca et au Maroc | webdegital",
    description: "Création de site internet au Maroc : site vitrine, landing page, site d'entreprise ou refonte, sur mesure, en français, arabe et anglais. Devis gratuit.",
    h1: "Création de site web à Casablanca et au Maroc",
    lead: "webdegital est une agence web à Casablanca. Nous créons un site internet clair, rapide et à votre image, pour que vos clients vous trouvent, vous comprennent et vous contactent.",
    image: ["elite-drive-accueil.webp", "Exemple de site web avec réservation en ligne (démonstration)"],
    sections: [
      ["Quel site pour votre activité ?", ["Nous partons de votre objectif : présenter votre entreprise, recevoir des demandes ou lancer une offre. Le format du site en découle."], ["Site vitrine : vos services, vos réalisations et vos coordonnées", "Landing page : une seule page pour une offre ou une campagne", "Site d'entreprise : plusieurs pages, plusieurs langues", "Refonte : reprendre un site ancien, lent ou difficile à lire sur téléphone"]],
      ["Ce qui est compris dans le projet", ["Le nom de domaine et l'hébergement sont inclus dans le projet. Le domaine est enregistré à votre nom et vous êtes propriétaire du site."], ["Design sur mesure, adapté au téléphone", "Formulaire de contact et bouton WhatsApp", "Français, arabe et anglais si besoin", "Bases du référencement : titres, vitesse, données structurées", "Maintenance gratuite, dont la fréquence est fixée dans le contrat"]],
      ["Comment se déroule le projet ?", ["Nous échangeons d'abord par appel, en visio ou chez vous. Vous recevez un devis gratuit, puis nous préparons le design, le développement et la mise en ligne. Comptez au moins 1 mois selon les fonctionnalités."]],
    ],
    faq: [
      ["Combien coûte un site web au Maroc ?", "Le prix dépend du nombre de pages, des langues et des fonctionnalités. Décrivez votre besoin et vous recevez un devis gratuit et détaillé."],
      ["Puis-je modifier mon site moi-même ?", "Oui, si vous le souhaitez nous prévoyons un espace d'administration pour changer les textes, les photos ou les produits."],
      ["Travaillez-vous seulement à Casablanca ?", "Non. Nous sommes basés à Casablanca et travaillons à distance avec des clients dans tout le Maroc et en France."],
    ],
  },
  {
    slug: "creation-site-ecommerce-maroc",
    nav: "Site e-commerce",
    title: "Création de site e-commerce au Maroc : boutique en ligne | webdegital",
    description: "Création de boutique en ligne sur mesure au Maroc : catalogue, paiement à la livraison ou par carte, commandes sur WhatsApp, gestion de stock. Devis gratuit.",
    h1: "Création de site e-commerce au Maroc",
    lead: "Une boutique en ligne simple à utiliser pour vos clients, et simple à gérer pour vous.",
    image: ["stockpro-dashboard.webp", "Exemple de tableau de bord de gestion de stock (démonstration)"],
    sections: [
      ["Vendre en ligne, sans vous compliquer la vie", ["Beaucoup de boutiques vendent d'abord sur Instagram et WhatsApp. Un site e-commerce rassemble les produits, les tailles, les prix et les commandes au même endroit, et répond aux clients même quand vous êtes occupé."], ["Catalogue par catégories, tailles et couleurs", "Panier et commande en quelques étapes", "Commandes reçues dans un tableau de bord ou sur WhatsApp", "Paiement à la livraison, et paiement en ligne par carte selon votre besoin", "Suivi du stock et des ventes"]],
      ["Un tableau de bord pour gérer la boutique", ["Vous ajoutez un produit, changez un prix ou suivez une commande sans toucher au code. Plusieurs personnes peuvent avoir leur propre accès si votre équipe en a besoin."]],
      ["Attirer des clients vers la boutique", ["Le site est préparé pour Google : une adresse par produit, des titres clairs et des pages rapides. Nous pouvons aussi gérer vos campagnes sur Google et les réseaux sociaux."]],
    ],
    faq: [
      ["Peut-on garder le paiement à la livraison ?", "Oui. La boutique peut fonctionner uniquement avec le paiement à la livraison, ou le proposer à côté du paiement en ligne."],
      ["Combien de temps faut-il pour ouvrir la boutique ?", "Comptez au moins 1 mois. Le délai dépend du nombre de produits et des fonctionnalités, et il est fixé dans le contrat."],
      ["Pouvez-vous relier le site à mon stock ?", "Oui, nous développons aussi des outils de gestion de stock, avec une alerte avant la rupture."],
    ],
  },
  {
    slug: "application-mobile-maroc",
    nav: "Application mobile",
    title: "Développement d'application mobile au Maroc : iOS et Android | webdegital",
    description: "Agence de développement d'applications mobiles iOS et Android au Maroc, sur mesure : commandes, réservations, fidélité. Publication sur les stores. Devis gratuit.",
    h1: "Développement d'application mobile au Maroc",
    lead: "Des applications sur mesure, pour Android et iPhone (iOS), destinées à vos clients ou à votre équipe.",
    visual: [SERVICE_VISUALS[6], "Exemple d'application mobile de livraison (démonstration)"],
    sections: [
      ["À quoi peut servir votre application ?", ["Une application est utile quand vos clients ou vos équipes reviennent souvent. Si un site suffit, nous vous le disons."], ["Commandes et livraison", "Réservations et rendez-vous", "Programme de fidélité et notifications", "Suivi des équipes, des visites ou des interventions"]],
      ["Une seule application pour Android et iPhone", ["Nous pouvons développer une base commune pour les deux systèmes, par exemple avec Flutter. Vous évitez de payer deux développements séparés, et les mises à jour arrivent partout en même temps."]],
      ["De l'idée à la publication", ["Nous définissons les écrans avec vous, puis nous développons, testons et publions l'application sur Google Play et l'App Store. Un tableau de bord web permet de gérer le contenu et les commandes."]],
    ],
    faq: [
      ["Combien coûte une application mobile ?", "Le prix dépend du nombre d'écrans, des comptes utilisateurs, du paiement et du tableau de bord. Le devis est gratuit."],
      ["Faut-il un site web avant une application ?", "Pas forcément. Pour beaucoup d'entreprises, un bon site est le premier pas, et l'application vient quand les clients reviennent régulièrement."],
      ["Qui publie l'application sur les stores ?", "Nous nous en occupons avec vous. Google et Apple demandent un compte développeur, dont nous vous expliquons les conditions."],
    ],
  },
  {
    slug: "assistant-ia-whatsapp",
    nav: "Chatbot WhatsApp",
    title: "Chatbot WhatsApp au Maroc pour entreprise : darija et français",
    description: "Chatbot WhatsApp avec IA pour entreprise au Maroc : réponses à vos clients, commandes et réservations, en darija, français et arabe. Devis gratuit.",
    h1: "Chatbot WhatsApp et assistant IA pour votre entreprise",
    lead: "Notre chatbot répond aux questions courantes de vos clients, prend les commandes et les réservations, et vous transmet ce qui demande une personne.",
    image: ["ia-assistant.webp", "Exemple de tableau de bord d'un assistant IA (données de démonstration)"],
    sections: [
      ["Les messages arrivent quand vous êtes fermé", ["Prix, horaires, disponibilité, livraison : les mêmes questions reviennent chaque jour, souvent le soir et le week-end. Un assistant peut y répondre tout de suite, à partir de vos informations."], ["Réponses en darija, en français et en arabe", "Prise de commandes et de réservations", "Transmission à une personne quand c'est nécessaire", "Résumé des demandes dans un tableau de bord"]],
      ["Un assistant qui reste dans son rôle", ["Nous le préparons avec vos produits, vos prix et vos règles. Une IA peut se tromper : c'est pourquoi nous limitons ses réponses à vos informations, nous la testons avec vous et vous pouvez reprendre la conversation à tout moment."]],
      ["Sur WhatsApp, sur votre site, ou les deux", ["L'assistant peut fonctionner sur votre site et sur WhatsApp Business. Nous pouvons aussi le relier à votre calendrier, à votre stock ou à votre outil de suivi des clients."]],
    ],
    faq: [
      ["L'assistant comprend-il la darija ?", "Oui, il peut comprendre et répondre en darija, écrite en lettres latines ou arabes. Nous vérifions la qualité avec vos vraies questions avant la mise en service."],
      ["Dois-je changer de numéro WhatsApp ?", "Cela dépend de votre compte actuel. Nous vérifions avec vous la solution adaptée avant de commencer."],
      ["Y a-t-il un coût par mois ?", "L'IA et WhatsApp Business peuvent avoir un coût d'utilisation, selon le volume de messages. Il est estimé dans le devis."],
    ],
  },
  {
    slug: "agence-ia-maroc",
    nav: "Agence IA",
    title: "Agence IA au Maroc : agents IA et automatisation | webdegital",
    description: "Agence IA à Casablanca : agents IA, automatisation des tâches, chatbots et intégration de l'intelligence artificielle dans votre entreprise. Devis gratuit.",
    h1: "Agence IA et automatisation au Maroc",
    lead: "Nous repérons les tâches qui se répètent dans votre entreprise, puis nous mettons en place l'outil d'IA qui les prépare. Votre équipe vérifie et valide.",
    image: ["ia-integration.webp", "Exemple d'intégration de l'IA dans les outils d'une entreprise (démonstration)"],
    sections: [
      ["Que peut faire l'IA dans votre entreprise ?", ["L'intelligence artificielle est utile quand une tâche revient souvent et suit des règles claires. Voici les demandes les plus fréquentes."], ["Agent IA : il prépare une tâche du début à la fin, par exemple un devis ou un rapport", "Automatisation : les demandes sont triées, résumées et enregistrées sans recopie", "Chatbot sur votre site ou sur WhatsApp, en darija, en français et en arabe", "Recherche dans vos documents, vos emails et vos fichiers Excel", "Résumé de votre activité dans un tableau de bord"]],
      ["Une IA reliée à vos outils", ["Une IA isolée fait perdre du temps. Nous la connectons à ce que vous utilisez déjà : site web, CRM, WhatsApp, emails ou gestion de stock. Vous ne changez pas toute votre organisation."]],
      ["Votre équipe garde la décision", ["Une IA peut se tromper. Les actions importantes sont donc validées par une personne avant l'envoi. Nous regardons aussi avec vous quelles données l'IA peut lire, et lesquelles doivent rester à part, en tenant compte de la loi 09-08."]],
      ["Par où commencer ?", ["Commencez par une seule tâche."], ["1. Vous nous décrivez une journée de travail, par appel, en visio ou chez vous", "2. Nous choisissons ensemble la tâche la plus utile à automatiser", "3. Nous préparons une première version et nous la testons avec vos exemples", "4. Vous décidez de la suite selon le résultat"]],
    ],
    faq: [
      ["Combien coûte un projet d'IA au Maroc ?", "Le prix dépend de la tâche, des outils à connecter et du volume. Il peut aussi y avoir un coût d'utilisation de l'IA chaque mois. Tout est estimé dans le devis, qui est gratuit."],
      ["Quelle différence entre un chatbot et un agent IA ?", "Un chatbot répond à des questions. Un agent IA réalise aussi des actions, par exemple créer une fiche client ou préparer un devis, avec votre validation."],
      ["L'IA va-t-elle remplacer mon équipe ?", "Ce n'est pas le but. Elle prépare les tâches répétitives, et votre équipe garde le contrôle, les décisions et la relation avec les clients."],
      ["Travaillez-vous avec les petites entreprises ?", "Oui. Un premier projet peut porter sur une seule tâche, comme répondre aux questions courantes ou trier les demandes."],
    ],
  },
  {
    slug: "referencement-seo-maroc",
    nav: "Référencement SEO",
    title: "Agence SEO au Maroc : référencement naturel Google | webdegital",
    description: "Agence SEO à Casablanca : audit, référencement naturel sur Google, SEO local, fiche Google et visibilité dans les réponses des IA (GEO). Devis gratuit.",
    h1: "Référencement naturel (SEO) au Maroc",
    lead: "Votre site existe, mais vos clients ne le trouvent pas ? Nous corrigeons ce qui bloque et nous préparons vos pages pour Google et pour les assistants IA.",
    visual: [SERVICE_VISUALS[3], "Exemple de résultats sur Google (illustration)"],
    sections: [
      ["Ce que comprend notre travail SEO", ["Le référencement naturel regroupe ce qui aide Google à lire votre site, à le comprendre et à le proposer. Il n'y a pas de publicité à payer pour apparaître."], ["Audit SEO : ce qui bloque, page par page", "SEO technique : vitesse, téléphone, titres, données structurées, plan du site", "Mots-clés : ce que vos clients écrivent vraiment dans Google", "Contenu : une page claire par service", "Suivi dans Google Search Console"]],
      ["SEO local : être trouvé dans votre ville", ["Pour un restaurant, un salon ou un cabinet, beaucoup de clients cherchent près de chez eux. Votre fiche Google compte alors autant que votre site."], ["Fiche Google complète : horaires, photos, services", "Avis de vrais clients, et réponses à ces avis", "Mêmes coordonnées sur le site, la fiche et les réseaux"]],
      ["GEO et AEO : exister dans les réponses des IA", ["De plus en plus de personnes posent leurs questions à ChatGPT ou lisent le résumé IA de Google. Nous structurons vos pages avec des réponses courtes et exactes, pour que ces outils puissent les comprendre et les citer."]],
      ["Ce que nous ne promettons pas", ["Personne ne peut garantir la première place sur Google. Les premiers effets demandent souvent plusieurs mois, selon la concurrence et l'âge du site. Nous vous montrons ce qui a été fait et ce que disent les chiffres."]],
    ],
    faq: [
      ["Combien coûte le référencement au Maroc ?", "Le prix dépend de l'état du site, du nombre de pages et de la concurrence. Nous regardons votre site, puis vous recevez un devis gratuit."],
      ["Quelle différence entre SEO et Google Ads ?", "Google Ads est une publicité : vous apparaissez tant que vous payez. Le SEO prend plus de temps, mais vos pages peuvent rester visibles sans payer chaque clic."],
      ["Faut-il refaire tout mon site ?", "Pas toujours. Souvent, corriger les titres, la vitesse et le contenu suffit pour commencer. Nous vous le disons après l'audit."],
      ["Quelle différence entre SEO, GEO et AEO ?", "Le SEO vise les résultats de Google, le GEO les réponses des assistants IA, et l'AEO les réponses directes affichées en haut des recherches."],
    ],
  },
  {
    slug: "systeme-de-pointage-maroc",
    nav: "Logiciel de pointage",
    title: "Logiciel de pointage au Maroc : reconnaissance faciale | webdegital",
    description: "Logiciel de pointage par reconnaissance faciale pour entreprises au Maroc : arrivées, retards, absences et heures travaillées, rapports prêts pour la paie.",
    h1: "Logiciel de pointage des employés au Maroc",
    lead: "Un système de pointage par reconnaissance faciale : arrivées, départs, retards et heures travaillées, enregistrés automatiquement et prêts pour la paie.",
    visual: [SERVICE_VISUALS[8], "Exemple de pointage par reconnaissance faciale (données de démonstration)"],
    sections: [
      ["Fini les feuilles à recopier", ["Le pointage sur papier prend du temps et laisse passer des erreurs. Avec notre système, l'employé passe devant la caméra, son heure d'arrivée réelle est enregistrée et le responsable la voit dans son tableau de bord."], ["Pointage par reconnaissance faciale", "Retards, absences et temps de travail", "Suivi par équipe, service ou site", "Rapports prêts pour la paie"]],
      ["Adapté à votre organisation", ["Horaires fixes, équipes de nuit ou plusieurs sites : les règles sont réglées selon votre fonctionnement. Le système peut être installé dans vos locaux."]],
      ["Les données de vos employés", ["La reconnaissance faciale utilise des données biométriques, encadrées au Maroc par la loi 09-08. Les démarches auprès de la CNDP et l'information des employés sont à prévoir avant la mise en service. Un autre mode de pointage peut être étudié si vous le préférez."]],
    ],
    faq: [
      ["Peut-on voir une démonstration ?", "Oui, par visio ou dans vos locaux. Écrivez-nous sur WhatsApp pour fixer un rendez-vous."],
      ["Pour quelle taille d'entreprise ?", "Le système est conçu surtout pour des entreprises de 50 à 150 employés, avec une ou plusieurs caméras. Pour une autre taille, parlons-en."],
      ["Quelle différence avec une pointeuse classique ?", "Une pointeuse enregistre surtout les passages. Notre système ajoute un tableau de bord, le suivi des retards et des absences, et des rapports prêts pour la paie."],
      ["Combien coûte le système ?", "Le prix dépend du nombre d'employés, de sites et de l'installation. Le devis est gratuit."],
    ],
  },
  {
    slug: "site-web-restaurant",
    nav: "Site pour restaurant",
    title: "Site web et menu QR code pour restaurant à Casablanca | webdegital",
    description: "Site web et menu digital avec QR code pour restaurant, café ou snack à Casablanca et au Maroc : réservation et commande sur WhatsApp. Devis gratuit.",
    h1: "Site web et menu QR code pour restaurant, café et snack",
    lead: "Votre menu, vos horaires et la réservation au même endroit, à jour et faciles à lire sur téléphone.",
    image: ["projects/restaurantly/accueil.jpg", "Exemple de site de restaurant"],
    sections: [
      ["Ce que cherchent vos clients", ["Avant de venir, un client veut voir le menu, les prix, les photos, l'adresse et les horaires. S'il ne les trouve pas vite, il passe au restaurant suivant."], ["Menu digital avec photos et prix, que vous modifiez vous-même", "Menu QR code à poser sur les tables", "Réservation de table", "Commande envoyée sur WhatsApp ou dans un tableau de bord", "Français, arabe et anglais pour les touristes"]],
      ["Moins de dépendance aux plateformes", ["Les plateformes de livraison sont utiles, mais elles prennent une commission. Votre propre site permet aussi à vos clients fidèles de commander directement chez vous."]],
      ["Un assistant pour les réservations", ["Pendant le service, personne n'a le temps de répondre au téléphone. Un assistant sur WhatsApp peut prendre les réservations et vous les transmettre."]],
    ],
    faq: [
      ["Puis-je changer les prix du menu moi-même ?", "Oui, depuis un espace simple. Le changement est visible tout de suite, y compris avec le QR code."],
      ["Faut-il des photos professionnelles ?", "De bonnes photos aident beaucoup. Nous pouvons commencer avec celles que vous avez déjà."],
      ["Le site aide-t-il à être visible sur Google Maps ?", "Le site et la fiche Google se complètent. Nous pouvons vous aider à préparer les deux."],
    ],
  },
  {
    slug: "site-web-salon-de-beaute",
    nav: "Site pour salon de beauté",
    title: "Site web pour salon de beauté et spa au Maroc | webdegital",
    description: "Site web pour salon de beauté, coiffure ou spa au Maroc : prestations, tarifs, galerie et prise de rendez-vous en ligne ou sur WhatsApp. Devis gratuit.",
    h1: "Site web pour salon de beauté et spa",
    lead: "Vos prestations, vos tarifs et vos rendez-vous, dans un site aussi soigné que votre salon.",
    visual: [SERVICE_VISUALS[0], "Exemple de site pour un spa, sur ordinateur et téléphone (démonstration)"],
    sections: [
      ["Des rendez-vous sans allers-retours", ["Entre les messages Instagram, WhatsApp et les appels, les rendez-vous se perdent facilement. Votre cliente choisit la prestation, le jour et l'heure, et vous recevez la demande."], ["Liste des prestations avec durée et tarif", "Demande de rendez-vous en ligne ou sur WhatsApp", "Galerie de vos réalisations", "Tableau de bord pour suivre le planning", "Présentation des formations, si vous en proposez"]],
      ["Une image à la hauteur de votre travail", ["Couleurs, photos, textes : le design est créé pour votre salon, pas repris d'un modèle. Il s'affiche bien sur téléphone, là où vos clientes vous découvrent."]],
      ["Être trouvée dans votre quartier", ["Nous préparons le site pour les recherches locales et nous pouvons vous aider avec votre fiche Google, vos avis et vos campagnes."]],
    ],
    faq: [
      ["Les clientes peuvent-elles réserver la nuit ou le dimanche ?", "Oui, la demande est envoyée à toute heure. Vous la confirmez, ou elle se confirme automatiquement si vous le souhaitez."],
      ["J'ai déjà Instagram, ai-je besoin d'un site ?", "Instagram montre votre travail. Le site ajoute les tarifs, les rendez-vous et la visibilité sur Google."],
      ["Peut-on respecter la vie privée des clientes ?", "Oui. Aucune photo de cliente n'est publiée sans son accord, et vous choisissez ce qui apparaît."],
    ],
  },
  {
    slug: "prix-site-web-maroc",
    nav: "Prix et devis",
    title: "Prix création site web Maroc : tarifs et devis gratuit | webdegital",
    description: "Combien coûte un site vitrine, un site e-commerce ou une application au Maroc ? Tarifs par tranche, ce qui fait varier le prix, et devis gratuit.",
    h1: "Prix de création d'un site web au Maroc",
    lead: "Le prix dépend de votre besoin. Nous l'étudions avec vous, puis vous recevez un cahier des charges et un devis clairs.",
    sections: [
      ["Les tranches de budget", ["Site vitrine, site e-commerce ou application : chaque projet est différent. Pour vous situer, voici les tranches que nous utilisons dans notre formulaire de contact. Si vous hésitez, choisissez « À discuter »."], ["Moins de 5 000 DH", "De 5 000 à 15 000 DH", "De 15 000 à 30 000 DH", "Plus de 30 000 DH"]],
      ["Ce qui fait varier le prix", ["Deux sites qui se ressemblent peuvent demander un travail très différent. Voici ce qui compte le plus."], ["Le nombre de pages et de langues", "Les fonctions : réservation, commande, paiement, espace client", "Un tableau de bord et des statistiques", "Une application mobile ou un assistant IA", "Le nombre d'utilisateurs attendus en même temps"]],
      ["Comment nous préparons votre devis", ["Vous savez ce que vous payez avant de commencer."], ["1. Nous écoutons votre besoin, par appel, en visio ou chez vous", "2. Nous rédigeons le cahier des charges : pages, fonctions, délais", "3. Vous recevez un devis gratuit et détaillé", "4. Le délai, le paiement et la maintenance sont écrits dans le contrat"]],
    ],
    faq: [
      ["Le devis est-il payant ?", "Non, le devis est gratuit."],
      ["Peut-on payer en plusieurs fois ?", "Oui, les modalités se décident ensemble selon le projet (avance, paiement en plusieurs fois) et sont écrites dans le contrat."],
      ["Le domaine et l'hébergement sont-ils compris ?", "Oui, ils sont inclus dans le projet et leur prix est précisé dans le contrat."],
      ["Puis-je commencer petit et ajouter des fonctions plus tard ?", "Oui. Nous pouvons prévoir une première version simple, puis ajouter des fonctions quand vous en avez besoin."],
    ],
  },
  {
    slug: "exemples-de-projets",
    nav: "Exemples de projets",
    title: "Exemples de projets web, applications et IA | webdegital",
    description: "Trois exemples de projets : un site invisible sur Google, une application qui doit rester en ligne, et une IA qui prépare le travail d'une entreprise.",
    h1: "Des problèmes concrets, et nos solutions",
    lead: "Nos clients préfèrent rester discrets. Nous décrivons donc leur problème et notre travail, sans citer leur nom.",
    sections: [
      ["Un site qui n'apparaissait nulle part", ["Le problème : l'entreprise avait un site, mais ses clients ne le trouvaient pas sur Google, ni dans les réponses des assistants IA.", "Notre solution : nous avons revu la structure du site pour trois usages, la recherche Google (SEO), les assistants IA (GEO) et les réponses directes (AEO).", "Ce que ça change : les moteurs de recherche et les IA peuvent lire le site, comprendre l'activité et la proposer aux bonnes personnes."], ["Une page par service, avec des titres clairs", "Questions fréquentes et données structurées", "Plan du site envoyé à Google"]],
      ["Une application qui doit rester en ligne", ["Le problème : quand une application dépend d'un seul serveur, une panne ou trop de visiteurs en même temps suffit à tout arrêter.", "Notre solution : nous avons prévu une architecture avec plusieurs serveurs. Si l'un tombe, un autre prend le relais. Quand beaucoup d'utilisateurs arrivent, par exemple 1 000 en même temps, ils sont répartis entre les serveurs.", "Ce que ça change : l'application est mieux protégée contre les pannes et reste fluide aux heures de pointe."], ["Serveur de secours", "Répartition des utilisateurs entre les serveurs", "Capacité augmentée selon le besoin"]],
      ["Une IA qui prépare le travail, l'équipe valide", ["Le problème : l'équipe passait ses journées sur des tâches répétitives.", "Notre solution : un modèle d'IA adapté à l'entreprise prépare les tâches. L'équipe garde la main : elle vérifie, corrige et valide.", "Ce que ça change : moins de saisie, plus de temps pour les décisions, et une vue claire de l'activité."], ["Tâches préparées automatiquement", "Validation par une personne avant l'envoi", "Tableau de bord avec statistiques"]],
    ],
    faq: [
      ["Peut-on voir vos projets ?", "Oui. Écrivez-nous sur WhatsApp : nous vous envoyons des liens de projets, avec l'accord des clients concernés."],
      ["Mon projet restera-t-il confidentiel ?", "Oui, si vous le souhaitez. Nous ne citons pas votre nom sans votre accord."],
      ["Mon problème ne ressemble pas à ces exemples, que faire ?", "Décrivez-le en quelques lignes. Nous vous disons si nous pouvons vous aider, et comment."],
    ],
  },
];

/** Titres et descriptions de l'accueil dans les autres langues : webdegital.com/en et /ar */
export const homeMeta = {
  en: {
    title: "webdegital – Digital agency and web design in Casablanca",
    description: "webdegital designs modern, fast websites and integrates useful AI tools for your business: assistants, automation, content. Casablanca, Morocco.",
  },
  ar: {
    title: "webdegital – وكالة رقمية لإنشاء المواقع في الدار البيضاء",
    description: "تصمم webdegital مواقع حديثة وسريعة وتدمج أدوات الذكاء الاصطناعي المفيدة لشركتك: مساعدون، أتمتة ومحتوى. الدار البيضاء، المغرب.",
  },
};
