/*
  Compréhension des questions de l'assistant (français, anglais, arabe, darija).
  Le premier sujet qui correspond gagne : l'ordre compte.
  Un mot vaut aussi pour ses dérivés ("tarif" trouve "tarifs") ; "!" = mot exact.
*/
const INTENTS = [
  ["quote", "devis quote! quotation estimate عرض_سعر عرض_ثمن"],
  ["delay", "delai combien_de_temps duree how_long deadline ch7al_dial_lwe9t chhal_dial_lwa9t lwe9t! lwa9t! مدة كم_من_الوقت شحال_ديال_الوقت"],
  ["price", "combien prix tarif cout! couts! coute cher! chere! budget price pricing cost how_much ch7al bch7al chhal bchhal taman ttaman flous ثمن سعر اسعار بكم كم! شحال بشحال تكلفة"],
  ["contact", "contact telephone phone! numero number email mail! adresse address appel call! whatsapp rendez rdv humain human conseiller nhder ntwasel fin_kaynin ou_etes هاتف رقم عنوان اتصال تواصل واتساب"],
  ["robot", "robot bot! chatgpt qui_es_tu who_are_you chkoun_nta chkon_nta روبوت من_انت شكون"],
  ["ai", "ia! ai! intelligence_artificielle artificial automatis automat chatbot assistant dakaa ذكاء اتمتة شات_بوت"],
  ["ads", "ads! pub! pubs! publicite campagne advert campaign facebook instagram ichhar اشهار اعلان حملة"],
  ["seo", "seo! referencement google ranking سيو جوجل محركات"],
  ["mobile", "mobile! android iphone ios play_store app_store tatbi9_telephone تطبيق_الهاتف تطبيقات_الهاتف"],
  ["stock", "stock inventaire inventory entrepot depot! makhzoun مخزون مستودع"],
  ["pointage", "pointage pointeuse presence attendance reconnaissance_faciale face_recognition badge employes حضور الحضور بصمة"],
  ["security", "securite security maintenance pirat hack mise_a_jour صيانة امن! حماية"],
  ["app", "application appli! app! apps! logiciel software tatbi9 tatbiq تطبيق برنامج"],
  ["site", "site sites vitrine portfolio landing boutique e-commerce ecommerce website web! store refonte redesign mou9i3 mawqi3 موقع مواقع متجر"],
  ["services", "service services faites! proposez offer khadamat kadiro katdiro خدمات خدمة"],
  ["thanks", "merci thanks thank! chokran choukran شكرا"],
  ["hello", "bonjour bonsoir salut! hello hi! hey! salam slm! labas سلام مرحبا اهلا"],
];

const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[’‘]/g, "'")
    .replace(/\b[jn]'ai\b|\bjai\b/g, " ") // "j'ai" n'est pas "AI"
    .replace(/\s+/g, " ");

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Les mots arabes peuvent porter un préfixe collé (و، ب، ل، ال...).
const toRegex = (word) => {
  const exact = word.endsWith("!");
  const body = escape(normalize(word.replace("!", "").replace(/_/g, " ")));
  return new RegExp(`(?<![\\p{L}\\p{N}])(?:[وفبلك]?(?:ال|لل)?)${body}${exact ? "(?![\\p{L}\\p{N}])" : ""}`, "u");
};

const RULES = INTENTS.map(([id, words]) => [id, words.split(" ").map(toRegex)]);

export function findIntent(text) {
  const clean = normalize(text);
  return RULES.find(([, words]) => words.some((r) => r.test(clean)))?.[0] ?? "unknown";
}

/** Sujet -> position du service dans les textes (src/i18n/*.json, services.items). */
export const SERVICE_INTENTS = ["site", "ai", "ads", "seo", "security", "app", "mobile", "stock", "pointage"];
