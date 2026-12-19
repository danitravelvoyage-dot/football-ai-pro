import type { Locale } from "@/lib/i18n/config";
import { EVISA_CHECKED, portalHost, type EvisaCountry } from "@/lib/evisa/countries";

/**
 * Copy of the e-visa pages. It follows the content rules: no promise of a visa or a date, the decision belongs to the
 * destination's authorities, applications are filed only on the official portal, and every page carries the
 * disclaimer. Fees, stays and processing times are not quoted because they change; they are checked on the portal.
 */
export interface EvisaPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  facts: { title: string; kind: string; kindValue: string; portal: string; where: string; whereValue: string; checked: string; checkedValue: string };
  conditionsTitle: string;
  conditions: string;
  helpTitle: string;
  help: string[];
  processTitle: string;
  process: string[];
  docsTitle: string;
  docs: string[];
  docsNote: string;
  warningTitle: string;
  warning: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
}

export interface EvisaSharedCopy {
  nav: string;
  eyebrow: string;
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubH1: string;
  hubIntro: string;
  hubListTitle: string;
  hubNote: string;
  othersTitle: string;
  all: string;
  official: string;
  conditionalBadge: string;
  ctaTitle: string;
  ctaText: string;
  ctaApply: string;
  ctaWhatsapp: string;
  ctaWhatsappSignedOut: string;
  ctaTelegram: string;
  disclaimer: string;
  serviceLink: string;
  schengenLink: string;
}

export const evisaShared: Record<Locale, EvisaSharedCopy> = {
  ar: {
    nav: "التأشيرة الإلكترونية",
    eyebrow: "تأشيرة إلكترونية من الجزائر",
    hubMetaTitle: "التأشيرة الإلكترونية للجزائريين: الدول والطلب أونلاين",
    hubMetaDescription: "الدول التي يمكن للجزائريين طلب تأشيرتها الإلكترونية أونلاين: تركيا، أذربيجان، قطر، جورجيا، فيتنام وغيرها. نجهّز ملفك ونقدمه على الموقع الرسمي.",
    hubH1: "التأشيرة الإلكترونية للجزائريين: الدول والطلب أونلاين",
    hubIntro: "عدة دول تسمح لحاملي جواز السفر الجزائري بطلب التأشيرة أو إذن السفر عبر الإنترنت، دون الذهاب إلى السفارة. نساعدك في التحقق من أهليتك، وتجهيز الوثائق، وتقديم الطلب على الموقع الرسمي للدولة فقط.",
    hubListTitle: "اختر وجهتك",
    hubNote: `القائمة محدّثة في ${EVISA_CHECKED.ar}. شروط الأهلية تتغير، لذلك نتحقق منها من جديد على الموقع الرسمي قبل كل طلب.`,
    othersTitle: "وجهات أخرى بالتأشيرة الإلكترونية",
    all: "كل الدول بالتأشيرة الإلكترونية",
    official: "الموقع الرسمي",
    conditionalBadge: "بشروط",
    ctaTitle: "نجهّز طلب التأشيرة الإلكترونية معك",
    ctaText: "أرسل طلبك مجانًا: نتحقق من أهليتك، ونراجع وثائقك، ونقدّم الطلب على الموقع الرسمي، ثم نتابعه معك حتى صدور القرار.",
    ctaApply: "أرسل طلب تأشيرة إلكترونية",
    ctaWhatsapp: "تواصل معنا عبر واتساب",
    ctaWhatsappSignedOut: "أنشئ حسابًا مجانيًا للتواصل عبر واتساب",
    ctaTelegram: "قناتنا على تيليغرام",
    disclaimer: "GLOBALTRAVELASSI خدمة مساعدة خاصة، وليست سفارة ولا قنصلية ولا جهة حكومية. القرار يعود لسلطات دولة الوجهة وحدها، ولا نضمن قبول أي طلب. الرسوم الرسمية تُدفع على الموقع الرسمي وهي منفصلة عن رسوم خدمتنا.",
    serviceLink: "خدمة التأشيرة الإلكترونية",
    schengenLink: "فيزا شنغن",
  },
  fr: {
    nav: "E-visa",
    eyebrow: "E-visa depuis l’Algérie",
    hubMetaTitle: "E-visa pour les Algériens : pays et demande en ligne",
    hubMetaDescription: "Les pays où les Algériens peuvent demander un e-visa en ligne : Turquie, Azerbaïdjan, Qatar, Géorgie, Vietnam et d’autres. Dossier préparé et déposé sur le site officiel.",
    hubH1: "E-visa pour les Algériens : les pays et la demande en ligne",
    hubIntro: "Plusieurs pays permettent aux titulaires d’un passeport algérien de demander leur visa ou leur autorisation de voyage en ligne, sans passer par l’ambassade. Nous vérifions votre éligibilité, préparons les documents et déposons la demande uniquement sur le site officiel du pays.",
    hubListTitle: "Choisissez votre destination",
    hubNote: `Liste vérifiée en ${EVISA_CHECKED.fr}. Les conditions d’éligibilité changent : nous les vérifions à nouveau sur le site officiel avant chaque demande.`,
    othersTitle: "Autres destinations avec e-visa",
    all: "Tous les pays avec e-visa",
    official: "Site officiel",
    conditionalBadge: "Sous conditions",
    ctaTitle: "Nous préparons votre demande d’e-visa avec vous",
    ctaText: "Envoyez votre demande gratuitement : nous vérifions votre éligibilité, relisons vos documents, déposons la demande sur le site officiel et la suivons avec vous jusqu’à la décision.",
    ctaApply: "Envoyer une demande d’e-visa",
    ctaWhatsapp: "Nous écrire sur WhatsApp",
    ctaWhatsappSignedOut: "Créer un compte gratuit pour WhatsApp",
    ctaTelegram: "Notre canal Telegram",
    disclaimer: "GLOBALTRAVELASSI est un service d’assistance privé : ni ambassade, ni consulat, ni organisme public. La décision appartient aux seules autorités du pays de destination et aucune demande n’est garantie. Les frais officiels se paient sur le site officiel et s’ajoutent à nos frais de service.",
    serviceLink: "Service e-visa",
    schengenLink: "Visa Schengen",
  },
  en: {
    nav: "E-visa",
    eyebrow: "E-visa from Algeria",
    hubMetaTitle: "E-visas for Algerians: countries and online application",
    hubMetaDescription: "Countries where Algerians can apply for an e-visa online: Turkey, Azerbaijan, Qatar, Georgia, Vietnam and more. We prepare your file and apply on the official portal.",
    hubH1: "E-visas for Algerians: the countries and the online application",
    hubIntro: "Several countries let Algerian passport holders apply for their visa or travel authorisation online, without going to an embassy. We check your eligibility, prepare the documents and apply only on the country’s official portal.",
    hubListTitle: "Choose your destination",
    hubNote: `List checked in ${EVISA_CHECKED.en}. Eligibility rules change, so we check them again on the official portal before every application.`,
    othersTitle: "Other e-visa destinations",
    all: "All e-visa countries",
    official: "Official portal",
    conditionalBadge: "Conditions apply",
    ctaTitle: "We prepare your e-visa application with you",
    ctaText: "Send your request for free: we check your eligibility, review your documents, apply on the official portal and follow the application with you until the decision.",
    ctaApply: "Send an e-visa request",
    ctaWhatsapp: "Message us on WhatsApp",
    ctaWhatsappSignedOut: "Create a free account for WhatsApp",
    ctaTelegram: "Our Telegram channel",
    disclaimer: "GLOBALTRAVELASSI is a private assistance service, not an embassy, a consulate or a government body. The decision belongs only to the destination’s authorities and no application is guaranteed. Official fees are paid on the official portal and are separate from our service fee.",
    serviceLink: "E-visa service",
    schengenLink: "Schengen visa",
  },
};

const turkeyConditions: Record<Locale, string> = {
  ar: "التأشيرة الإلكترونية لتركيا متاحة لجزء فقط من المسافرين الجزائريين، حسب السن وحسب امتلاك تأشيرة أو إقامة سارية من دول معينة (مثل شنغن أو الولايات المتحدة أو المملكة المتحدة أو أيرلندا). من لا تنطبق عليه الشروط يقدّم طلبه لدى القنصلية. نتحقق من حالتك على الموقع الرسمي قبل أي طلب.",
  fr: "L’e-visa turc n’est ouvert qu’à une partie des voyageurs algériens, selon l’âge et la détention d’un visa ou d’un titre de séjour valide de certains pays (par exemple Schengen, États-Unis, Royaume-Uni ou Irlande). Les autres déposent leur demande au consulat. Nous vérifions votre cas sur le site officiel avant toute demande.",
  en: "The Turkish e-visa is open to only some Algerian travellers, depending on age and on holding a valid visa or residence permit from certain countries (for example Schengen, the United States, the United Kingdom or Ireland). Others apply at the consulate. We check your case on the official portal before any application.",
};

function generalConditions(country: EvisaCountry, locale: Locale): string {
  const host = portalHost(country);
  return {
    ar: `حسب التحقق الذي أجريناه في ${EVISA_CHECKED.ar}، يمكن لحاملي جواز السفر الجزائري العادي تقديم الطلب أونلاين على ${host}. الأهلية والمدة والرسوم تحددها سلطات ${country.name.ar} وقد تتغير، لذلك نؤكدها على الموقع الرسمي قبل التقديم.`,
    fr: `D’après notre vérification de ${EVISA_CHECKED.fr}, les titulaires d’un passeport algérien ordinaire peuvent déposer leur demande en ligne sur ${host}. L’éligibilité, la durée de séjour et les frais sont fixés par les autorités du pays et peuvent changer : nous les confirmons sur le site officiel avant le dépôt.`,
    en: `As we checked in ${EVISA_CHECKED.en}, holders of an ordinary Algerian passport can apply online on ${host}. Eligibility, length of stay and fees are set by the authorities of ${country.name.en} and can change, so we confirm them on the official portal before applying.`,
  }[locale];
}

/** The page copy of one destination. */
export function evisaCopy(country: EvisaCountry, locale: Locale): EvisaPageCopy {
  const host = portalHost(country);
  const eta = country.kind === "eta";
  if (locale === "ar") {
    const n = country.name.ar;
    const doc = eta ? "إذن السفر الإلكتروني" : "التأشيرة الإلكترونية";
    return {
      metaTitle: `${doc} ${n} للجزائريين: الشروط والطلب أونلاين`,
      metaDescription: `كيف يطلب الجزائري ${doc} ل${n} أونلاين على الموقع الرسمي ${host}: الأهلية، الوثائق، الخطوات. نجهّز ملفك ونتابع طلبك.`,
      h1: `${doc} ل${n} من الجزائر`,
      intro: `تحتاج إلى السفر إلى ${n}؟ ${country.conditional ? "قد تتمكن" : "يمكنك"} من طلب ${doc} عبر الإنترنت على الموقع الرسمي، دون الذهاب إلى السفارة. نتحقق من أهليتك، ونجهّز وثائقك، ونقدّم الطلب معك على ${host}.`,
      facts: { title: "معلومات أساسية", kind: "نوع الوثيقة", kindValue: doc, portal: "الموقع الرسمي", where: "مكان التقديم", whereValue: "أونلاين، قبل السفر", checked: "آخر تحقق", checkedValue: EVISA_CHECKED.ar },
      conditionsTitle: "من يمكنه التقديم؟",
      conditions: country.conditional ? turkeyConditions.ar : generalConditions(country, "ar"),
      helpTitle: "كيف نساعدك",
      help: [
        "نتحقق من أهلية جوازك على الموقع الرسمي قبل أي خطوة.",
        "نراجع صورة الجواز والصورة الشخصية وباقي الوثائق حتى تكون مطابقة للمطلوب.",
        "نملأ الطلب معك بدقة على الموقع الرسمي فقط، وتدفع الرسوم الرسمية مباشرة هناك.",
        "نتابع الطلب ونشرح لك القرار والخطوات بعده (الطباعة، الدخول، الحجوزات).",
      ],
      processTitle: "خطوات الطلب",
      process: [
        "ترسل لنا طلبك المجاني من الموقع مع تاريخ السفر المتوقع.",
        "نتحقق من أهليتك ونرسل لك قائمة الوثائق المطلوبة لحالتك.",
        "نراجع وثائقك ونجهّز الطلب.",
        `نقدّم الطلب على ${host} وتدفع الرسوم الرسمية على الموقع نفسه.`,
        "نتابع الطلب ونرسل لك الوثيقة عند صدور القرار.",
      ],
      docsTitle: "الوثائق المطلوبة عادة",
      docs: [
        "جواز سفر صالح، وغالبًا لمدة ستة أشهر على الأقل بعد تاريخ الدخول.",
        "صورة واضحة لصفحة البيانات في الجواز.",
        "صورة شخصية حديثة بخلفية فاتحة.",
        "تواريخ السفر، وقد يُطلب حجز الفندق أو تذكرة العودة.",
        "بطاقة دفع لدفع الرسوم الرسمية على الموقع.",
      ],
      docsNote: "القائمة النهائية يحددها الموقع الرسمي وقد تختلف حسب حالتك. نرسل لك القائمة الدقيقة بعد التحقق.",
      warningTitle: "احذر المواقع غير الرسمية",
      warning: `توجد مواقع كثيرة تشبه الموقع الرسمي وتطلب رسومًا أعلى. الطلب يُقدَّم فقط على ${host}. نحن خدمة مساعدة خاصة: رسوم خدمتنا منفصلة وواضحة، والرسوم الرسمية تُدفع على الموقع الرسمي.`,
      faqTitle: "أسئلة شائعة",
      faq: [
        { q: `هل يمكن للجزائري طلب ${doc} ل${n} أونلاين؟`, a: country.conditional ? turkeyConditions.ar : `حسب تحققنا في ${EVISA_CHECKED.ar}، نعم، على الموقع الرسمي ${host}. الشروط قد تتغير، لذلك نتحقق منها قبل كل طلب.` },
        { q: "هل تضمنون قبول الطلب؟", a: `لا. القرار يعود لسلطات ${n} وحدها. دورنا هو تجهيز ملف كامل ودقيق وتقديمه على الموقع الرسمي.` },
        { q: "كم هي الرسوم ومدة الإقامة؟", a: "تحددها سلطات الدولة وتتغير من وقت لآخر. نؤكدها لك من الموقع الرسمي عند تجهيز طلبك، والرسوم الرسمية تُدفع هناك مباشرة." },
        { q: "كيف أبدأ؟", a: "أرسل طلبًا مجانيًا من الموقع أو راسلنا على تيليغرام، ونعود إليك بالخطوات والوثائق المطلوبة." },
      ],
    };
  }
  if (locale === "fr") {
    const n = country.name.fr;
    const doc = eta ? "autorisation de voyage électronique (ETA)" : "e-visa";
    const short = eta ? "ETA" : "E-visa";
    return {
      metaTitle: `${short} ${n} pour les Algériens : conditions et demande`,
      metaDescription: `Comment un Algérien demande son ${eta ? "ETA" : "e-visa"} pour voyager ${country.frTo} sur le site officiel ${host} : éligibilité, documents, étapes. Dossier préparé et suivi.`,
      h1: `${short} ${n} depuis l’Algérie`,
      intro: `Vous voyagez ${country.frTo} ? ${country.conditional ? "Vous pouvez peut-être" : "Vous pouvez"} demander votre ${doc} en ligne, sur le site officiel, sans passer par l’ambassade. Nous vérifions votre éligibilité, préparons vos documents et déposons la demande avec vous sur ${host}.`,
      facts: { title: "L’essentiel", kind: "Type de document", kindValue: eta ? "Autorisation de voyage électronique (ETA)" : "Visa électronique (e-visa)", portal: "Site officiel", where: "Dépôt", whereValue: "En ligne, avant le voyage", checked: "Dernière vérification", checkedValue: EVISA_CHECKED.fr },
      conditionsTitle: "Qui peut faire la demande ?",
      conditions: country.conditional ? turkeyConditions.fr : generalConditions(country, "fr"),
      helpTitle: "Comment nous vous aidons",
      help: [
        "Nous vérifions l’éligibilité de votre passeport sur le site officiel avant toute démarche.",
        "Nous relisons la copie du passeport, la photo et les autres documents pour qu’ils soient conformes.",
        "Nous remplissons la demande avec vous, uniquement sur le site officiel ; vous y payez directement les frais officiels.",
        "Nous suivons la demande et vous expliquons la décision et la suite (impression, entrée, réservations).",
      ],
      processTitle: "Les étapes",
      process: [
        "Vous nous envoyez une demande gratuite depuis le site, avec vos dates de voyage prévues.",
        "Nous vérifions votre éligibilité et vous envoyons la liste des documents pour votre cas.",
        "Nous relisons vos documents et préparons la demande.",
        `Nous déposons la demande sur ${host} ; vous payez les frais officiels sur ce même site.`,
        "Nous suivons la demande et vous transmettons le document dès la décision.",
      ],
      docsTitle: "Documents généralement demandés",
      docs: [
        "Un passeport valide, souvent au moins six mois après la date d’entrée.",
        "Une copie lisible de la page d’identité du passeport.",
        "Une photo d’identité récente sur fond clair.",
        "Vos dates de voyage ; une réservation d’hôtel ou un billet retour peuvent être demandés.",
        "Une carte de paiement pour les frais officiels.",
      ],
      docsNote: "La liste définitive est fixée par le site officiel et peut varier selon votre situation. Nous vous envoyons la liste exacte après vérification.",
      warningTitle: "Attention aux sites non officiels",
      warning: `De nombreux sites imitent le site officiel et facturent plus cher. La demande se dépose uniquement sur ${host}. Nous sommes un service d’assistance privé : nos frais de service sont séparés et annoncés, les frais officiels se paient sur le site officiel.`,
      faqTitle: "Questions fréquentes",
      faq: [
        { q: `Un Algérien peut-il demander un ${eta ? "ETA" : "e-visa"} ${n} en ligne ?`, a: country.conditional ? turkeyConditions.fr : `D’après notre vérification de ${EVISA_CHECKED.fr}, oui, sur le site officiel ${host}. Les conditions peuvent changer : nous les vérifions avant chaque demande.` },
        { q: "Garantissez-vous l’acceptation ?", a: "Non. La décision appartient aux seules autorités du pays. Notre rôle est de préparer un dossier complet et exact et de le déposer sur le site officiel." },
        { q: "Quels sont les frais et la durée de séjour ?", a: "Ils sont fixés par le pays et changent de temps en temps. Nous vous les confirmons sur le site officiel en préparant la demande ; les frais officiels s’y paient directement." },
        { q: "Comment commencer ?", a: "Envoyez une demande gratuite depuis le site ou écrivez-nous sur Telegram : nous revenons vers vous avec les étapes et les documents." },
      ],
    };
  }
  const n = country.name.en;
  const doc = eta ? "electronic travel authorisation (ETA)" : "e-visa";
  const short = eta ? "ETA" : "e-visa";
  return {
    metaTitle: `${n} ${short} for Algerians: eligibility and application`,
    metaDescription: `How Algerians apply for a ${n} ${short} on the official portal ${host}: eligibility, documents and steps. We prepare your file and follow it.`,
    h1: `${n} ${short} from Algeria`,
    intro: `Travelling to ${n}? You ${country.conditional ? "may be able to" : "can"} apply for your ${doc} online, on the official portal, without going to an embassy. We check your eligibility, prepare your documents and apply with you on ${host}.`,
    facts: { title: "Key facts", kind: "Document", kindValue: eta ? "Electronic travel authorisation (ETA)" : "Electronic visa (e-visa)", portal: "Official portal", where: "Where to apply", whereValue: "Online, before travel", checked: "Last checked", checkedValue: EVISA_CHECKED.en },
    conditionsTitle: "Who can apply?",
    conditions: country.conditional ? turkeyConditions.en : generalConditions(country, "en"),
    helpTitle: "How we help",
    help: [
      "We check your passport’s eligibility on the official portal before anything else.",
      "We review the passport copy, the photo and the other documents so they meet the requirements.",
      "We fill in the application with you, only on the official portal; you pay the official fee there directly.",
      "We follow the application and explain the decision and the next steps (printing, entry, bookings).",
    ],
    processTitle: "The steps",
    process: [
      "You send us a free request from the site, with your planned travel dates.",
      "We check your eligibility and send you the document list for your case.",
      "We review your documents and prepare the application.",
      `We apply on ${host}; you pay the official fee on that same portal.`,
      "We follow the application and send you the document once it is decided.",
    ],
    docsTitle: "Documents usually requested",
    docs: [
      "A valid passport, often for at least six months after the date of entry.",
      "A clear copy of the passport’s data page.",
      "A recent photo on a light background.",
      "Your travel dates; a hotel booking or a return ticket may be asked for.",
      "A payment card for the official fee.",
    ],
    docsNote: "The final list is set by the official portal and can vary with your situation. We send you the exact list after checking.",
    warningTitle: "Beware of unofficial websites",
    warning: `Many websites look like the official portal and charge more. Applications are filed only on ${host}. We are a private assistance service: our service fee is separate and stated up front, and the official fee is paid on the official portal.`,
    faqTitle: "Frequently asked questions",
    faq: [
      { q: `Can Algerians apply for a ${n} ${short} online?`, a: country.conditional ? turkeyConditions.en : `As we checked in ${EVISA_CHECKED.en}, yes, on the official portal ${host}. The rules can change, so we check them before every application.` },
      { q: "Do you guarantee approval?", a: `No. The decision belongs only to the authorities of ${n}. Our role is to prepare a complete, accurate file and submit it on the official portal.` },
      { q: "What are the fee and the length of stay?", a: "They are set by the country and change from time to time. We confirm them on the official portal when we prepare your application; the official fee is paid there directly." },
      { q: "How do I start?", a: "Send a free request from the site or message us on Telegram, and we come back to you with the steps and the documents." },
    ],
  };
}
