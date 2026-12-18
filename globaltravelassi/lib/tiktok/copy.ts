import type { Locale } from "@/lib/i18n/config";

/**
 * Copy for /{locale}/tiktok, the page linked from the TikTok bio. It repeats the Schengen checklist carousel so a
 * visitor finds the same list and can start a request. Follows .claude/skills/gta-content-rules: only the common
 * Schengen rules, no promise of a visa, appointment, date or slot, and no visa-centre provider names.
 */
export interface TiktokCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  checklistTitle: string;
  checklistNote: string;
  checklist: { title: string; detail: string }[];
  rulesTitle: string;
  rules: string[];
  moreTitle: string;
  moreSchengen: string;
  moreServices: string;
}

export const tiktokCopy: Record<Locale, TiktokCopy> = {
  ar: {
    metaTitle: "قائمة وثائق فيزا شنغن من تيك توك | GLOBALTRAVELASSI",
    metaDescription: "قائمة الوثائق الكاملة لفيزا شنغن للمسافرين من الجزائر، كما في منشورنا على تيك توك. أرسل طلبك وسيتحقق مستشار من ملفك.",
    eyebrow: "جاي من تيك توك؟ مرحبا بيك",
    h1: "الوراق الكاملين تاع فيزا شنغن",
    intro: "هذي هي القائمة اللي شفتها في تيك توك. احفظ الصفحة، وإذا حبيت قائمة خاصة بملفك، أنشئ حسابًا مجانيًا وأرسل طلبك.",
    checklistTitle: "القائمة، وثيقة بوثيقة",
    checklistNote: "القائمة تتبدل حسب البلد وحسب وضعيتك: المستشار يأكدلك الوثائق المطلوبة لملفك.",
    checklist: [
      { title: "جواز السفر والاستمارة", detail: "جواز سفر صالح، استمارة معمّرة وممضية، وصور." },
      { title: "التأمين على السفر", detail: "تغطية لا تقل عن 30 000 يورو، طول مدة الإقامة." },
      { title: "الحجوزات", detail: "حجز الطيران ذهاب وإياب، والفندق أو رسالة دعوة." },
      { title: "برنامج الرحلة", detail: "برنامج يوم بيوم، بنفس التواريخ في كل الوثائق." },
      { title: "الوضعية المهنية", detail: "موظف: شهادة العمل وكشوف الراتب. تاجر: السجل التجاري. طالب: شهادة مدرسية." },
      { title: "الوضعية المالية", detail: "كشف الحساب البنكي للأشهر الأخيرة." },
      { title: "التكفّل", detail: "إذا كان شخص آخر يتكفل بمصاريف سفرك: وثيقة التكفل." },
    ],
    rulesTitle: "قواعد شنغن المشتركة",
    rules: [
      "الإقامة: 90 يومًا كحد أقصى في كل فترة 180 يومًا.",
      "إيداع الطلب: من 6 أشهر إلى 15 يومًا قبل السفر.",
      "رسوم التأشيرة: 90 يورو للبالغ، 45 يورو للطفل من 6 إلى 12 سنة، مجانًا لأقل من 6 سنوات، وتُضاف رسوم خدمة مركز التأشيرات.",
      "القرار: عادة خلال 15 يومًا، وقد يصل إلى 45 يومًا.",
      "تقدّم الطلب لبلد الوجهة الرئيسية، أو لبلد الدخول الأول إذا تساوت مدة الإقامة.",
    ],
    moreTitle: "تحب تعرف أكثر؟",
    moreSchengen: "صفحات دول شنغن",
    moreServices: "كل خدماتنا وأسعارها",
  },
  fr: {
    metaTitle: "Checklist visa Schengen vue sur TikTok | GLOBALTRAVELASSI",
    metaDescription: "La liste complète des documents pour un visa Schengen depuis l’Algérie, comme dans notre post TikTok. Envoyez votre demande, un conseiller vérifie votre dossier.",
    eyebrow: "Tu viens de TikTok ? Bienvenue",
    h1: "La checklist complète du visa Schengen",
    intro: "Voici la liste vue sur TikTok. Garde cette page, et si tu veux une liste adaptée à ton dossier, crée un compte gratuit et envoie ta demande.",
    checklistTitle: "La liste, pièce par pièce",
    checklistNote: "La liste change selon le pays et votre profil : votre conseiller confirme les documents demandés pour votre dossier.",
    checklist: [
      { title: "Passeport et formulaire", detail: "Passeport valide, formulaire rempli et signé, photos." },
      { title: "Assurance voyage", detail: "Couverture d’au moins 30 000 €, pour toute la durée du séjour." },
      { title: "Réservations", detail: "Réservation de vol aller-retour, et hôtel ou lettre d’invitation." },
      { title: "Itinéraire", detail: "Un programme jour par jour, avec les mêmes dates sur tous les documents." },
      { title: "Situation professionnelle", detail: "Salarié : attestation de travail et fiches de paie. Commerçant : registre de commerce. Étudiant : certificat de scolarité." },
      { title: "Finances", detail: "Relevé bancaire des derniers mois." },
      { title: "Prise en charge", detail: "Si quelqu’un d’autre finance votre voyage : l’attestation de prise en charge." },
    ],
    rulesTitle: "Les règles Schengen communes",
    rules: [
      "Séjour : 90 jours maximum sur toute période de 180 jours.",
      "Dépôt : de 6 mois à 15 jours avant le voyage.",
      "Frais de visa : 90 € adulte, 45 € enfant de 6 à 12 ans, gratuit avant 6 ans, plus les frais de service du centre de visa.",
      "Décision : en général sous 15 jours, jusqu’à 45 jours.",
      "La demande se fait auprès du pays de destination principale, ou du premier pays d’entrée si les séjours sont égaux.",
    ],
    moreTitle: "Pour aller plus loin",
    moreSchengen: "Les pages des pays Schengen",
    moreServices: "Tous nos services et leurs prix",
  },
  en: {
    metaTitle: "Schengen visa checklist from TikTok | GLOBALTRAVELASSI",
    metaDescription: "The full Schengen visa document checklist for travellers from Algeria, as in our TikTok post. Send your request and an adviser checks your file.",
    eyebrow: "Coming from TikTok? Welcome",
    h1: "The complete Schengen visa checklist",
    intro: "This is the list you saw on TikTok. Save this page, and if you want a list made for your file, create a free account and send your request.",
    checklistTitle: "The list, document by document",
    checklistNote: "The list changes with the country and your profile: your adviser confirms the documents your file needs.",
    checklist: [
      { title: "Passport and form", detail: "A valid passport, the form filled in and signed, and photos." },
      { title: "Travel insurance", detail: "Cover of at least €30,000 for the whole stay." },
      { title: "Bookings", detail: "A return flight reservation, and a hotel or an invitation letter." },
      { title: "Itinerary", detail: "A day-by-day plan, with the same dates on every document." },
      { title: "Work situation", detail: "Employee: work certificate and payslips. Trader: commercial register. Student: school certificate." },
      { title: "Finances", detail: "Bank statements for the last months." },
      { title: "Sponsorship", detail: "If someone else pays for your trip: their sponsorship letter." },
    ],
    rulesTitle: "The common Schengen rules",
    rules: [
      "Stay: at most 90 days in any 180-day period.",
      "When to apply: from 6 months to 15 days before travel.",
      "Visa fee: €90 for adults, €45 for children aged 6 to 12, free under 6, plus the visa centre’s service fee.",
      "Decision: usually within 15 days, up to 45 days.",
      "Apply to the country of your main destination, or to the first country of entry when stays are equal.",
    ],
    moreTitle: "Want to know more?",
    moreSchengen: "Schengen country pages",
    moreServices: "All our services and prices",
  },
};
