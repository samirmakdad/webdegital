/*
  Section « Processus » : 7 étapes, chacune avec un globe du logo qui se construit.
  Les tracés du globe sont précalculés (pose du logo, voir globe-math.js).
*/
const PAR = "M68 54L71 54L73 54L75 54L78 54L80 54L82 54L84 53L86 52L88 51L89 50L91 49L92 48L93 46L95 45L95 43L96 42L97 40L97 38L97 36L97 34L96 32L96 30L95 29L94 27L93 25L92 23L91 21L89 20L87 18L86 17L84 16L82 15L79 14L77 13L75 12L73 11L70 11L68 11L66 11L64 11L61 11L59 12L57 12L55 13L54 14L52 15L50 16L49 17L48 19L47 20L46 22L45 24L45 25L44 27L44 29L44 31L45 33L45 35L46 37L47 38L48 40L49 42L51 44L52 45L54 47L56 48L58 49L60 51L62 52L64 52L66 53L68 54M62 81L66 82L70 82L74 82L78 82L82 81L86 81L89 80L93 78L96 77L99 75L101 73L104 71L106 68L108 66L109 63L110 60L111 57L112 54L112 50L111 47L111 44L110 40L109 37L107 34M43 9L40 10L37 12L34 13L31 16L29 18L27 20L25 23L23 26L22 29L21 32L21 35L21 38L21 41L21 45L22 48L23 51L25 54L27 58L29 61L31 64L34 66L37 69L40 71L44 73L47 75L51 77L55 79L59 80L62 81M56 102L60 103L65 104L70 104L74 104L78 103L83 102L87 101L91 99L94 98L98 96L101 93L103 91L106 88L108 85L110 81M9 42L8 46L8 49L7 53L8 57L8 61L9 64L11 68L13 72L15 76L17 79L20 82L23 86L27 89L30 91L34 94L38 96L42 98L47 100L51 101L56 102M50 113L54 113L58 114L62 114L66 114L70 113L73 112M15 89L17 92L19 95L22 98L25 101L28 103L31 105L35 107L39 109L42 110L46 112L50 113";
const MER = "M50 113L50 113L51 112L52 111L53 109L54 107L55 105L56 102L57 99L58 96L59 93L60 89L61 85L62 81L64 77L65 72L66 68L67 63L68 58L68 54L69 49L70 45L71 40L71 36L72 32L72 28M73 112L75 112L77 110L79 109L80 107L81 105L83 102L84 99L84 96L85 92L85 89L86 85L86 81L86 76L85 72L85 67L84 63L83 58L82 54L81 49L79 45L78 40L76 36L74 32L72 28M101 96L102 93L103 91L104 88L105 85L105 81L105 78L104 74L104 71L103 67L101 63L99 59L97 55L95 52L92 48L89 44L86 41L83 37L80 34L76 31L72 28M114 65L114 62L113 59L113 56L112 54L110 51L108 48L106 45L103 43L100 40L97 38L93 36L89 34L85 32L81 31L77 29L72 28M107 34L106 32L104 31L102 29L100 28L97 27L94 27L91 26L88 26L84 26L80 27L76 27L72 28M91 16L90 15L89 16L87 16L86 17L84 18L82 20L80 21L77 23L75 26L72 28M71 7L72 8L72 9L72 10L73 11L73 13L73 16L73 18L73 21L73 25L72 28M49 7L51 7L53 8L55 9L57 10L59 12L62 14L64 16L66 19L68 22L70 25L72 28M21 22L24 21L26 19L29 18L32 17L35 16L38 16L42 16L45 17L49 17L53 18L57 20L61 22L65 24L68 26L72 28M7 52L8 49L9 47L11 44L13 41L15 39L18 37L21 35L24 33L28 31L32 30L36 29L40 28L44 27L49 27L54 27L58 27L63 27L68 28L72 28M12 84L11 82L11 80L11 77L12 75L13 72L14 69L15 66L17 63L20 60L22 57L25 54L28 52L31 49L35 46L39 43L43 41L47 38L51 36L55 34L60 32L64 31L68 29L72 28M29 104L28 103L28 102L28 100L28 98L29 96L29 94L30 91L31 88L33 85L34 82L36 79L38 75L40 71L43 67L45 64L48 60L50 56L53 52L56 48L58 45L61 41L64 38L67 34L70 31L72 28";
const badge = (cls, d) => `<span class="pr-badge ${cls}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span>`;
const SHIELD = '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>';
const LOCK = '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>';
const CLOUD = '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>';
const ROCKET = '<path d="M14 4c3 0 6 3 6 6l-6 6-6-6c0-3 3-6 6-6z"/><path d="M8 16l-3 3M10 18l-2 3M6 14l-3 2"/><circle cx="14" cy="10" r="1.5"/>';
const globe = (step) => {
  const disc = step >= 6;
  return `<svg class="pr-globe" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="54" class="${disc ? "pr-disc" : "pr-line"}"${step === 1 ? ' stroke-dasharray="1 9"' : ""}/>
    ${step >= 2 ? `<path d="${PAR}" class="pr-line"${step === 2 ? ' stroke-dasharray="1 7"' : ""}/>` : ""}
    ${step >= 3 ? `<path d="${MER}" class="pr-line pr-draw"/>` : ""}
    ${step === 1 ? '<circle cx="72" cy="28" r="5" class="pr-dot"/>' : ""}
    ${step === 7 ? '<ellipse cx="60" cy="60" rx="66" ry="20" class="pr-orbit"/>' : ""}
  </svg>`;
};
const extras = [
  "",
  "",
  "",
  badge("pr-b1", SHIELD) + badge("pr-b2", SHIELD) + badge("pr-b3", SHIELD) + badge("pr-lock", LOCK),
  '<span class="pr-chip pr-c1">Search</span><span class="pr-chip pr-c2">+ AI</span><span class="pr-chip pr-c3">AI Answer</span><span class="pr-chip pr-c4">Local</span>',
  badge("pr-cloud", CLOUD) + badge("pr-rocket", ROCKET),
  '<span class="pr-sat"></span>',
];

const TEXT = {
  fr: {
    title: "Un processus complet, transparent et maîtrisé.",
    subtitle: "De la conception à la visibilité : 7 étapes clés pour transformer votre idée en réussite digitale.",
    cta: "Discuter de votre projet →",
    steps: [
      ["Échange & cadrage", "Nous discutons de votre projet, analysons vos besoins et vos objectifs, puis définissons le cahier des charges.", ["Écoute active et objectifs business", "Analyse fonctionnelle et faisabilité", "Planification et budget clair"]],
      ["Conception & UI/UX design", "Nous définissons l'architecture, l'expérience utilisateur, les maquettes et l'identité visuelle.", ["Arborescence et parcours utilisateur", "Maquettes interactives et design UI", "Expérience fluide et adaptée au mobile"]],
      ["Développement & code", "Nous développons des solutions web et mobiles modernes, performantes et évolutives.", ["Code propre, moderne et sécurisé", "Intégration d'API et architecture solide", "Vitesse de chargement optimale"]],
      ["Tests & sécurité (QA)", "Nous testons chaque fonctionnalité et vérifions la sécurité pour livrer une plateforme fiable.", ["Tests d'intrusion et audits de sécurité", "Tests de charge et de compatibilité", "Correction rigoureuse des anomalies"]],
      ["SEO, GEO & AEO", "Nous optimisons votre site pour Google (SEO), pour les IA génératives (GEO) et pour les réponses directes et vocales (AEO).", ["SEO : positionnement naturel et structure technique", "GEO : visibilité sur ChatGPT, Gemini et Perplexity", "AEO : réponses directes et recherche vocale"]],
      ["Déploiement & lancement", "Nous préparons l'hébergement et mettons votre projet en ligne sans interruption.", ["Hébergement cloud et serveurs sécurisés", "Migration des données et mise en ligne", "Validation finale et suivi en direct"]],
      ["Maintenance & évolution", "Nous accompagnons votre projet avec un suivi continu, des mises à jour et des améliorations.", ["Mises à jour de sécurité et sauvegardes", "Support technique réactif", "Améliorations continues et nouvelles fonctions"]],
    ],
  },
  en: {
    title: "A complete, transparent and controlled process.",
    subtitle: "From design to visibility: 7 key steps to turn your idea into a digital success.",
    cta: "Discuss your project →",
    steps: [
      ["Discovery & scoping", "We discuss your project, analyse your needs and goals, then write the specifications.", ["Active listening and business goals", "Functional analysis and feasibility", "Clear planning and budget"]],
      ["UI/UX design", "We define the architecture, user experience, wireframes and visual identity.", ["Site map and user journeys", "Interactive mockups and UI design", "Smooth, mobile-friendly experience"]],
      ["Development & code", "We build modern, fast and scalable web and mobile solutions.", ["Clean, modern and secure code", "API integration and solid architecture", "Optimal loading speed"]],
      ["Testing & security (QA)", "We test every feature and check security to deliver a reliable platform.", ["Penetration tests and security audits", "Load and compatibility tests", "Thorough bug fixing"]],
      ["SEO, GEO & AEO", "We optimise your site for Google (SEO), generative AI (GEO) and direct and voice answers (AEO).", ["SEO: organic ranking and technical structure", "GEO: visibility on ChatGPT, Gemini and Perplexity", "AEO: direct answers and voice search"]],
      ["Deployment & launch", "We prepare hosting and take your project live without interruption.", ["Cloud hosting and secure servers", "Data migration and go-live", "Final checks and live monitoring"]],
      ["Maintenance & growth", "We support your project with ongoing follow-up, updates and improvements.", ["Security updates and backups", "Responsive technical support", "Continuous improvements and new features"]],
    ],
  },
  ar: {
    title: "مسار عمل متكامل، شفاف ومضبوط.",
    subtitle: "من التصميم إلى الظهور: 7 مراحل أساسية لتحويل فكرتك إلى نجاح رقمي.",
    cta: "ناقش مشروعك ←",
    steps: [
      ["النقاش وتحديد الإطار", "نناقش مشروعك، نحلل احتياجاتك وأهدافك، ثم نحدد دفتر التحملات.", ["إنصات جيد وأهداف تجارية", "تحليل وظيفي ودراسة الجدوى", "تخطيط وميزانية واضحة"]],
      ["التصميم وتجربة المستخدم", "نحدد الهيكلة وتجربة المستخدم والنماذج والهوية البصرية.", ["خريطة الموقع ومسار المستخدم", "نماذج تفاعلية وتصميم الواجهة", "تجربة سلسة ومتوافقة مع الهاتف"]],
      ["التطوير والبرمجة", "نطور حلول ويب وهاتف حديثة وسريعة وقابلة للتطوير.", ["كود نظيف وحديث وآمن", "ربط API وبنية متينة", "سرعة تحميل مثالية"]],
      ["الاختبار والأمان", "نختبر كل وظيفة ونراجع الأمان لنسلم منصة موثوقة.", ["اختبارات الاختراق وتدقيق الأمان", "اختبارات الضغط والتوافق", "تصحيح دقيق للأخطاء"]],
      ["SEO وGEO وAEO", "نحسن موقعك لـ Google (SEO) ولأدوات الذكاء الاصطناعي (GEO) وللأجوبة المباشرة والصوتية (AEO).", ["SEO: ترتيب طبيعي وبنية تقنية", "GEO: الظهور على ChatGPT وGemini وPerplexity", "AEO: أجوبة مباشرة وبحث صوتي"]],
      ["النشر والإطلاق", "نجهز الاستضافة ونطلق مشروعك دون انقطاع.", ["استضافة سحابية وخوادم آمنة", "نقل البيانات والإطلاق", "مراجعة نهائية ومتابعة مباشرة"]],
      ["الصيانة والتطوير", "نرافق مشروعك بمتابعة مستمرة وتحديثات وتحسينات.", ["تحديثات أمنية ونسخ احتياطية", "دعم تقني سريع", "تحسينات مستمرة ووظائف جديدة"]],
    ],
  },
};

/**
 * Textes et HTML des 7 étapes dans la langue demandée.
 * Une rangée de globes (boutons radio, sans JavaScript) et le détail de l'étape choisie dessous.
 */
export function processSteps(lang) {
  const t = TEXT[lang] ?? TEXT.fr;
  const n = t.steps.length;
  const inputs = t.steps.map((_, i) => `<input type="radio" name="pr" id="pr-s${i + 1}"${i === 0 ? " checked" : ""}>`).join("");
  const track = t.steps.map(([title], i) => `<label for="pr-s${i + 1}" class="prh-tab"><span class="pr-visual">${globe(i + 1)}${extras[i]}</span><b>${i + 1}. ${title}</b></label>`).join("");
  const panels = t.steps
    .map(([title, desc, points], i) => `<div class="prh-panel"><small>${i + 1} / ${n}</small><h3>${title}</h3><p>${desc}</p><ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul><i class="prh-bar" style="--p:${((i + 1) / n) * 100}%"></i></div>`)
    .join("");
  return { title: t.title, subtitle: t.subtitle, cta: t.cta, html: `${inputs}<div class="prh-track">${track}</div><div class="prh-panels">${panels}</div>` };
}
