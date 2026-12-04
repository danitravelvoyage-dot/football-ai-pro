import type { Locale } from "@/lib/i18n/config";
import type { SchengenCountry } from "./countries";

/**
 * Page copy for the Schengen pages. The rules quoted are the common Schengen rules of the EU Visa Code (90 days in any
 * 180, apply 6 months to 15 days ahead, the €90 / €45 fee, insurance of €30,000, 15-day decision that can reach 45 days,
 * main-destination rule). Nothing promises a slot, a date or a visa: appointments are given by the official visa centre
 * or consulate only.
 */

export interface Faq { q: string; a: string }

export interface CountryPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  facts: { title: string; capital: string; currency: string; member: string; memberValue: string; since: string; stay: string; stayValue: string };
  helpTitle: string;
  help: string[];
  processTitle: string;
  process: string[];
  docsTitle: string;
  docs: string[];
  docsNote: string;
  faqTitle: string;
  faq: Faq[];
  breadcrumb: string;
}

export interface SharedCopy {
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubH1: string;
  hubIntro: string;
  hubWhyTitle: string;
  hubWhy: string[];
  hubFaq: Faq[];
  gridTitle: string;
  gridSubtitle: string;
  homeEyebrow: string;
  homeTitle: string;
  homeText: string;
  homeAll: string;
  othersTitle: string;
  ctaTitle: string;
  ctaText: string;
  ctaApply: string;
  ctaTelegram: string;
  ctaWhatsapp: string;
  ctaWhatsappSignedOut: string;
  disclaimer: string;
  nav: string;
  faqTitle: string;
  processTitle: string;
}

export const currencyName: Record<Locale, Record<SchengenCountry["currency"], string>> = {
  en: { EUR: "Euro (EUR)", CHF: "Swiss franc (CHF)", PLN: "Polish złoty (PLN)", CZK: "Czech koruna (CZK)", HUF: "Hungarian forint (HUF)", RON: "Romanian leu (RON)", DKK: "Danish krone (DKK)", SEK: "Swedish krona (SEK)", NOK: "Norwegian krone (NOK)", ISK: "Icelandic króna (ISK)" },
  fr: { EUR: "Euro (EUR)", CHF: "Franc suisse (CHF)", PLN: "Złoty polonais (PLN)", CZK: "Couronne tchèque (CZK)", HUF: "Forint hongrois (HUF)", RON: "Leu roumain (RON)", DKK: "Couronne danoise (DKK)", SEK: "Couronne suédoise (SEK)", NOK: "Couronne norvégienne (NOK)", ISK: "Couronne islandaise (ISK)" },
  ar: { EUR: "اليورو (EUR)", CHF: "الفرنك السويسري (CHF)", PLN: "الزلوتي البولندي (PLN)", CZK: "الكرونة التشيكية (CZK)", HUF: "الفورنت المجري (HUF)", RON: "الليو الروماني (RON)", DKK: "الكرونة الدنماركية (DKK)", SEK: "الكرونة السويدية (SEK)", NOK: "الكرونة النرويجية (NOK)", ISK: "الكرونة الآيسلندية (ISK)" },
};

/** French name with its article, for sentences such as "si l’Espagne est votre destination principale". */
const frThe: Record<string, string> = {
  spain: "l’Espagne", portugal: "le Portugal", france: "la France", italy: "l’Italie", germany: "l’Allemagne", netherlands: "les Pays-Bas",
  belgium: "la Belgique", switzerland: "la Suisse", austria: "l’Autriche", greece: "la Grèce", poland: "la Pologne",
  "czech-republic": "la République tchèque", hungary: "la Hongrie", slovakia: "la Slovaquie", slovenia: "la Slovénie", croatia: "la Croatie",
  romania: "la Roumanie", bulgaria: "la Bulgarie", denmark: "le Danemark", sweden: "la Suède", norway: "la Norvège", finland: "la Finlande",
  iceland: "l’Islande", estonia: "l’Estonie", latvia: "la Lettonie", lithuania: "la Lituanie", luxembourg: "le Luxembourg", malta: "Malte",
  liechtenstein: "le Liechtenstein",
};

export function countryCopy(country: SchengenCountry, locale: Locale): CountryPageCopy {
  const name = country.name[locale];
  if (locale === "fr") {
    const the = frThe[country.slug] ?? name;
    const verb = country.slug === "netherlands" ? "sont" : "est";
    return {
      metaTitle: `Rendez-vous visa ${name} depuis l’Algérie | GLOBALTRAVELASSI`,
      metaDescription: `Aide à la prise de rendez-vous visa ${name} pour les Algériens : préparation du dossier de visa Schengen, documents demandés, étapes et questions fréquentes.`,
      h1: `Rendez-vous visa ${name} : aide pour les demandeurs algériens`,
      intro: `Vous voulez voyager ${country.frTo} ? Le visa Schengen de court séjour se demande auprès des services consulaires compétents pour ${the}. GLOBALTRAVELASSI vous aide à préparer la prise de rendez-vous visa ${name}, à constituer un dossier complet et à vous présenter le jour J avec les bonnes pièces. Les créneaux sont attribués uniquement par le centre de visas ou le consulat officiel : nous ne garantissons ni la disponibilité d’un rendez-vous ni la décision.`,
      facts: { title: `${name} en bref`, capital: "Capitale", currency: "Monnaie", member: "Union européenne", memberValue: country.euMember ? "Membre de l’UE et de l’espace Schengen" : "Hors UE, membre de l’espace Schengen", since: `Applique les règles Schengen depuis`, stay: "Visa de court séjour", stayValue: "Jusqu’à 90 jours sur toute période de 180 jours" },
      helpTitle: `Notre aide pour votre rendez-vous visa ${name}`,
      help: [
        `Vérifier que ${the} ${verb} bien le pays compétent pour votre demande (destination principale ou plus long séjour).`,
        "Vous guider sur le canal officiel de prise de rendez-vous et la création de votre compte, avec vos propres informations.",
        "Préparer la liste des pièces adaptée à votre situation (salarié, commerçant, étudiant, retraité, visite familiale, tourisme).",
        "Relire le formulaire de demande et vérifier la cohérence du dossier avant le rendez-vous.",
        "Préparer les réservations d’hôtel, de vol et l’itinéraire si vous en avez besoin pour le dossier.",
      ],
      processTitle: "Les étapes de la demande de visa Schengen",
      process: [
        "Choisir le bon pays : celui de votre destination principale, ou du premier pays d’entrée si les durées sont égales.",
        "Demander le visa au plus tôt 6 mois et au plus tard 15 jours avant le départ.",
        "Prendre rendez-vous par le canal officiel (centre de visas ou consulat) dès qu’un créneau est proposé.",
        "Réunir les documents, remplir le formulaire et payer les frais de visa.",
        "Se présenter au rendez-vous : dépôt du dossier et relevé des empreintes digitales.",
        "Attendre la décision : en général 15 jours, jusqu’à 45 jours dans certains cas.",
      ],
      docsTitle: `Documents habituellement demandés pour un visa ${name}`,
      docs: [
        "Passeport valable au moins 3 mois après la date de retour, délivré il y a moins de 10 ans, avec 2 pages vierges.",
        "Formulaire de demande de visa Schengen rempli et signé.",
        "Photos d’identité récentes au format demandé.",
        "Assurance voyage valable dans tout l’espace Schengen, couverture minimale de 30 000 €.",
        "Réservation de vol aller-retour et justificatif d’hébergement (hôtel ou invitation).",
        "Justificatifs de ressources : relevés bancaires récents.",
        "Justificatifs de situation : attestation de travail, registre de commerce, certificat de scolarité ou titre de pension.",
      ],
      docsNote: `La liste exacte est fixée par les services consulaires compétents pour ${the} et peut changer. Nous la vérifions avec vous sur la source officielle avant le dépôt.`,
      faqTitle: `Questions fréquentes : rendez-vous visa ${name}`,
      faq: [
        { q: `Pouvez-vous garantir un rendez-vous visa ${name} ?`, a: "Non. Les rendez-vous sont attribués uniquement par le centre de visas ou le consulat officiel, selon leurs disponibilités. Nous vous aidons à vous préparer et à utiliser le canal officiel, sans garantie de créneau ni de visa." },
        { q: "Combien coûtent les frais de visa Schengen ?", a: "Les frais de visa Schengen sont de 90 € pour un adulte et de 45 € pour un enfant de 6 à 12 ans ; ils sont gratuits avant 6 ans. Les frais de service du centre de visas s’ajoutent et sont fixés par le centre." },
        { q: "Quand faut-il déposer la demande ?", a: "Au plus tôt 6 mois et au plus tard 15 jours avant le départ. Il est conseillé de s’y prendre tôt, surtout en été et pendant les fêtes." },
        { q: `Dois-je demander le visa ${name} si je visite plusieurs pays ?`, a: `Oui si ${the} ${verb} votre destination principale (le plus long séjour). Si les durées sont égales, on demande au pays de première entrée.` },
        { q: "Combien de temps prend la décision ?", a: "En général 15 jours calendaires après le dépôt. Ce délai peut être porté à 45 jours si le consulat demande des vérifications ou des documents complémentaires." },
      ],
      breadcrumb: "Visa Schengen",
    };
  }
  if (locale === "ar") {
    return {
      metaTitle: `موعد فيزا ${name} من الجزائر | GLOBALTRAVELASSI`,
      metaDescription: `مساعدة في حجز موعد فيزا ${name} للجزائريين: تحضير ملف تأشيرة شنغن، الوثائق المطلوبة، خطوات الطلب والأسئلة الشائعة.`,
      h1: `مواعيد فيزا ${name}: مرافقة للجزائريين خطوة بخطوة`,
      intro: `تريد السفر إلى ${name}؟ تأشيرة شنغن قصيرة المدة تُطلب من المصالح القنصلية المختصة بـ${name}. تساعدك GLOBALTRAVELASSI في التحضير لحجز موعد فيزا ${name}، وتجهيز ملف كامل، والحضور يوم الموعد بالوثائق الصحيحة. المواعيد يمنحها مركز التأشيرات أو القنصلية الرسمية فقط، ولا نضمن توفر موعد ولا قرار التأشيرة.`,
      facts: { title: `${name} باختصار`, capital: "العاصمة", currency: "العملة", member: "الاتحاد الأوروبي", memberValue: country.euMember ? "عضو في الاتحاد الأوروبي وفضاء شنغن" : "خارج الاتحاد الأوروبي، عضو في فضاء شنغن", since: "تطبّق قواعد شنغن منذ", stay: "تأشيرة الإقامة القصيرة", stayValue: "حتى 90 يومًا خلال أي فترة 180 يومًا" },
      helpTitle: `كيف نساعدك في موعد فيزا ${name}`,
      help: [
        `التأكد من أن ${name} هي البلد المختص بطلبك (الوجهة الرئيسية أو أطول مدة إقامة).`,
        "إرشادك إلى القناة الرسمية لحجز المواعيد وإنشاء حسابك بمعلوماتك الشخصية.",
        "تحضير قائمة الوثائق حسب وضعيتك (موظف، تاجر، طالب، متقاعد، زيارة عائلية، سياحة).",
        "مراجعة استمارة الطلب والتأكد من تناسق الملف قبل الموعد.",
        "تحضير حجز الفندق والطيران وبرنامج الرحلة إذا احتجتها للملف.",
      ],
      processTitle: "خطوات طلب تأشيرة شنغن",
      process: [
        "اختيار البلد الصحيح: بلد الوجهة الرئيسية، أو بلد الدخول الأول إذا تساوت المدد.",
        "تقديم الطلب قبل السفر بـ6 أشهر كأقصى حد و15 يومًا كأدنى حد.",
        "حجز الموعد عبر القناة الرسمية (مركز التأشيرات أو القنصلية) عند توفر موعد.",
        "جمع الوثائق، تعبئة الاستمارة ودفع رسوم التأشيرة.",
        "الحضور يوم الموعد: إيداع الملف وأخذ البصمات.",
        "انتظار القرار: عادةً 15 يومًا، وقد يصل إلى 45 يومًا في بعض الحالات.",
      ],
      docsTitle: `الوثائق المطلوبة عادةً لتأشيرة ${name}`,
      docs: [
        "جواز سفر صالح 3 أشهر على الأقل بعد تاريخ العودة، صادر منذ أقل من 10 سنوات، وفيه صفحتان فارغتان.",
        "استمارة طلب تأشيرة شنغن معبأة وموقعة.",
        "صور شمسية حديثة بالمقاس المطلوب.",
        "تأمين سفر صالح في كامل فضاء شنغن بتغطية لا تقل عن 30,000 يورو.",
        "حجز طيران ذهاب وإياب وإثبات الإقامة (فندق أو دعوة).",
        "إثبات الموارد المالية: كشوف حساب بنكي حديثة.",
        "إثبات الوضعية المهنية: شهادة عمل، سجل تجاري، شهادة مدرسية أو سند المعاش.",
      ],
      docsNote: `القائمة الدقيقة تحددها المصالح القنصلية لـ${name} وقد تتغير. نتحقق منها معك من المصدر الرسمي قبل الإيداع.`,
      faqTitle: `أسئلة شائعة: موعد فيزا ${name}`,
      faq: [
        { q: `هل تضمنون موعد فيزا ${name}؟`, a: "لا. المواعيد يمنحها مركز التأشيرات أو القنصلية الرسمية فقط حسب توفرها. نساعدك في التحضير واستعمال القناة الرسمية، دون ضمان الموعد ولا التأشيرة." },
        { q: "كم هي رسوم تأشيرة شنغن؟", a: "رسوم تأشيرة شنغن 90 يورو للبالغ و45 يورو للطفل من 6 إلى 12 سنة، ومجانية لمن هم دون 6 سنوات. تُضاف رسوم خدمة مركز التأشيرات التي يحددها المركز." },
        { q: "متى أقدّم الطلب؟", a: "قبل السفر بـ6 أشهر كأقصى حد و15 يومًا كأدنى حد. يُنصح بالتقديم مبكرًا، خاصة في الصيف والعطل." },
        { q: `هل أطلب فيزا ${name} إذا زرت عدة دول؟`, a: `نعم إذا كانت ${name} وجهتك الرئيسية (أطول مدة إقامة). وإذا تساوت المدد، يُقدَّم الطلب لبلد الدخول الأول.` },
        { q: "كم يستغرق القرار؟", a: "عادةً 15 يومًا بعد الإيداع، وقد يمتد إلى 45 يومًا إذا طلبت القنصلية تحققات أو وثائق إضافية." },
      ],
      breadcrumb: "تأشيرة شنغن",
    };
  }
  const the = country.enThe;
  const The = the.charAt(0).toUpperCase() + the.slice(1);
  return {
    metaTitle: `${name} Visa Appointment from Algeria | GLOBALTRAVELASSI`,
    metaDescription: `${name} visa appointment assistance for Algerian applicants: Schengen visa file preparation, required documents, application steps and frequently asked questions.`,
    h1: `${name} Visa Appointment Assistance for Algerian Applicants`,
    intro: `Planning a trip to ${the}? A short-stay Schengen visa for ${the} is requested from the consular services responsible for ${the}. GLOBALTRAVELASSI helps you prepare your ${name} visa appointment booking, build a complete file and arrive on the day with the right documents. Appointments are given only by the official visa centre or consulate: we do not guarantee that a slot is available, nor the visa decision.`,
    facts: { title: `${The} at a glance`, capital: "Capital", currency: "Currency", member: "European Union", memberValue: country.euMember ? "EU and Schengen member" : "Outside the EU, Schengen member", since: "Applies the Schengen rules since", stay: "Short-stay visa", stayValue: "Up to 90 days in any 180-day period" },
    helpTitle: `How we help with your ${name} visa appointment`,
    help: [
      `Check that ${the} is the right country for your application (main destination or longest stay).`,
      "Guide you to the official appointment channel and through creating your account, with your own details.",
      "Prepare the document list for your situation (employee, trader, student, retiree, family visit, tourism).",
      "Review the application form and check the file is consistent before the appointment.",
      "Prepare hotel and flight reservations and an itinerary if your file needs them.",
    ],
    processTitle: "The Schengen visa application process",
    process: [
      "Choose the right country: your main destination, or the first country of entry if the stays are equal.",
      "Apply no earlier than 6 months and no later than 15 days before you travel.",
      "Book the appointment through the official channel (visa centre or consulate) when a slot is offered.",
      "Gather the documents, fill in the form and pay the visa fee.",
      "Attend the appointment: hand in the file and give your fingerprints.",
      "Wait for the decision: usually 15 days, up to 45 days in some cases.",
    ],
    docsTitle: `Documents usually required for a ${name} visa`,
    docs: [
      "Passport valid at least 3 months after your return, issued within the last 10 years, with 2 blank pages.",
      "Completed and signed Schengen visa application form.",
      "Recent passport photos in the required format.",
      "Travel insurance valid in the whole Schengen area, with cover of at least €30,000.",
      "Return flight reservation and proof of accommodation (hotel or invitation).",
      "Proof of funds: recent bank statements.",
      "Proof of your situation: employment certificate, trade register, school certificate or pension statement.",
    ],
    docsNote: `The exact list is set by the consular services for ${the} and can change. We check it with you against the official source before you apply.`,
    faqTitle: `Frequently asked questions: ${name} visa appointment`,
    faq: [
      { q: `Can you guarantee a ${name} visa appointment?`, a: "No. Appointments are given only by the official visa centre or consulate, depending on their availability. We help you prepare and use the official channel, with no guarantee of a slot or a visa." },
      { q: "How much is the Schengen visa fee?", a: "The Schengen visa fee is €90 for an adult and €45 for a child aged 6 to 12; it is free under 6. The visa centre's service fee is extra and set by the centre." },
      { q: "When should I apply?", a: "No earlier than 6 months and no later than 15 days before you travel. Apply early, especially for summer and holiday periods." },
      { q: `Do I apply for a ${name} visa if I visit several countries?`, a: `Yes, if ${the} is your main destination (your longest stay). If the stays are equal, you apply to the country of first entry.` },
      { q: "How long does the decision take?", a: "Usually 15 calendar days after you apply. It can be extended to 45 days if the consulate needs checks or extra documents." },
    ],
    breadcrumb: "Schengen visa",
  };
}

export const sharedCopy: Record<Locale, SharedCopy> = {
  en: {
    hubMetaTitle: "Schengen Visa Appointment Assistance in Algeria | GLOBALTRAVELASSI",
    hubMetaDescription: "Schengen visa appointment assistance for Algerians: Spain, France, Italy, Germany, Portugal and all 29 Schengen countries. File preparation and documents.",
    hubH1: "Schengen Visa Appointment Assistance for Algerian Applicants",
    hubIntro: "Choose your destination among the 29 Schengen countries. For each one, you will find how the visa appointment works, the documents usually required and the answers to common questions. GLOBALTRAVELASSI helps Algerian applicants prepare their visa appointment booking and their Schengen visa application. Appointments are given only by the official visa centres and consulates: we never promise a slot or a visa.",
    hubWhyTitle: "Why applicants work with GLOBALTRAVELASSI",
    hubWhy: [
      "One clear checklist for your situation, in Arabic, French or English.",
      "Help with the official appointment channel, using your own account and details.",
      "A file reviewed before the appointment, so you do not lose a slot for a missing document.",
      "Hotel and flight reservations and travel itineraries when your file needs them.",
    ],
    hubFaq: [
      { q: "Which countries are in the Schengen area?", a: "29 countries: 25 EU members (including Croatia since 2023, and Romania and Bulgaria since 2025) and 4 non-EU countries: Switzerland, Norway, Iceland and Liechtenstein." },
      { q: "Which country do I apply to?", a: "To the country of your main destination, where you stay longest. If the stays are equal, to the country you enter first." },
      { q: "Do you sell appointments or guarantee a visa?", a: "No. Appointments are given only by the official visa centre or consulate, and the visa decision belongs to the consulate alone. We help you prepare and use the official channel." },
    ],
    gridTitle: "Choose your Schengen country",
    gridSubtitle: "29 countries, one page each: appointment, documents, steps and questions.",
    homeEyebrow: "Schengen visa",
    homeTitle: "Schengen Visa Appointment Assistance for Algerian Applicants",
    homeText: "Spain, France, Italy, Germany, Portugal and the other Schengen countries: we help you prepare your visa appointment booking and a complete Schengen visa application, without promising slots or decisions that only the consulates control.",
    homeAll: "All Schengen countries",
    othersTitle: "Other Schengen visa appointments",
    ctaTitle: "Need Help With Your Schengen Visa Appointment? Contact GLOBALTRAVELASSI Today.",
    ctaText: "Send your request online in a few minutes. We review your situation and tell you exactly what to prepare.",
    ctaApply: "Start my request",
    ctaTelegram: "Telegram",
    ctaWhatsapp: "Chat on WhatsApp",
    ctaWhatsappSignedOut: "WhatsApp: create a free account",
    disclaimer: "GLOBALTRAVELASSI is a private assistance service. We are not an embassy, a consulate or a visa centre, and we have no partnership with them. Appointment availability and visa decisions depend only on the official authorities.",
    nav: "Schengen visa",
    faqTitle: "Frequently asked questions",
    processTitle: "How the Schengen visa works",
  },
  fr: {
    hubMetaTitle: "Rendez-vous visa Schengen en Algérie : aide et dossier | GLOBALTRAVELASSI",
    hubMetaDescription: "Aide rendez-vous visa Schengen pour les Algériens : Espagne, France, Italie, Allemagne, Portugal et les 29 pays Schengen. Dossier et documents.",
    hubH1: "Aide au rendez-vous visa Schengen pour les demandeurs algériens",
    hubIntro: "Choisissez votre destination parmi les 29 pays de l’espace Schengen. Pour chacun, vous trouverez le fonctionnement du rendez-vous visa, les documents habituellement demandés et les réponses aux questions fréquentes. GLOBALTRAVELASSI aide les demandeurs algériens à préparer leur prise de rendez-vous visa et leur demande de visa Schengen. Les rendez-vous sont attribués uniquement par les centres de visas et consulats officiels : nous ne promettons jamais un créneau ni un visa.",
    hubWhyTitle: "Pourquoi passer par GLOBALTRAVELASSI",
    hubWhy: [
      "Une liste de pièces claire pour votre situation, en arabe, en français ou en anglais.",
      "Une aide sur le canal officiel de rendez-vous, avec votre propre compte et vos informations.",
      "Un dossier relu avant le rendez-vous, pour ne pas perdre un créneau à cause d’une pièce manquante.",
      "Des réservations d’hôtel, de vol et des itinéraires quand votre dossier en a besoin.",
    ],
    hubFaq: [
      { q: "Quels pays font partie de l’espace Schengen ?", a: "29 pays : 25 membres de l’UE (dont la Croatie depuis 2023, la Roumanie et la Bulgarie depuis 2025) et 4 pays hors UE : la Suisse, la Norvège, l’Islande et le Liechtenstein." },
      { q: "À quel pays faut-il demander le visa ?", a: "Au pays de votre destination principale, celui où vous restez le plus longtemps. Si les durées sont égales, au pays de première entrée." },
      { q: "Vendez-vous des rendez-vous ou garantissez-vous le visa ?", a: "Non. Les rendez-vous sont attribués uniquement par le centre de visas ou le consulat officiel, et la décision appartient au seul consulat. Nous vous aidons à vous préparer et à utiliser le canal officiel." },
    ],
    gridTitle: "Choisissez votre pays Schengen",
    gridSubtitle: "29 pays, une page chacun : rendez-vous, documents, étapes et questions.",
    homeEyebrow: "Visa Schengen",
    homeTitle: "Aide au rendez-vous visa Schengen pour les demandeurs algériens",
    homeText: "Espagne, France, Italie, Allemagne, Portugal et les autres pays Schengen : nous vous aidons à préparer votre prise de rendez-vous visa et une demande de visa Schengen complète, sans promettre de créneaux ni de décisions que seuls les consulats maîtrisent.",
    homeAll: "Tous les pays Schengen",
    othersTitle: "Autres rendez-vous visa Schengen",
    ctaTitle: "Besoin d’aide pour votre rendez-vous visa Schengen ? Contactez GLOBALTRAVELASSI dès aujourd’hui.",
    ctaText: "Envoyez votre demande en ligne en quelques minutes. Nous étudions votre situation et vous disons exactement quoi préparer.",
    ctaApply: "Commencer ma demande",
    ctaTelegram: "Telegram",
    ctaWhatsapp: "Écrire sur WhatsApp",
    ctaWhatsappSignedOut: "WhatsApp : créez un compte gratuit",
    disclaimer: "GLOBALTRAVELASSI est un service privé d’accompagnement. Nous ne sommes ni une ambassade, ni un consulat, ni un centre de visas, et n’avons aucun partenariat avec eux. La disponibilité des rendez-vous et la décision de visa dépendent uniquement des autorités officielles.",
    nav: "Visa Schengen",
    faqTitle: "Questions fréquentes",
    processTitle: "Comment fonctionne le visa Schengen",
  },
  ar: {
    hubMetaTitle: "حجز موعد فيزا شنغن من الجزائر: مرافقة وملف | GLOBALTRAVELASSI",
    hubMetaDescription: "مساعدة في حجز موعد فيزا شنغن للجزائريين: إسبانيا، فرنسا، إيطاليا، ألمانيا، البرتغال وكل دول شنغن الـ29. تحضير الملف والوثائق.",
    hubH1: "مواعيد تأشيرة شنغن: مرافقة للجزائريين",
    hubIntro: "اختر وجهتك من بين 29 دولة في فضاء شنغن. لكل دولة صفحة تشرح كيف يتم موعد الفيزا، والوثائق المطلوبة عادةً، والأجوبة على الأسئلة الشائعة. تساعد GLOBALTRAVELASSI الجزائريين في التحضير لحجز موعد الفيزا وتجهيز ملف تأشيرة شنغن. المواعيد يمنحها فقط مراكز التأشيرات والقنصليات الرسمية، ولا نعد أبدًا بموعد ولا بتأشيرة.",
    hubWhyTitle: "لماذا تختار GLOBALTRAVELASSI",
    hubWhy: [
      "قائمة وثائق واضحة حسب وضعيتك، بالعربية أو الفرنسية أو الإنجليزية.",
      "مساعدة في القناة الرسمية للمواعيد، بحسابك ومعلوماتك الشخصية.",
      "مراجعة الملف قبل الموعد، حتى لا تضيع موعدك بسبب وثيقة ناقصة.",
      "حجوزات الفنادق والطيران وبرامج السفر عندما يحتاجها ملفك.",
    ],
    hubFaq: [
      { q: "ما هي دول فضاء شنغن؟", a: "29 دولة: 25 عضوًا في الاتحاد الأوروبي (منها كرواتيا منذ 2023، ورومانيا وبلغاريا منذ 2025) و4 دول خارج الاتحاد: سويسرا والنرويج وآيسلندا وليختنشتاين." },
      { q: "لأي دولة أقدّم طلب التأشيرة؟", a: "لدولة الوجهة الرئيسية، أي التي تقيم فيها أطول مدة. وإذا تساوت المدد، لدولة الدخول الأول." },
      { q: "هل تبيعون المواعيد أو تضمنون التأشيرة؟", a: "لا. المواعيد يمنحها مركز التأشيرات أو القنصلية الرسمية فقط، وقرار التأشيرة يعود للقنصلية وحدها. نساعدك في التحضير واستعمال القناة الرسمية." },
    ],
    gridTitle: "اختر دولة شنغن",
    gridSubtitle: "29 دولة، لكل واحدة صفحة: الموعد، الوثائق، الخطوات والأسئلة.",
    homeEyebrow: "تأشيرة شنغن",
    homeTitle: "مواعيد تأشيرة شنغن: مرافقة للجزائريين",
    homeText: "إسبانيا، فرنسا، إيطاليا، ألمانيا، البرتغال وباقي دول شنغن: نساعدك في التحضير لحجز موعد الفيزا وتجهيز ملف تأشيرة شنغن كامل، دون أن نعد بمواعيد أو قرارات تتحكم فيها القنصليات وحدها.",
    homeAll: "كل دول شنغن",
    othersTitle: "مواعيد فيزا شنغن لدول أخرى",
    ctaTitle: "تحتاج مساعدة في موعد فيزا شنغن؟ تواصل مع GLOBALTRAVELASSI اليوم.",
    ctaText: "أرسل طلبك أونلاين في دقائق. ندرس وضعيتك ونقول لك بالضبط ماذا تحضّر.",
    ctaApply: "ابدأ طلبي",
    ctaTelegram: "تيليغرام",
    ctaWhatsapp: "راسلنا عبر واتساب",
    ctaWhatsappSignedOut: "واتساب: أنشئ حسابًا مجانيًا",
    disclaimer: "GLOBALTRAVELASSI خدمة مرافقة خاصة. لسنا سفارة ولا قنصلية ولا مركز تأشيرات، ولا تربطنا بهم أي شراكة. توفر المواعيد وقرار التأشيرة يعودان للسلطات الرسمية وحدها.",
    nav: "تأشيرة شنغن",
    faqTitle: "أسئلة شائعة",
    processTitle: "كيف تعمل تأشيرة شنغن",
  },
};
