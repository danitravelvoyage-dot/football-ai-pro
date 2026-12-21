import type { Locale } from "@/lib/i18n/config";

/**
 * Practical guides for Algerian visa applicants (SEO pages under /{locale}/guides/{slug}).
 * Follow .claude/skills/gta-content-rules: only the common Schengen rules, no promise of a visa or an appointment, no
 * visa-centre provider names, and always "the exact list depends on the consulate".
 */

export type GuideSection = { title: string; text?: string; items?: string[] };
export type GuideCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  card: string;
  intro: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
};
export type Guide = { slug: string; updated: string; copy: Record<Locale, GuideCopy> };

export const GUIDES_UPDATED = "2026-12-21";

export const guidesShared: Record<
  Locale,
  { nav: string; eyebrow: string; hubTitle: string; hubMetaTitle: string; hubMetaDescription: string; hubIntro: string; read: string; updated: string; others: string; all: string; note: string }
> = {
  ar: {
    nav: "أدلة التأشيرة",
    eyebrow: "دليل عملي",
    hubTitle: "أدلة تأشيرة شنغن للجزائريين",
    hubMetaTitle: "أدلة تأشيرة شنغن للجزائريين: الوثائق والتأمين ومدة الإقامة",
    hubMetaDescription: "أدلة واضحة لتحضير ملف تأشيرة شنغن من الجزائر: قائمة الوثائق، تأمين السفر، وقاعدة 90/180 يومًا.",
    hubIntro: "شروحات قصيرة وواضحة لأكثر الأسئلة التي يطرحها المسافرون الجزائريون قبل إيداع ملف تأشيرة شنغن.",
    read: "اقرأ الدليل",
    updated: "آخر تحديث",
    others: "أدلة أخرى",
    all: "كل الأدلة",
    note: "هذا الدليل يشرح القواعد العامة لتأشيرة شنغن. القائمة الدقيقة تحددها القنصلية المعنية، ونتحقق منها معك قبل الإيداع.",
  },
  fr: {
    nav: "Guides visa",
    eyebrow: "Guide pratique",
    hubTitle: "Guides visa Schengen pour les Algériens",
    hubMetaTitle: "Guides visa Schengen pour les Algériens : documents, assurance",
    hubMetaDescription: "Des guides clairs pour préparer un visa Schengen depuis l’Algérie : liste des documents, assurance voyage et règle des 90/180 jours.",
    hubIntro: "Des explications courtes et claires sur les questions que se posent les voyageurs algériens avant de déposer un dossier de visa Schengen.",
    read: "Lire le guide",
    updated: "Mis à jour le",
    others: "Autres guides",
    all: "Tous les guides",
    note: "Ce guide présente les règles communes du visa Schengen. La liste exacte dépend du consulat concerné : nous la vérifions avec vous avant le dépôt.",
  },
  en: {
    nav: "Visa guides",
    eyebrow: "Practical guide",
    hubTitle: "Schengen visa guides for Algerian applicants",
    hubMetaTitle: "Schengen visa guides for Algerians: documents, insurance",
    hubMetaDescription: "Clear guides to prepare a Schengen visa from Algeria: the document checklist, travel insurance and the 90/180-day rule.",
    hubIntro: "Short, clear answers to the questions Algerian travellers ask before they submit a Schengen visa application.",
    read: "Read the guide",
    updated: "Updated",
    others: "Other guides",
    all: "All guides",
    note: "This guide covers the common Schengen visa rules. The exact list depends on the consulate concerned: we check it with you before you submit.",
  },
};

export const guides: Guide[] = [
  {
    slug: "schengen-visa-documents",
    updated: GUIDES_UPDATED,
    copy: {
      ar: {
        metaTitle: "وثائق تأشيرة شنغن من الجزائر: القائمة الكاملة 2026",
        metaDescription: "ما هي الوثائق المطلوبة لتأشيرة شنغن من الجزائر؟ جواز السفر، الصور، التأمين، الحجوزات، الإثبات المالي والمهني، ونصائح لملف مرتب.",
        h1: "وثائق تأشيرة شنغن من الجزائر",
        card: "جواز السفر، الصور، التأمين، الحجز، الإثبات المالي والمهني: القائمة العامة وكيف ترتبها.",
        intro: "ملف شنغن الناقص أو غير المرتب من أكثر أسباب التأخير. هذه هي الوثائق التي تطلبها عادة كل دول شنغن من المسافرين الجزائريين، مع نصائح بسيطة لتحضيرها.",
        sections: [
          {
            title: "الوثائق الأساسية",
            items: [
              "جواز سفر صدر خلال السنوات العشر الأخيرة، صالح ثلاثة أشهر على الأقل بعد تاريخ مغادرة فضاء شنغن، وفيه صفحتان فارغتان على الأقل.",
              "استمارة طلب التأشيرة معبأة وموقعة.",
              "صورة شمسية حديثة بالمقاسات المطلوبة.",
              "تأمين سفر طبي لا يقل عن 30,000 يورو، صالح في كل دول شنغن طوال مدة الإقامة.",
              "نسخ من التأشيرات السابقة إن وجدت.",
            ],
          },
          {
            title: "إثبات الغرض من السفر والإقامة",
            items: [
              "حجز فندق أو شهادة إيواء أو دعوة حسب نوع الزيارة.",
              "حجز تذكرة ذهاب وإياب (حجز وليس بالضرورة تذكرة مدفوعة).",
              "برنامج الرحلة إذا كنت ستزور أكثر من بلد.",
            ],
          },
          {
            title: "الإثبات المالي والمهني",
            items: [
              "كشف حساب بنكي للأشهر الأخيرة يبين قدرتك على تغطية مصاريف الرحلة.",
              "للموظف: شهادة عمل، كشوف الرواتب، ورخصة العطلة.",
              "للتاجر أو صاحب نشاط: السجل التجاري والوثائق الجبائية.",
              "للطالب: شهادة مدرسية، وللمتقاعد: إثبات المعاش.",
            ],
          },
          {
            title: "الرسوم والآجال",
            text: "رسوم التأشيرة 90 يورو للبالغ و45 يورو للطفل من 6 إلى 12 سنة، ومجانية لمن هم دون 6 سنوات، وتضاف إليها رسوم خدمة مركز التأشيرة. يمكن إيداع الطلب من 6 أشهر إلى 15 يومًا قبل السفر، وغالبًا يصدر القرار خلال 15 يومًا وقد يصل إلى 45 يومًا. الطلب يودع لدى قنصلية بلد الوجهة الرئيسية.",
          },
        ],
        faq: [
          { q: "هل القائمة نفسها لكل دول شنغن؟", a: "الوثائق الأساسية مشتركة، لكن كل قنصلية قد تطلب وثائق إضافية. لذلك نتحقق معك من القائمة الدقيقة للقنصلية المعنية قبل الإيداع." },
          { q: "هل يجب شراء تذكرة الطائرة قبل التأشيرة؟", a: "في أغلب الحالات يكفي حجز تذكرة ذهاب وإياب دون دفع ثمنها كاملًا. نساعدك في تحضير الحجز المناسب." },
          { q: "هل تضمنون قبول الملف؟", a: "لا. القرار تتخذه القنصلية وحدها. دورنا هو مساعدتك في تحضير ملف كامل ومرتب." },
        ],
      },
      fr: {
        metaTitle: "Documents visa Schengen depuis l’Algérie : la liste 2026",
        metaDescription: "Quels documents pour un visa Schengen depuis l’Algérie ? Passeport, photos, assurance, réservations, justificatifs financiers et professionnels.",
        h1: "Documents pour un visa Schengen depuis l’Algérie",
        card: "Passeport, photos, assurance, réservations, justificatifs financiers et professionnels : la liste commune et comment l’organiser.",
        intro: "Un dossier Schengen incomplet ou mal classé est l’une des premières causes de retard. Voici les documents que demandent en général tous les pays Schengen aux voyageurs algériens, avec des conseils simples pour les préparer.",
        sections: [
          {
            title: "Les documents de base",
            items: [
              "Un passeport délivré depuis moins de 10 ans, valable au moins 3 mois après la date de sortie de l’espace Schengen, avec au moins deux pages vierges.",
              "Le formulaire de demande de visa rempli et signé.",
              "Une photo d’identité récente au format demandé.",
              "Une assurance voyage médicale d’au moins 30 000 €, valable dans tout l’espace Schengen pendant tout le séjour.",
              "Les copies de vos anciens visas, si vous en avez.",
            ],
          },
          {
            title: "Le but du voyage et l’hébergement",
            items: [
              "Une réservation d’hôtel, une attestation d’accueil ou une invitation selon le type de visite.",
              "Une réservation de vol aller-retour (une réservation, pas forcément un billet payé).",
              "Un itinéraire si vous visitez plusieurs pays.",
            ],
          },
          {
            title: "Les justificatifs financiers et professionnels",
            items: [
              "Des relevés bancaires des derniers mois, qui montrent que vous pouvez couvrir le voyage.",
              "Salarié : attestation de travail, fiches de paie et titre de congé.",
              "Commerçant ou indépendant : registre du commerce et documents fiscaux.",
              "Étudiant : certificat de scolarité. Retraité : justificatif de pension.",
            ],
          },
          {
            title: "Frais et délais",
            text: "Les frais de visa sont de 90 € pour un adulte et de 45 € pour un enfant de 6 à 12 ans, gratuits avant 6 ans, plus les frais de service du centre de visa. La demande se dépose de 6 mois à 15 jours avant le voyage. La décision arrive en général en 15 jours, et parfois jusqu’à 45 jours. On dépose auprès du consulat de la destination principale.",
          },
        ],
        faq: [
          { q: "La liste est-elle la même pour tous les pays Schengen ?", a: "Les documents de base sont communs, mais chaque consulat peut en demander d’autres. Nous vérifions avec vous la liste exacte du consulat concerné avant le dépôt." },
          { q: "Faut-il acheter le billet d’avion avant le visa ?", a: "Dans la plupart des cas, une réservation aller-retour suffit, sans payer le billet en entier. Nous vous aidons à préparer la bonne réservation." },
          { q: "Garantissez-vous l’acceptation du dossier ?", a: "Non. La décision appartient au consulat seul. Notre rôle est de vous aider à préparer un dossier complet et bien organisé." },
        ],
      },
      en: {
        metaTitle: "Schengen visa documents from Algeria: the 2026 checklist",
        metaDescription: "Which documents do you need for a Schengen visa from Algeria? Passport, photos, insurance, bookings, financial and work proof, and tips.",
        h1: "Schengen visa documents for Algerian applicants",
        card: "Passport, photos, insurance, bookings, financial and work proof: the common list and how to organise it.",
        intro: "An incomplete or badly ordered Schengen file is one of the most common causes of delay. These are the documents all Schengen countries usually ask Algerian travellers for, with simple tips to prepare them.",
        sections: [
          {
            title: "The basic documents",
            items: [
              "A passport issued within the last 10 years, valid for at least 3 months after you leave the Schengen area, with at least two blank pages.",
              "The visa application form, filled in and signed.",
              "A recent passport photo in the required format.",
              "Travel medical insurance of at least 30,000 EUR, valid in every Schengen country for the whole stay.",
              "Copies of your previous visas, if you have any.",
            ],
          },
          {
            title: "Purpose of the trip and accommodation",
            items: [
              "A hotel booking, a host’s certificate or an invitation, depending on the visit.",
              "A return flight reservation (a reservation, not necessarily a paid ticket).",
              "An itinerary if you visit several countries.",
            ],
          },
          {
            title: "Financial and work proof",
            items: [
              "Bank statements for the last months, showing you can cover the trip.",
              "Employees: work certificate, payslips and leave approval.",
              "Traders and self-employed: trade register and tax documents.",
              "Students: school certificate. Retired people: pension proof.",
            ],
          },
          {
            title: "Fees and timing",
            text: "The visa fee is 90 EUR for an adult and 45 EUR for a child aged 6 to 12, free under 6, plus the visa centre’s service fee. You can apply from 6 months to 15 days before travel. A decision usually comes within 15 days, sometimes up to 45. You apply to the consulate of your main destination.",
          },
        ],
        faq: [
          { q: "Is the list the same for every Schengen country?", a: "The basic documents are common, but each consulate can ask for more. We check the exact list of the consulate concerned with you before you submit." },
          { q: "Do I need to buy the plane ticket before the visa?", a: "In most cases a return reservation is enough, without paying the full ticket. We help you prepare the right reservation." },
          { q: "Do you guarantee the application will be accepted?", a: "No. The decision belongs to the consulate alone. Our role is to help you prepare a complete, well-organised file." },
        ],
      },
    },
  },
  {
    slug: "schengen-travel-insurance",
    updated: GUIDES_UPDATED,
    copy: {
      ar: {
        metaTitle: "تأمين السفر لتأشيرة شنغن: شرط 30,000 يورو بالتفصيل",
        metaDescription: "تأمين السفر إلزامي لتأشيرة شنغن: تغطية 30,000 يورو على الأقل، صالح في كل دول شنغن وطوال الإقامة. ماذا يجب أن يغطي وكيف تختاره.",
        h1: "تأمين السفر لتأشيرة شنغن",
        card: "30,000 يورو على الأقل، كل دول شنغن، كل مدة الإقامة: ما يجب أن يغطيه التأمين وكيف تتحقق منه.",
        intro: "تأمين السفر الطبي وثيقة إلزامية في كل ملف تأشيرة شنغن. التأمين غير المطابق للشروط قد يؤدي إلى رفض الملف أو طلب وثائق إضافية، لذلك يجب التحقق منه قبل الإيداع.",
        sections: [
          {
            title: "الشروط الأساسية",
            items: [
              "مبلغ تغطية لا يقل عن 30,000 يورو.",
              "صالح في كل دول شنغن، وليس في بلد واحد فقط.",
              "يغطي كل مدة الإقامة، من يوم الدخول إلى يوم الخروج.",
              "يغطي العلاج الطبي الاستعجالي، الاستشفاء، والإعادة إلى الوطن لأسباب طبية.",
            ],
          },
          {
            title: "كيف تتحقق من شهادة التأمين",
            items: [
              "اسمك كما هو مكتوب في جواز السفر.",
              "تواريخ البداية والنهاية تطابق تواريخ الرحلة والحجوزات.",
              "ذكر عبارة شنغن ومبلغ التغطية بوضوح.",
              "اسم شركة التأمين ووسيلة للتواصل معها.",
            ],
          },
          {
            title: "نصائح عملية",
            text: "اختر شركة تأمين معروفة وتأكد من أن الشهادة تذكر صراحة التغطية في فضاء شنغن. إذا تغيرت تواريخ الرحلة، عدّل التأمين أيضًا حتى تبقى كل الوثائق متطابقة.",
          },
        ],
        faq: [
          { q: "هل يكفي تأمين بأقل من 30,000 يورو؟", a: "لا. 30,000 يورو هو الحد الأدنى المطلوب في كل دول شنغن." },
          { q: "هل يجب أن يغطي التأمين كل الرحلة؟", a: "نعم، يجب أن يغطي كل أيام الإقامة في فضاء شنغن، من الدخول إلى الخروج." },
          { q: "هل تبيعون التأمين؟", a: "نساعدك في التحقق من أن تأمينك يطابق الشروط ويتطابق مع باقي وثائق الملف. القرار النهائي في الملف يعود للقنصلية." },
        ],
      },
      fr: {
        metaTitle: "Assurance voyage visa Schengen : 30 000 € et ce qu’elle couvre",
        metaDescription: "L’assurance voyage est obligatoire pour un visa Schengen : au moins 30 000 €, valable dans tout l’espace Schengen et tout le séjour. Ce qu’elle doit couvrir.",
        h1: "L’assurance voyage pour un visa Schengen",
        card: "Au moins 30 000 €, tout l’espace Schengen, tout le séjour : ce que l’assurance doit couvrir et comment la vérifier.",
        intro: "L’assurance voyage médicale est obligatoire dans tout dossier de visa Schengen. Une assurance qui ne respecte pas les règles peut entraîner un refus ou une demande de documents en plus : il faut donc la vérifier avant le dépôt.",
        sections: [
          {
            title: "Les conditions de base",
            items: [
              "Une couverture d’au moins 30 000 €.",
              "Valable dans tous les pays Schengen, pas dans un seul pays.",
              "Couvre tout le séjour, du jour d’entrée au jour de sortie.",
              "Couvre les soins médicaux d’urgence, l’hospitalisation et le rapatriement pour raison médicale.",
            ],
          },
          {
            title: "Comment vérifier l’attestation",
            items: [
              "Votre nom exactement comme sur le passeport.",
              "Des dates de début et de fin qui correspondent au voyage et aux réservations.",
              "La mention de l’espace Schengen et du montant de la couverture, bien lisibles.",
              "Le nom de l’assureur et un moyen de le contacter.",
            ],
          },
          {
            title: "Conseils pratiques",
            text: "Choisissez un assureur connu et vérifiez que l’attestation mentionne clairement la couverture dans l’espace Schengen. Si les dates du voyage changent, modifiez aussi l’assurance pour que tous les documents restent cohérents.",
          },
        ],
        faq: [
          { q: "Une assurance de moins de 30 000 € suffit-elle ?", a: "Non. 30 000 € est le minimum demandé par tous les pays Schengen." },
          { q: "L’assurance doit-elle couvrir tout le voyage ?", a: "Oui, elle doit couvrir tous les jours passés dans l’espace Schengen, de l’entrée à la sortie." },
          { q: "Vendez-vous l’assurance ?", a: "Nous vous aidons à vérifier que votre assurance respecte les règles et correspond aux autres documents du dossier. La décision finale appartient au consulat." },
        ],
      },
      en: {
        metaTitle: "Schengen visa travel insurance: the 30,000 EUR rule explained",
        metaDescription: "Travel insurance is required for a Schengen visa: at least 30,000 EUR, valid in every Schengen country for the whole stay. What it must cover.",
        h1: "Travel insurance for a Schengen visa",
        card: "At least 30,000 EUR, the whole Schengen area, the whole stay: what the insurance must cover and how to check it.",
        intro: "Travel medical insurance is required in every Schengen visa application. Insurance that does not meet the rules can lead to a refusal or a request for more documents, so check it before you submit.",
        sections: [
          {
            title: "The basic conditions",
            items: [
              "Cover of at least 30,000 EUR.",
              "Valid in every Schengen country, not in one country only.",
              "Covers the whole stay, from the day you enter to the day you leave.",
              "Covers emergency medical care, hospital stays and medical repatriation.",
            ],
          },
          {
            title: "How to check the certificate",
            items: [
              "Your name exactly as in your passport.",
              "Start and end dates that match the trip and the bookings.",
              "A clear mention of the Schengen area and the amount of cover.",
              "The insurer’s name and a way to contact them.",
            ],
          },
          {
            title: "Practical tips",
            text: "Choose a well-known insurer and check that the certificate clearly states Schengen-wide cover. If your travel dates change, change the insurance too, so every document stays consistent.",
          },
        ],
        faq: [
          { q: "Is insurance below 30,000 EUR enough?", a: "No. 30,000 EUR is the minimum every Schengen country asks for." },
          { q: "Must the insurance cover the whole trip?", a: "Yes, it must cover every day you spend in the Schengen area, from entry to exit." },
          { q: "Do you sell insurance?", a: "We help you check that your insurance meets the rules and matches the other documents in the file. The final decision belongs to the consulate." },
        ],
      },
    },
  },
  {
    slug: "schengen-90-180-rule",
    updated: GUIDES_UPDATED,
    copy: {
      ar: {
        metaTitle: "قاعدة 90/180 يومًا في شنغن: كيف تحسب مدة إقامتك",
        metaDescription: "تأشيرة شنغن القصيرة تسمح بـ90 يومًا كحد أقصى خلال أي فترة 180 يومًا. شرح بسيط مع مثال لحساب أيامك وتجنب تجاوز المدة.",
        h1: "قاعدة 90/180 يومًا في شنغن",
        card: "90 يومًا كحد أقصى في أي فترة 180 يومًا: كيف تحسب أيامك ولماذا لا يجب تجاوزها.",
        intro: "تأشيرة شنغن قصيرة المدة لا تسمح بالبقاء طوال مدة صلاحيتها. القاعدة هي 90 يومًا كحد أقصى خلال أي فترة 180 يومًا، في كل دول شنغن مجتمعة.",
        sections: [
          {
            title: "كيف تعمل القاعدة",
            items: [
              "في أي يوم من رحلتك، انظر إلى الـ180 يومًا السابقة.",
              "اجمع كل الأيام التي قضيتها في فضاء شنغن خلال تلك الفترة.",
              "يوم الدخول ويوم الخروج يحسبان كيومين كاملين.",
              "يجب ألا يتجاوز المجموع 90 يومًا، مهما كان عدد الدول التي زرتها.",
            ],
          },
          {
            title: "مثال بسيط",
            text: "إذا قضيت 60 يومًا في فرنسا ثم عدت إلى الجزائر، فلم يبق لك إلا 30 يومًا في فضاء شنغن حتى تخرج تلك الأيام الـ60 من فترة الـ180 يومًا. صلاحية التأشيرة شيء، وعدد الأيام المسموح به شيء آخر: التأشيرة قد تكون صالحة سنة كاملة، لكن القاعدة تبقى 90 يومًا في كل 180.",
          },
          {
            title: "أين تودع الطلب",
            text: "يودع الطلب لدى قنصلية البلد الذي ستقضي فيه أطول مدة. إذا كانت المدد متساوية، يودع لدى قنصلية أول بلد تدخله. تجاوز المدة المسموح بها قد يؤثر على طلباتك القادمة.",
          },
        ],
        faq: [
          { q: "هل الـ90 يومًا لكل بلد؟", a: "لا. الـ90 يومًا تحسب لكل فضاء شنغن مجتمعًا، وليس لكل بلد على حدة." },
          { q: "تأشيرتي صالحة سنة، هل أبقى سنة؟", a: "لا. حتى مع تأشيرة متعددة الدخول صالحة سنة، تبقى القاعدة 90 يومًا كحد أقصى خلال أي 180 يومًا." },
          { q: "ماذا يحدث إذا تجاوزت المدة؟", a: "تجاوز المدة مخالفة لقواعد شنغن وقد يؤثر على طلبات التأشيرة القادمة. احسب أيامك قبل كل رحلة." },
        ],
      },
      fr: {
        metaTitle: "Règle des 90/180 jours Schengen : comment compter son séjour",
        metaDescription: "Le visa Schengen court séjour permet 90 jours au plus sur toute période de 180 jours. Explication simple et exemple pour compter vos jours.",
        h1: "La règle des 90/180 jours dans l’espace Schengen",
        card: "90 jours au plus sur toute période de 180 jours : comment compter vos jours et pourquoi ne pas dépasser.",
        intro: "Un visa Schengen court séjour ne permet pas de rester pendant toute sa durée de validité. La règle est de 90 jours au plus sur toute période de 180 jours, pour l’ensemble des pays Schengen.",
        sections: [
          {
            title: "Comment fonctionne la règle",
            items: [
              "À n’importe quel jour de votre voyage, regardez les 180 jours précédents.",
              "Additionnez tous les jours passés dans l’espace Schengen sur cette période.",
              "Le jour d’entrée et le jour de sortie comptent chacun comme un jour entier.",
              "Le total ne doit pas dépasser 90 jours, quel que soit le nombre de pays visités.",
            ],
          },
          {
            title: "Un exemple simple",
            text: "Si vous avez passé 60 jours en France puis êtes rentré en Algérie, il ne vous reste que 30 jours dans l’espace Schengen tant que ces 60 jours restent dans la période de 180 jours. La validité du visa et le nombre de jours autorisés sont deux choses différentes : un visa peut être valable un an, la règle reste 90 jours sur 180.",
          },
          {
            title: "Où déposer la demande",
            text: "La demande se dépose auprès du consulat du pays où vous passerez le plus de temps. Si les durées sont égales, auprès du consulat du premier pays d’entrée. Dépasser la durée autorisée peut peser sur vos prochaines demandes.",
          },
        ],
        faq: [
          { q: "Les 90 jours sont-ils par pays ?", a: "Non. Les 90 jours se comptent pour tout l’espace Schengen, pas pays par pays." },
          { q: "Mon visa est valable un an : puis-je rester un an ?", a: "Non. Même avec un visa à entrées multiples valable un an, la règle reste 90 jours au plus sur toute période de 180 jours." },
          { q: "Que se passe-t-il si je dépasse ?", a: "Dépasser la durée autorisée est une infraction aux règles Schengen et peut peser sur vos prochaines demandes de visa. Comptez vos jours avant chaque voyage." },
        ],
      },
      en: {
        metaTitle: "Schengen 90/180-day rule: how to count your stay",
        metaDescription: "A short-stay Schengen visa allows at most 90 days in any 180-day period. A simple explanation with an example to count your days.",
        h1: "The Schengen 90/180-day rule",
        card: "At most 90 days in any 180-day period: how to count your days and why you should not overstay.",
        intro: "A short-stay Schengen visa does not let you stay for its whole validity. The rule is at most 90 days in any 180-day period, across all Schengen countries together.",
        sections: [
          {
            title: "How the rule works",
            items: [
              "On any day of your trip, look back at the previous 180 days.",
              "Add up every day you spent in the Schengen area in that period.",
              "The day you enter and the day you leave each count as a full day.",
              "The total must not go over 90 days, however many countries you visit.",
            ],
          },
          {
            title: "A simple example",
            text: "If you spent 60 days in France and went back to Algeria, you have only 30 days left in the Schengen area while those 60 days stay inside the 180-day window. Visa validity and allowed days are two different things: a visa can be valid for a year, and the rule is still 90 days in 180.",
          },
          {
            title: "Where to apply",
            text: "You apply to the consulate of the country where you will spend the most time. If the stays are equal, you apply to the consulate of the first country you enter. Overstaying can count against your future applications.",
          },
        ],
        faq: [
          { q: "Are the 90 days per country?", a: "No. The 90 days count for the whole Schengen area, not country by country." },
          { q: "My visa is valid for a year: can I stay a year?", a: "No. Even with a one-year multiple-entry visa, the rule is still at most 90 days in any 180-day period." },
          { q: "What happens if I overstay?", a: "Overstaying breaks the Schengen rules and can count against your future visa applications. Count your days before every trip." },
        ],
      },
    },
  },
];

export const guideSlugs = guides.map((g) => g.slug);

export function findGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

/** The guide slug of a /{locale}/guides/{slug} path, or null (used by the middleware to answer 404). */
export function guidePageSlug(pathname: string): string | null {
  const m = pathname.match(/^\/(ar|fr|en)\/guides\/([^/]+)\/?$/);
  return m ? m[2] : null;
}
