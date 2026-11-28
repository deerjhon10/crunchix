import { Injectable } from '@angular/core';

export type Language = 'fr' | 'en' | 'de' | 'ar';

const STORAGE_KEY = 'amdal_lang';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  public currentLang: Language = 'fr';

  private dictionary: Record<string, Record<Language, string>> = {
    // --- NAVIGATION & TOP BAR ---
    'nav.promo': {
      fr: 'Offre B2B · Découvrez CRUNCHIX & Caffè L’Antico 1909 →',
      en: 'B2B Offer · Discover CRUNCHIX & Caffè L’Antico 1909 →',
      de: 'B2B-Angebot · Entdecken Sie CRUNCHIX & Caffè L’Antico 1909 →',
      ar: 'عرض مهني · اكتشفوا CRUNCHIX و Caffè L’Antico 1909 →'
    },
    'nav.home': {
      fr: 'Accueil',
      en: 'Home',
      de: 'Startseite',
      ar: 'الرئيسية'
    },
    'nav.services': {
      fr: 'Services',
      en: 'Services',
      de: 'Leistungen',
      ar: 'الخدمات'
    },
    'nav.quality': {
      fr: 'Qualité & Conformité',
      en: 'Quality & Compliance',
      de: 'Qualität & Konformität',
      ar: 'الجودة والمطابقة'
    },
    'nav.products': {
      fr: 'Nos Produits',
      en: 'Our Products',
      de: 'Unsere Produkte',
      ar: 'منتجاتنا'
    },
    'nav.contact': {
      fr: 'Contact / Devis',
      en: 'Contact / Quote',
      de: 'Angebot anfordern',
      ar: 'اتصل بنا / طلب عرض'
    },
    'nav.partner': {
      fr: 'Demander un devis',
      en: 'Request a quote',
      de: 'Angebot anfordern',
      ar: 'طلب عرض أسعار'
    },

    // --- FOOTER ---
    'footer.slogan': {
      fr: 'Produits. Livrés. Garantis.',
      en: 'Products. Delivered. Guaranteed.',
      de: 'Produkte. Geliefert. Garantiert.',
      ar: 'منتجات. مُسلّمة. مضمونة.'
    },
    'footer.desc': {
      fr: 'Production et distribution alimentaire. France et international.',
      en: 'Food production and distribution. France and international.',
      de: 'Lebensmittelentwicklung und B2B-Vertrieb. Frankreich und international.',
      ar: 'إنتاج وتوزيع المواد الغذائية. في فرنسا ودولياً.'
    },
    'footer.discover': {
      fr: 'DÉCOUVRIR',
      en: 'DISCOVER',
      de: 'ENTDECKEN',
      ar: 'اكتشف'
    },
    'footer.brands': {
      fr: 'NOS MARQUES',
      en: 'OUR BRANDS',
      de: 'UNSERE MARKEN',
      ar: 'علاماتنا التجارية'
    },
    'footer.crunchix_link': {
      fr: 'CRUNCHIX — Snacks cuits au four',
      en: 'CRUNCHIX — Oven-baked snacks',
      de: 'CRUNCHIX — Im Ofen gebackene Snacks',
      ar: 'CRUNCHIX — مقرمشات مخبوزة'
    },
    'footer.lantico_link': {
      fr: 'CAFFÈ L’ANTICO 1909 — Espresso',
      en: 'CAFFÈ L’ANTICO 1909 — Espresso',
      de: 'CAFFÈ L’ANTICO 1909 — Italienischer Espresso',
      ar: 'CAFFÈ L’ANTICO 1909 — إسبريسو'
    },
    'footer.format_pro': {
      fr: 'Format Pro 12 × 150 g',
      en: 'Pro Carton 12 × 150 g',
      de: 'Profi-Karton 12 × 150 g',
      ar: 'كرتون احترافي 12 × 150 غ'
    },
    'footer.exchange': {
      fr: 'ÉCHANGEONS',
      en: 'LET’S TALK',
      de: 'KONTAKT',
      ar: 'لنتواصل'
    },
    'footer.location': {
      fr: 'Île-de-France, France',
      en: 'Île-de-France, France',
      de: 'Île-de-France, Frankreich',
      ar: 'إيل دو فرانس، فرنسا'
    },
    'footer.catalog_label': {
      fr: 'CATALOGUE',
      en: 'CATALOG',
      de: 'SORTIMENT',
      ar: 'الكتالوج'
    },
    'footer.legal': {
      fr: 'Mentions légales',
      en: 'Legal notice',
      de: 'Impressum',
      ar: 'إشعار قانوني'
    },
    'footer.privacy': {
      fr: 'Confidentialité',
      en: 'Privacy policy',
      de: 'Datenschutz',
      ar: 'الخصوصية'
    },

    // --- PRODUCT GRID & BADGES ---
    'prod.badge.baked': {
      fr: 'Gebacken / Baked · Non Frit',
      en: 'Oven-Baked · Non-Fried',
      de: 'Gebacken · Nicht frittiert',
      ar: 'مخبوز · غير مقلي'
    },
    'prod.badge.baked_short': {
      fr: 'Cuit au four · Non frit',
      en: 'Oven-baked · Non-fried',
      de: 'Gebacken / Nicht frittiert',
      ar: 'مخبوز · غير مقلي'
    },
    'prod.badge.vegan': { fr: '100% Vegan', en: '100% Vegan', de: '100% Vegan', ar: 'نباتي 100%' },
    'prod.badge.iso': { fr: 'ISO 22000', en: 'ISO 22000', de: 'ISO 22000', ar: 'ISO 22000' },
    'grid.pack_info': {
      fr: '150 g · 12 / carton',
      en: '150 g · 12 / carton',
      de: '150 g · 12 / Karton',
      ar: '150 غ · 12 / كرتون'
    },
    'grid.view_sheet': {
      fr: 'Fiche produit',
      en: 'Product sheet',
      de: 'Produktdatenblatt',
      ar: 'بطاقة المنتج'
    },

    // --- HOME PAGE ---
    'home.hero.pill': {
      fr: 'LA GAMME ALIMENTAIRE B2B · FRANCE & EXPORT',
      en: 'THE B2B FOOD SUITE · FRANCE & EXPORT',
      de: 'B2B-LEBENSMITTELSORTIMENT · FRANKREICH & EXPORT',
      ar: 'مجموعة المنتجات الغذائية B2B · فرنسا والتصدير'
    },
    'home.hero.title1': { fr: 'Produits.', en: 'Products.', de: 'Produkte.', ar: 'منتجات.' },
    'home.hero.title2': { fr: 'Livrés.', en: 'Delivered.', de: 'Geliefert.', ar: 'مُسلّمة.' },
    'home.hero.title3': { fr: 'Garantis.', en: 'Guaranteed.', de: 'Garantiert.', ar: 'مضمونة.' },
    'home.hero.b2b_headline': {
      fr: 'Développement et distribution de produits alimentaires innovants pour les professionnels en France et à l’international.',
      en: 'Development and distribution of innovative food products for professionals in France and internationally.',
      de: 'Entwicklung und B2B-Vertrieb innovativer Lebensmittelprodukte für den Handel und Großhandel in Frankreich und international.',
      ar: 'تطوير وتوزيع منتجات غذائية مبتكرة للمحترفين في فرنسا وعلى الصعيد الدولي.'
    },
    'home.hero.catalog_btn': {
      fr: 'Découvrir nos produits',
      en: 'Explore our products',
      de: 'Produkte entdecken',
      ar: 'استكشف منتجاتنا'
    },
    'home.hero.quote_btn': {
      fr: 'Demander un devis B2B',
      en: 'Request a B2B quote',
      de: 'B2B-Angebot anfordern',
      ar: 'طلب عرض أسعار B2B'
    },
    'home.device.format': { fr: 'FORMAT', en: 'FORMAT', de: 'GEBINDE', ar: 'الحجم' },
    'home.device.logistics': { fr: 'LOGISTIQUE', en: 'LOGISTICS', de: 'LOGISTIK', ar: 'اللوجستيك' },
    'home.device.corn': { fr: '100% MAÏS', en: '100% CORN', de: '100% MAIS', ar: '100% ذرة' },
    'home.device.carton_val': { fr: '1,8 kg / carton', en: '1.8 kg / carton', de: '1,8 kg / Karton', ar: '1.8 كغ / كرتون' },
    'home.marquee.label': {
      fr: 'PRÉSENTS EN FRANCE & SUR LES MARCHÉS INTERNATIONAUX',
      en: 'DISTRIBUTED IN FRANCE & INTERNATIONAL MARKETS',
      de: 'VERTRIEB IN FRANKREICH & AUF INTERNATIONALEN MÄRKTEN',
      ar: 'حضور في فرنسا والأسواق الدولية'
    },
    'home.kpi.1.tag': { fr: '01 // VEGAN & BAKED', en: '01 // VEGAN & BAKED', de: '01 // VEGAN & GEBACKEN', ar: '01 // نباتي ومخبوز' },
    'home.kpi.1.title': { fr: '100% Vegan & Baked', en: '100% Vegan & Baked', de: '100% Vegan & Gebacken', ar: 'نباتي 100% ومخبوز' },
    'home.kpi.1.desc': {
      fr: 'Snacks cuits au four sans friture, formulation végétale maîtrisée.',
      en: 'Oven-baked non-fried snacks with controlled plant-based formulation.',
      de: 'Im Ofen gebackene Snacks ohne Frittieren, rein pflanzliche Rezeptur.',
      ar: 'مقرمشات مخبوزة في الفرن بدون قلي وبتركيبة نباتية متقنة.'
    },
    'home.kpi.2.tag': { fr: '02 // SÉCURITÉ', en: '02 // FOOD SAFETY', de: '02 // SICHERHEIT', ar: '02 // السلامة' },
    'home.kpi.2.title': { fr: 'Certifié ISO 22000', en: 'ISO 22000 Certified', de: 'ISO 22000 Zertifiziert', ar: 'معتمد ISO 22000' },
    'home.kpi.2.desc': {
      fr: 'Sécurité alimentaire HACCP, codification GS1/EAN-13 et norme INCO.',
      en: 'HACCP food safety, GS1/EAN-13 barcoding, and EU INCO compliance.',
      de: 'HACCP-Lebensmittelsicherheit, GS1/EAN-13-Codierung und EU-LMIV (INCO).',
      ar: 'سلامة غذائية HACCP وترميز GS1/EAN-13 ومطابقة للمعايير الأوروبية.'
    },
    'home.kpi.3.tag': { fr: '03 // BRAND DEVELOPER', en: '03 // BRAND DEVELOPER', de: '03 // MARKENENTWICKLER', ar: '03 // مطوّر علامات' },
    'home.kpi.3.title': { fr: 'Marque Française', en: 'French Brand', de: 'Französische Marke', ar: 'علامة فرنسية' },
    'home.kpi.3.desc': {
      fr: 'Développeur et distributeur de CRUNCHIX & solutions sur mesure MDD.',
      en: 'Brand developer & distributor of CRUNCHIX and custom private-label solutions.',
      de: 'Entwickler & Distributor von CRUNCHIX sowie maßgeschneiderten Eigenmarken (Private Label).',
      ar: 'مطور وموزع لعلامة CRUNCHIX وحلول العلامات الخاصة.'
    },
    'home.kpi.4.tag': { fr: '04 // LOGISTIQUE', en: '04 // LOGISTICS', de: '04 // LOGISTIK', ar: '04 // اللوجستيك' },
    'home.kpi.4.title': { fr: 'Export France & International', en: 'France & Global Export', de: 'Frankreich & Internationaler Export', ar: 'تصدير فرنسا ودولياً' },
    'home.kpi.4.desc': {
      fr: 'Cartons 12×150 g, palettes Euro et dossier douanier export complet.',
      en: '12×150 g cartons, Euro pallets, and complete export documentation.',
      de: '12×150 g Kartons, Europaletten und vollständige Export-Zolldokumentation.',
      ar: 'كراتين 12×150 غ ومنصات أوروبية وملف جمركي متكامل للتصدير.'
    },
    'home.showcase.subtitle': {
      fr: 'Snacks cuits au four',
      en: 'Oven-baked snacks',
      de: 'Im Ofen gebackene Snacks',
      ar: 'مقرمشات مخبوزة في الفرن'
    },
    'flavor.sweet_pepper': { fr: 'Poivron doux', en: 'Sweet Pepper', de: 'Paprika Mild', ar: 'فلفل حلو' },
    'flavor.cheddar': { fr: 'Cheddar', en: 'Cheddar', de: 'Cheddar', ar: 'جبنة شيدر' },
    'flavor.hot_fire': { fr: 'Piment intense', en: 'Hot Fire', de: 'Hot Fire (Scharf)', ar: 'فلفل حار قوي' },
    'home.partner.eyebrow': {
      fr: 'LE PARTENAIRE DE VOTRE OFFRE',
      en: 'YOUR OFFER PARTNER',
      de: 'IHR B2B-SORTIMENTSPARTNER',
      ar: 'شريك عرضك التجاري'
    },
    'home.partner.title1': { fr: 'Des produits.', en: 'Products.', de: 'Starke Produkte.', ar: 'منتجات.' },
    'home.partner.title2': { fr: 'Un partenaire pour les développer.', en: 'A partner to develop them.', de: 'Ein Partner für Ihr Wachstum.', ar: 'شريك لتطويرها.' },
    'home.partner.summary': {
      fr: 'AMDAL FOOD développe sa propre marque et distribue des gammes alimentaires auprès des professionnels. Notre objectif : construire des collaborations commerciales durables.',
      en: 'AMDAL FOOD develops its own brand and distributes food ranges to professionals. Our goal: building lasting commercial collaborations.',
      de: 'AMDAL FOOD entwickelt eigene Lebensmittelmarken und beliefert gewerbliche Partner. Unser Ziel: langfristige und verlässliche Handelsbeziehungen.',
      ar: 'تطور AMDAL FOOD علامتها الخاصة وتوزع تشكيلات غذائية للمحترفين. هدفنا: بناء شراكات تجارية مستدامة.'
    },
    'home.card1.title1': { fr: 'Une offre', en: 'A clear', de: 'Ein klares', ar: 'عرض' },
    'home.card1.title2': { fr: 'claire.', en: 'offer.', de: 'Sortiment.', ar: 'واضح.' },
    'home.card1.desc': {
      fr: 'CRUNCHIX et d’autres gammes alimentaires choisies pour répondre aux besoins des professionnels.',
      en: 'CRUNCHIX and other selected food ranges to meet the needs of professionals.',
      de: 'CRUNCHIX und ausgewählte Lebensmittel-Linien, zugeschnitten auf den Lebensmittelhandel.',
      ar: 'CRUNCHIX وتشكيلات غذائية أخرى مختارة لتلبية احتياجات المحترفين.'
    },
    'home.card2.title1': { fr: 'Une distribution', en: 'Direct', de: 'Direkter', ar: 'توزيع' },
    'home.card2.title2': { fr: 'directe.', en: 'distribution.', de: 'Vertrieb.', ar: 'مباشر.' },
    'home.card2.desc': {
      fr: 'Une commercialisation auprès des enseignes, distributeurs, grossistes et détaillants.',
      en: 'Marketing to retail chains, distributors, wholesalers, and retailers.',
      de: 'Direktbelieferung von Handelsketten, Distributoren, Großhändlern und Einzelhändlern.',
      ar: 'تسويق مباشر للمتاجر الكبرى، الموزعين، تجار الجملة والتجزئة.'
    },
    'home.card3.title1': { fr: 'Une relation', en: 'A lasting', de: 'Eine nachhaltige', ar: 'علاقة' },
    'home.card3.title2': { fr: 'durable.', en: 'relationship.', de: 'Partnerschaft.', ar: 'مستدامة.' },
    'home.card3.desc': {
      fr: 'Des échanges clairs et un accompagnement commercial pour développer votre référencement.',
      en: 'Clear communication and commercial support to grow your product listing.',
      de: 'Klare Konditionen und aktive Vertriebsbegleitung für Ihre Listung.',
      ar: 'تواصل واضح ومواكبة تجارية لتطوير إدراج منتجاتكم.'
    },
    'home.offer.eyebrow': { fr: 'NOTRE OFFRE', en: 'OUR OFFER', de: 'UNSER SORTIMENT', ar: 'عرضنا' },
    'home.offer.title': {
      fr: 'CRUNCHIX, notre marque de snacks.',
      en: 'CRUNCHIX, our snack brand.',
      de: 'CRUNCHIX, unsere eigene Snack-Marke.',
      ar: 'CRUNCHIX، علامتنا التجارية للمقرمشات.'
    },
    'home.offer.subtitle': {
      fr: 'Une marque développée par AMDAL FOOD pour les circuits de distribution.',
      en: 'A brand developed by AMDAL FOOD for distribution channels.',
      de: 'Eine von AMDAL FOOD für den modernen Handel entwickelte Marke.',
      ar: 'علامة تجارية طورتها AMDAL FOOD لقنوات التوزيع.'
    },
    'home.offer.panel_eyebrow': {
      fr: 'UNE MARQUE AMDAL FOOD',
      en: 'AN AMDAL FOOD BRAND',
      de: 'EINE MARKE VON AMDAL FOOD',
      ar: 'علامة تجارية من AMDAL FOOD'
    },
    'home.offer.details_desc': {
      fr: 'Des bâtonnets de maïs proposés dans un conditionnement professionnel, avec une commercialisation directe par AMDAL FOOD.',
      en: 'Corn sticks offered in professional packaging, directly marketed by AMDAL FOOD.',
      de: 'Gebackene Maissticks im professionellen Handelsgebinde mit direktem B2B-Vertrieb durch AMDAL FOOD.',
      ar: 'أصابع ذرة مقرمشة مقدمة في تعبئة احترافية، مع تسويق مباشر من طرف AMDAL FOOD.'
    },
    'home.offer.packs': { fr: 'paquets par carton', en: 'packs per carton', de: 'Beutel pro Karton', ar: 'كيساً في الكرتون' },
    'home.offer.per_carton': { fr: 'par carton', en: 'per carton', de: 'pro Karton (Nettogewicht)', ar: 'لكل كرتون' },
    'home.offer.discover_btn': { fr: 'Découvrir CRUNCHIX', en: 'Discover CRUNCHIX', de: 'CRUNCHIX entdecken', ar: 'اكتشف CRUNCHIX' },
    'home.dist.eyebrow': {
      fr: 'DISTRIBUTION & ACCOMPAGNEMENT',
      en: 'DISTRIBUTION & SUPPORT',
      de: 'VERTRIEB & BEGLEITUNG',
      ar: 'التوزيع والمواكبة'
    },
    'home.dist.title1': { fr: 'Du produit', en: 'From the product', de: 'Vom Produkt', ar: 'من المنتج' },
    'home.dist.title2': { fr: 'à votre marché.', en: 'to your market.', de: 'in Ihren Markt.', ar: 'إلى سوقكم.' },
    'home.dist.summary': {
      fr: 'Nous accompagnons nos partenaires dans leur référencement et le développement de leurs opportunités commerciales.',
      en: 'We support our partners in product listing and developing their business opportunities.',
      de: 'Wir begleiten unsere Handelspartner bei der Listung und dem erfolgreichen Ausbau ihrer Absatzchancen.',
      ar: 'نواكب شركاءنا في إدراج المنتجات وتطوير فرصهم التجارية.'
    },
    'home.step1.title': { fr: 'Sélectionner', en: 'Select', de: 'Auswählen', ar: 'الاختيار' },
    'home.step1.desc': {
      fr: 'Une offre adaptée aux besoins de votre marché.',
      en: 'An offer tailored to your market needs.',
      de: 'Ein Sortiment, abgestimmt auf die Anforderungen Ihres Marktes.',
      ar: 'عرض متأقلم مع احتياجات سوقكم.'
    },
    'home.step2.title': { fr: 'Distribuer', en: 'Distribute', de: 'Vertreiben', ar: 'التوزيع' },
    'home.step2.desc': {
      fr: 'Une commercialisation directe auprès des professionnels.',
      en: 'Direct marketing to professionals.',
      de: 'Direkter B2B-Vertrieb für Groß- und Einzelhandel.',
      ar: 'تسويق مباشر لدى المهنيين والمحترفين.'
    },
    'home.step3.title': { fr: 'Référencer', en: 'List', de: 'Listen', ar: 'الإدراج' },
    'home.step3.desc': {
      fr: 'Un accompagnement pour intégrer vos circuits de vente.',
      en: 'Support to integrate your sales channels.',
      de: 'Gezielte Unterstützung für die Listung in Ihren Vertriebskanälen.',
      ar: 'مواكبة للاندماج في قنوات البيع الخاصة بكم.'
    },
    'home.step4.title': { fr: 'Développer', en: 'Develop', de: 'Wachsen', ar: 'التطوير' },
    'home.step4.desc': {
      fr: 'Une collaboration commerciale pensée pour durer.',
      en: 'A business collaboration built to last.',
      de: 'Eine auf langfristigen Erfolg ausgelegte Geschäftspartnerschaft.',
      ar: 'تعاون تجاري مصمم ليستمر.'
    },
    'home.b2b.title1': { fr: 'À chaque acteur,', en: 'For every player,', de: 'Für jeden Marktteilnehmer', ar: 'لكل فاعل اقتصادي،' },
    'home.b2b.title2': { fr: 'un échange dédié.', en: 'a dedicated exchange.', de: 'ein direkter Ansprechpartner.', ar: 'تواصل مخصص.' },
    'home.b2b.desc': {
      fr: 'Une approche B2B pour vos circuits de distribution.',
      en: 'A B2B approach for your distribution channels.',
      de: 'Ein professioneller B2B-Ansatz für Ihre Vertriebskanäle.',
      ar: 'مقاربة B2B مخصصة لقنوات التوزيع الخاصة بكم.'
    },
    'home.actor1': { fr: 'Centrales d’achat', en: 'Buying groups', de: 'Einkaufszentralen', ar: 'مراكز الشراء' },
    'home.actor2': { fr: 'Enseignes', en: 'Retail chains', de: 'Einzelhandelsketten', ar: 'المتاجر الكبرى' },
    'home.actor3': { fr: 'Distributeurs', en: 'Distributors', de: 'Distributoren', ar: 'الموزعون' },
    'home.actor4': { fr: 'Grossistes', en: 'Wholesalers', de: 'Großhändler', ar: 'تجار الجملة' },
    'home.actor5': { fr: 'Détaillants', en: 'Retailers', de: 'Einzelhändler', ar: 'تجار التجزئة' },
    'home.actor6': { fr: 'Franchisés', en: 'Franchisees', de: 'Franchisenehmer', ar: 'أصحاب الامتياز' },
    'home.int.eyebrow': { fr: 'FRANCE & INTERNATIONAL', en: 'FRANCE & INTERNATIONAL', de: 'FRANKREICH & INTERNATIONAL', ar: 'فرنسا ودولياً' },
    'home.int.title1': { fr: 'Ancrés en France.', en: 'Rooted in France.', de: 'Verwurzelt in Frankreich.', ar: 'متجذرون في فرنسا.' },
    'home.int.title2': { fr: 'Ouverts sur le monde.', en: 'Open to the world.', de: 'Offen für internationale Märkte.', ar: 'منفتحون على العالم.' },
    'home.int.desc': {
      fr: 'Basés en Île-de-France, nous développons CRUNCHIX en France et à l’export avec une logistique adaptée aux professionnels.',
      en: 'Based in Île-de-France, we develop CRUNCHIX in France and for export with professional logistics.',
      de: 'Mit Sitz in der Île-de-France vertreiben wir CRUNCHIX in Frankreich sowie europa- und weltweit mit professioneller Palettenlogistik.',
      ar: 'مقرنا في إيل دو فرانس، ونقوم بتطوير CRUNCHIX في فرنسا ودولياً مع لوجستيك مخصص للمحترفين.'
    },
    'home.int.fr_title': { fr: 'Île-de-France & National', en: 'Île-de-France & Nationwide', de: 'Île-de-France & Landesweit', ar: 'إيل دو فرانس وفرنسا' },
    'home.int.m1_desc': {
      fr: 'Une présence développée auprès des professionnels en France.',
      en: 'A strong presence among professionals in France.',
      de: 'Starke Präsenz im französischen Groß- und Einzelhandel.',
      ar: 'حضور متطور لدى المهنيين في فرنسا.'
    },
    'home.int.m2_title': { fr: 'Europe & international', en: 'Europe & international', de: 'Europa & International', ar: 'أوروبا ودولياً' },
    'home.int.m2_desc': {
      fr: 'De nouvelles collaborations à construire avec dossier export complet.',
      en: 'New partnerships backed by full export documentation.',
      de: 'Neue Handelspartnerschaften mit kompletter Exportdokumentation.',
      ar: 'شراكات جديدة قيد البناء مع ملف تصدير متكامل.'
    },
    'home.lantico.eyebrow': { fr: 'GAMME ESPRESSO ITALIEN', en: 'ITALIAN ESPRESSO RANGE', de: 'ITALIENISCHE ESPRESSO-LINIE', ar: 'تشكيلة الإسبريسو الإيطالي' },
    'home.lantico.title': {
      fr: 'L’Antico 1909, l’art du café italien.',
      en: 'L’Antico 1909, the art of Italian coffee.',
      de: 'L’Antico 1909, die Kunst des italienischen Espressos.',
      ar: 'L’Antico 1909، فن القهوة الإيطالية.'
    },
    'home.lantico.desc': {
      fr: 'Capsules compatibles Nespresso® (Red, Gold, Orange) et café en grains 1 kg. Une torréfaction historique depuis 1909 distribuée par AMDAL FOOD.',
      en: 'Nespresso® compatible capsules (Red, Gold, Orange) and 1 kg whole beans. Historic roasting since 1909 distributed by AMDAL FOOD.',
      de: 'Nespresso®-kompatible Kapseln (Red, Gold, Orange) sowie 1-kg-Bohnen. Traditionelle Röstkunst seit 1909, vertrieben durch AMDAL FOOD.',
      ar: 'كبسولات متوافقة مع Nespresso® (Red وGold وOrange) وحبوب قهوة 1 كغ. تحميص تاريخي منذ 1909 توزعه AMDAL FOOD.'
    },
    'home.lantico.cta': { fr: 'Voir la gamme café', en: 'View coffee range', de: 'Kaffeesortiment ansehen', ar: 'اكتشف تشكيلة القهوة' },
    'home.lantico.b1': { fr: 'Red Premium · Intensité 9', en: 'Red Premium · Intensity 9', de: 'Red Premium · Intensität 9', ar: 'Red Premium · حدة 9' },
    'home.lantico.b2': { fr: 'Gold Exclusive · Intensité 7', en: 'Gold Exclusive · Intensity 7', de: 'Gold Exclusive · Intensität 7', ar: 'Gold Exclusive · حدة 7' },
    'home.lantico.b3': { fr: 'Orange Arabica 100% · Grains 1000 g', en: 'Orange 100% Arabica · 1000 g Beans', de: 'Orange 100% Arabica · 1000 g Ganze Bohnen', ar: 'Orange أرابيكا 100% · حبوب 1000 غ' },
    'home.lantico.mono': {
      fr: 'NESPRESSO® COMPATIBLE · TORRÉFACTION TRADITIONNELLE · PRO & RETAIL',
      en: 'NESPRESSO® COMPATIBLE · TRADITIONAL ROASTING · PRO & RETAIL',
      de: 'NESPRESSO®-KOMPATIBEL · TRADITIONELLE RÖSTUNG · GASTRONOMIE & HANDEL',
      ar: 'متوافق مع NESPRESSO® · تحميص تقليدي · للمحترفين والتجزئة'
    },
    'home.cta.eyebrow': { fr: 'PARLONS DE VOTRE MARCHÉ', en: 'LET’S TALK ABOUT YOUR MARKET', de: 'SPRECHEN WIR ÜBER IHREN MARKT', ar: 'لنتحدث عن سوقكم' },
    'home.cta.title1': { fr: 'Développons votre', en: 'Let’s develop your', de: 'Erschließen wir Ihren', ar: 'لنطور سوقكم' },
    'home.cta.title2': { fr: 'marché ensemble.', en: 'market together.', de: 'Markt gemeinsam.', ar: 'معاً.' },
    'home.cta.desc': {
      fr: 'Vous distribuez ou référencez des produits alimentaires ? Construisons une offre adaptée à votre activité.',
      en: 'Do you distribute or list food products? Let’s build an offer tailored to your business.',
      de: 'Sie vertreiben oder listen Lebensmittel? Lassen Sie uns ein maßgeschneidertes B2B-Angebot erstellen.',
      ar: 'هل توزعون أو تدرجون منتجات غذائية؟ لنبنِ عرضاً يناسب نشاطكم.'
    },

    // --- FAQ ---
    'home.faq.eyebrow': { fr: 'FAQ', en: 'FAQ', de: 'HÄUFIGE FRAGEN', ar: 'الأسئلة الشائعة' },
    'home.faq.title': { fr: 'Vos questions, nos réponses.', en: 'Questions, answered.', de: 'Antworten auf Ihre B2B-Fragen.', ar: 'أسئلتكم، وإجاباتنا.' },
    'home.faq.q1': {
      fr: 'Quel est le conditionnement des snacks CRUNCHIX ?',
      en: 'What is the packaging format for CRUNCHIX snacks?',
      de: 'Wie sind die CRUNCHIX-Snacks verpackt und palettiert?',
      ar: 'ما هو تغليف وتعبئة مقرمشات CRUNCHIX؟'
    },
    'home.faq.a1': {
      fr: 'Chaque carton contient 12 sachets de 150 g (soit 1,8 kg net par carton), disponible sur palettes Euro en trois saveurs : Poivron doux, Cheddar et Hot Fire.',
      en: 'Each carton contains 12 bags of 150 g (1.8 kg net weight per carton), shipped on Euro pallets in three flavors: Sweet Pepper, Cheddar, and Hot Fire.',
      de: 'Jeder Karton enthält 12 Beutel à 150 g (1,8 kg Nettogewicht pro Karton), optimiert für Europaletten und erhältlich in drei Sorten: Paprika Mild, Cheddar und Hot Fire.',
      ar: 'يحتوي كل كرتون على 12 كيساً بوزن 150 غ (1.8 كغ صافي للكرتون)، متوفرة بثلاث نكهات: الفلفل الحلو، الشيدر والفلفل الحار.'
    },
    'home.faq.q2': {
      fr: 'Quelles références propose la gamme Caffè L’Antico 1909 ?',
      en: 'Which references are available in the Caffè L’Antico 1909 range?',
      de: 'Welche Sorten umfasst das Sortiment Caffè L’Antico 1909?',
      ar: 'ما هي الأصناف المتوفرة في تشكيلة قهوة Caffè L’Antico 1909؟'
    },
    'home.faq.a2': {
      fr: 'Nous distribuons les capsules compatibles Nespresso® (Red Premium intensité 9, Gold Exclusive intensité 7, Orange Arabica 100% intensité 5) ainsi que le format professionnel en grains Gold Edition 1000 g.',
      en: 'We distribute Nespresso® compatible capsules (Red Premium intensity 9, Gold Exclusive intensity 7, Orange 100% Arabica intensity 5) as well as the 1000 g Gold Edition whole beans format.',
      de: 'Wir liefern Nespresso®-kompatible Kapseln (Red Premium Intensität 9, Gold Exclusive Intensität 7, Orange 100% Arabica Intensität 5) sowie ganze Bohnen in der 1000-g-Gold-Edition.',
      ar: 'نوزع كبسولات متوافقة مع Nespresso® (Red Premium حدة 9، Gold Exclusive حدة 7، Orange أرابيكا 100% حدة 5) بالإضافة إلى حبوب القهوة 1000 غ.'
    },
    'home.faq.q3': {
      fr: 'Quels types de partenaires accompagne AMDAL FOOD ?',
      en: 'Which types of partners does AMDAL FOOD work with?',
      de: 'Mit welchen Handelspartnern arbeitet AMDAL FOOD zusammen?',
      ar: 'من هم الشركاء الذين تواكبهم AMDAL FOOD؟'
    },
    'home.faq.a3': {
      fr: 'Nous collaborons avec les centrales d’achat, enseignes, distributeurs, grossistes, détaillants et franchisés en Île-de-France, partout en France et à l’export.',
      en: 'We partner with buying groups, retail chains, distributors, wholesalers, retailers, and franchisees across France and internationally.',
      de: 'Wir beliefern Einkaufszentralen, Einzelhandelsketten, Distributoren, Großhändler, Fachhändler und Franchisenehmer in Frankreich, Europa und weltweit.',
      ar: 'نتعاون مع مراكز الشراء، المتاجر الكبرى، الموزعين، تجار الجملة والتجزئة وأصحاب الامتياز في فرنسا ودولياً.'
    },
    'home.faq.q4': {
      fr: 'Comment obtenir vos conditions tarifaires et fiches techniques ?',
      en: 'How can I request pricing terms and product sheets?',
      de: 'Wie erhalte ich B2B-Preislisten und offizielle Produktdatenblätter?',
      ar: 'كيف يمكنني الحصول على الأسعار والبطاقات التقنية؟'
    },
    'home.faq.a4': {
      fr: 'Rendez-vous sur notre page Contact / Devis pour nous présenter votre activité et votre pays. Notre équipe commerciale vous répond rapidement par e-mail ou WhatsApp.',
      en: 'Visit our Contact / Quote page to share your business activity and country. Our sales team responds quickly via email or WhatsApp.',
      de: 'Nutzen Sie unser Formular unter „Angebot anfordern“, um uns Ihr Unternehmen und Zielland mitzuteilen. Unser Vertriebsteam antwortet umgehend per E-Mail oder WhatsApp.',
      ar: 'تفضلوا بزيارة صفحة الاتصال لتقديم نشاطكم وبلدكم، وسيتواصل معكم فريقنا التجاري بسرعة عبر البريد الإلكتروني أو واتساب.'
    },

    // --- SERVICES PAGE ---
    'srv.eyebrow': { fr: 'BRAND DEVELOPER & DISTRIBUTOR', en: 'BRAND DEVELOPER & DISTRIBUTOR', de: 'MARKENENTWICKLER & DISTRIBUTOR', ar: 'تطوير العلامات والتوزيع' },
    'srv.title1': { fr: 'De la formulation', en: 'From product', de: 'Von der Rezeptur', ar: 'من ابتكار الوصفة' },
    'srv.title2': { fr: 'à vos linéaires.', en: 'to your shelves.', de: 'bis in Ihr Regal.', ar: 'إلى رفوف متاجركم.' },
    'srv.subtitle': {
      fr: 'AMDAL FOOD conçoit, formule et distribue ses propres marques alimentaires (CRUNCHIX) et accompagne les professionnels en marque propre ou MDD.',
      en: 'AMDAL FOOD designs, formulates, and distributes its own food brands (CRUNCHIX) and supports professionals with private-label solutions.',
      de: 'AMDAL FOOD konzipiert, entwickelt und vertreibt eigene Lebensmittelmarken (CRUNCHIX) und unterstützt Handelspartner mit Private-Label-Lösungen.',
      ar: 'تبتكر AMDAL FOOD وتطور وتوزع علاماتها الغذائية الخاصة (CRUNCHIX) وتواكب المحترفين في حلول العلامات الخاصة.'
    },
    'srv.card_foot': {
      fr: 'Sachets 150 g · Cartons 12 u. · Palettes Euro',
      en: '150 g bags · 12-unit cartons · Euro pallets',
      de: '150-g-Beutel · 12er-Kartons · Europaletten',
      ar: 'أكياس 150 غ · كراتين 12 وحدة · منصات أوروبية'
    },
    'srv.method_eyebrow': { fr: 'MÉTHODOLOGIE B2B', en: 'B2B METHODOLOGY', de: 'B2B-PROZESS', ar: 'منهجية العمل B2B' },
    'srv.method_t1': { fr: 'Un accompagnement structuré en', en: 'A structured workflow in', de: 'Strukturierter Ablauf in', ar: 'مواكبة مهيكلة في' },
    'srv.method_t2': { fr: '4 étapes', en: '4 steps', de: '4 Schritten', ar: '4 مراحل' },
    'srv.step1.tag': { fr: 'FORMULATION & R&D', en: 'FORMULATION & R&D', de: 'ENTWICKLUNG & REZEPTUR', ar: 'التطوير والبحث' },
    'srv.step1.title': { fr: 'Développement & Formulation Produit', en: 'Product Development & Formulation', de: 'Produktentwicklung & Rezeptur', ar: 'تطوير وتركيب المنتجات' },
    'srv.step1.desc': {
      fr: 'Création de recettes gourmandes et saines : snacks de maïs cuits au four (Baked - Non Frits), 100 % Vegan, élaborés avec des ingrédients sélectionnés et une qualité nutritionnelle maîtrisée.',
      en: 'Creation of tasty, balanced recipes: oven-baked non-fried corn snacks, 100% Vegan, crafted with selected ingredients and controlled nutritional quality.',
      de: 'Entwicklung schmackhafter, ausgewogener Rezepturen: im Ofen gebackene Mais-Snacks (nicht frittiert), 100 % vegan und mit kontrollierten Nährwerten.',
      ar: 'ابتكار وصفات شهية ومتوازنة: مقرمشات ذرة مخبوزة في الفرن بدون قلي، نباتية 100% بمكونات مختارة وجودة غذائية عالية.'
    },
    'srv.step1.b1': { fr: 'Cuisson au four (Baked - Non Frits)', en: 'Oven-baked (Non-Fried)', de: 'Im Ofen gebacken (Nicht frittiert)', ar: 'مخبوز في الفرن (غير مقلي)' },
    'srv.step1.b2': { fr: 'Formulation 100 % Vegan', en: '100% Vegan formulation', de: '100 % vegane Rezeptur', ar: 'تركيبة نباتية 100%' },
    'srv.step1.b3': { fr: 'Qualité nutritionnelle maîtrisée', en: 'Controlled nutritional profile', de: 'Kontrollierte Nährwertqualität', ar: 'جودة غذائية مضبوطة' },
    'srv.step2.tag': { fr: 'MARQUES PROPRES & MDD', en: 'OWN BRANDS & PRIVATE LABEL', de: 'EIGENMARKEN & PRIVATE LABEL', ar: 'العلامات الخاصة' },
    'srv.step2.title': { fr: 'Distribution de Marques & Packaging (CRUNCHIX / MDD)', en: 'Brand Distribution & Packaging (CRUNCHIX / Private Label)', de: 'Markenvertrieb & Verpackung (CRUNCHIX / Eigenmarken)', ar: 'توزيع العلامات والتغليف (CRUNCHIX / العلامات الخاصة)' },
    'srv.step2.desc': {
      fr: 'Commercialisation directe de nos marques prêtes à vendre (sachets CRUNCHIX 150 g, cafés Caffè L’Antico 1909) et développement de gammes sur mesure sous marque distributeur (MDD).',
      en: 'Direct distribution of shelf-ready brands (CRUNCHIX 150 g bags, Caffè L’Antico 1909) and custom private-label range development.',
      de: 'Direktvertrieb unserer verkaufsfertigen Marken (CRUNCHIX 150-g-Beutel, Caffè L’Antico 1909) sowie maßgeschneiderte Eigenmarkenlösungen (Private Label).',
      ar: 'تسويق مباشر لعلاماتنا الجاهزة للبيع (أكياس CRUNCHIX 150 غ، قهوة Caffè L’Antico 1909) وتطوير منتجات حسب الطلب.'
    },
    'srv.step2.b1': { fr: 'Marque propre CRUNCHIX (150 g)', en: 'CRUNCHIX own brand (150 g)', de: 'Eigenmarke CRUNCHIX (150 g)', ar: 'العلامة الخاصة CRUNCHIX (150 غ)' },
    'srv.step2.b2': { fr: 'Gamme espresso Caffè L’Antico 1909', en: 'Caffè L’Antico 1909 espresso range', de: 'Espresso-Linie Caffè L’Antico 1909', ar: 'تشكيلة إسبريسو Caffè L’Antico 1909' },
    'srv.step2.b3': { fr: 'Développement sur mesure / MDD', en: 'Custom Private Label / OEM', de: 'Maßgeschneiderte Handelsmarken (MDD)', ar: 'تطوير منتجات حسب الطلب' },
    'srv.step3.tag': { fr: 'QUALITÉ & RÉGLEMENTAIRE', en: 'QUALITY & REGULATORY', de: 'QUALITÄT & KONFORMITÄT', ar: 'الجودة والمطابقة' },
    'srv.step3.title': { fr: 'Contrôle Qualité & Conformité Réglementaire', en: 'Quality Control & Regulatory Compliance', de: 'Qualitätskontrolle & Regulatorische Konformität', ar: 'مراقبة الجودة والمطابقة التنظيمية' },
    'srv.step3.desc': {
      fr: 'Sélection rigoureuse des matières premières, respect des cahiers des charges sanitaires européens (ISO 22000 & HACCP), codification GS1 / EAN-13 et conformité INCO (UE) n° 1169/2011.',
      en: 'Strict raw-material selection, compliance with European sanitary standards (ISO 22000 & HACCP), GS1 / EAN-13 barcoding, and EU Regulation 1169/2011 (INCO).',
      de: 'Strenge Rohstoffauswahl, Einhaltung europäischer Hygienestandards (ISO 22000 & HACCP), GS1 / EAN-13-Codierung und EU-Verordnung 1169/2011 (LMIV/INCO).',
      ar: 'انتقاء صارم للمواد الأولية واحترام المعايير الصحية الأوروبية (ISO 22000 وHACCP) وترميز GS1/EAN-13 ولوائح INCO الأوروبية.'
    },
    'srv.step3.b1': { fr: 'Sécurité alimentaire ISO 22000 & HACCP', en: 'ISO 22000 & HACCP food safety', de: 'Lebensmittelsicherheit ISO 22000 & HACCP', ar: 'السلامة الغذائية ISO 22000 و HACCP' },
    'srv.step3.b2': { fr: 'Codification GS1 / EAN-13 (3760458700156)', en: 'GS1 / EAN-13 barcoding (3760458700156)', de: 'GS1 / EAN-13-Codierung (3760458700156)', ar: 'ترميز GS1 / EAN-13 (3760458700156)' },
    'srv.step3.b3': { fr: 'Conformité INCO (UE) n° 1169/2011', en: 'EU INCO Regulation 1169/2011', de: 'Konformität nach EU-LMIV (1169/2011)', ar: 'مطابقة لائحة INCO الأوروبية 1169/2011' },
    'srv.step4.tag': { fr: 'LOGISTIQUE & EXPORT', en: 'LOGISTICS & EXPORT', de: 'LOGISTIK & EXPORT', ar: 'اللوجستيك والتصدير' },
    'srv.step4.title': { fr: 'Logistique & Export International', en: 'Logistics & International Export', de: 'Logistik & Internationaler Export', ar: 'اللوجستيك والتصدير الدولي' },
    'srv.step4.desc': {
      fr: 'Distribution depuis la France vers l’Europe et l’international : commandes en cartons (12 × 150 g) et palettes Euro, accompagnement documentaire export complet (Certificat d’Origine, EUR.1, HS Code, fiches techniques).',
      en: 'Distribution from France to Europe and worldwide: carton (12 × 150 g) and Euro pallet orders, plus full export documentation (Certificate of Origin, EUR.1, HS Code, technical sheets).',
      de: 'Versand ab Frankreich nach Europa und weltweit: Bestellungen in Kartons (12 × 150 g) und Europaletten inklusive kompletter Exportdokumentation (Ursprungszeugnis, EUR.1, HS-Code, Datenblätter).',
      ar: 'التوزيع من فرنسا إلى أوروبا والعالم: طلبات بالكراتين (12×150 غ) والمنصات الأوروبية مع ملف وثائق التصدير الكامل.'
    },
    'srv.step4.b1': { fr: 'Cartons 12 × 150 g (1,8 kg) & palettes Euro', en: '12 × 150 g cartons (1.8 kg) & Euro pallets', de: '12 × 150 g Kartons (1,8 kg) & Europaletten', ar: 'كراتين 12×150 غ (1.8 كغ) ومنصات أوروبية' },
    'srv.step4.b2': { fr: 'Certificat d’Origine · EUR.1 · HS Code', en: 'Certificate of Origin · EUR.1 · HS Code', de: 'Ursprungszeugnis · EUR.1 · HS-Code', ar: 'شهادة المنشأ · EUR.1 · HS Code' },
    'srv.step4.b3': { fr: 'Expédition France, Europe & International', en: 'France, Europe & Global shipping', de: 'Versand in Frankreich, Europa & weltweit', ar: 'شحن لفرنسا وأوروبا والعالم' },
    'srv.export_t1': { fr: 'Logistique &', en: 'Logistics &', de: 'Logistik &', ar: 'اللوجستيك و' },
    'srv.export_t2': { fr: 'Dossier Export', en: 'Export Documents', de: 'Export-Dokumente', ar: 'ملف التصدير' },
    'srv.doc1.title': { fr: 'Certificat d’Origine', en: 'Certificate of Origin', de: 'Ursprungszeugnis', ar: 'شهادة المنشأ' },
    'srv.doc1.desc': { fr: 'Origine France attestée pour les formalités import.', en: 'Certified French origin for import clearance.', de: 'Bestätigter französischer Warenursprung für die Zollabfertigung.', ar: 'إثبات المنشأ الفرنسي لإجراءات الاستيراد.' },
    'srv.doc2.title': { fr: 'Document EUR.1', en: 'EUR.1 Certificate', de: 'Warenverkehrsbescheinigung EUR.1', ar: 'وثيقة EUR.1' },
    'srv.doc2.desc': { fr: 'Circulation préférentielle pour les accords UE.', en: 'Preferential origin documentation for EU trade.', de: 'Präferenzursprungsnachweis für den grenzüberschreitenden Handel.', ar: 'وثيقة التفضيل الجمركي للاتفاقيات الأوروبية.' },
    'srv.doc3.title': { fr: 'HS Code & Douanes', en: 'HS Code & Customs', de: 'HS-Code & Zolltarifnummer', ar: 'رمز HS Code والجمارك' },
    'srv.doc3.desc': { fr: 'Nomenclature tarifaire validée avant expédition.', en: 'Validated customs tariff classification before dispatch.', de: 'Vorab geprüfte Zolltarifnummer für reibungslose Verzollung.', ar: 'تصنيف جمركي معتمد قبل الشحن.' },
    'srv.doc4.title': { fr: 'Fiches Techniques', en: 'Technical Sheets', de: 'Produktdatenblätter', ar: 'البطاقات التقنية' },
    'srv.doc4.desc': { fr: 'Poids net/brut, DLUO, valeurs INCO et palettisation.', en: 'Net/gross weight, best-before, INCO nutrition & pallet specs.', de: 'Netto-/Bruttogewicht, MHD, Nährwerte & Palettendaten.', ar: 'الوزن الصافي والإجمالي، الصلاحية ومواصفات المنصات.' },

    // --- QUALITY PAGE ---
    'qual.eyebrow': { fr: 'QUALITÉ & CONFORMITÉ', en: 'QUALITY & COMPLIANCE', de: 'QUALITÄT & KONFORMITÄT', ar: 'الجودة والمطابقة' },
    'qual.title1': { fr: 'Maîtrise sanitaire', en: 'Food safety', de: 'Lebensmittelsicherheit', ar: 'السلامة الغذائية' },
    'qual.title2': { fr: 'et traçabilité totale.', en: '& full traceability.', de: '& lückenlose Rückverfolgbarkeit.', ar: 'والتتبع الكامل.' },
    'qual.subtitle': {
      fr: 'Chaque lot produit et distribué par AMDAL FOOD répond aux exigences européennes les plus strictes en matière de sécurité alimentaire, d’étiquetage et d’export.',
      en: 'Every batch produced and distributed by AMDAL FOOD meets the strictest European standards for food safety, labeling, and export.',
      de: 'Jede von AMDAL FOOD produzierte und vertriebene Charge erfüllt strengste europäische Anforderungen an Lebensmittelsicherheit, Kennzeichnung und Export.',
      ar: 'كل دفعة تنتجها وتوزعها AMDAL FOOD تستجيب لأعلى المتطلبات الأوروبية في السلامة الغذائية والتتبع والتصدير.'
    },
    'qual.std1.label': { fr: 'Sécurité des denrées alimentaires', en: 'Food safety management', de: 'Lebensmittelsicherheits-Management', ar: 'إدارة سلامة الأغذية' },
    'qual.std2.label': { fr: 'Maîtrise des points critiques', en: 'Critical control points', de: 'Beherrschung kritischer Kontrollpunkte', ar: 'نقاط التحكم الحرجة' },
    'qual.std3.label': { fr: 'Ex. 3760458700156', en: 'e.g. 3760458700156', de: 'z. B. 3760458700156', ar: 'مثال: 3760458700156' },
    'qual.std4.label': { fr: 'Étiquetage & allergènes UE', en: 'EU nutrition & allergen labeling', de: 'EU-Nährwert- & Allergenkennzeichnung', ar: 'البيانات الغذائية ومسببات الحساسية' },
    'qual.std5.label': { fr: 'Formulation sans ingrédient animal', en: 'Zero animal-derived ingredients', de: 'Ohne tierische Inhaltsstoffe', ar: 'خالية من المكونات الحيوانية' },
    'qual.pillars_eyebrow': { fr: 'PILIERS RÉGLEMENTAIRES', en: 'REGULATORY PILLARS', de: 'QUALITÄTS-SÄULEN', ar: 'الركائز التنظيمية' },
    'qual.pillars_t1': { fr: 'Une exigence vérifiée', en: 'Verified rigor', de: 'Geprüfte Qualität', ar: 'معايير موثوقة' },
    'qual.pillars_t2': { fr: 'à chaque étape', en: 'at every stage', de: 'auf jeder Stufe', ar: 'في كل مرحلة' },
    'qual.p1.tag': { fr: 'PILIER 01', en: 'PILLAR 01', de: 'SÄULE 01', ar: 'الركيزة 01' },
    'qual.p1.title': { fr: 'Sécurité Alimentaire (ISO 22000 & HACCP)', en: 'Food Safety (ISO 22000 & HACCP)', de: 'Lebensmittelsicherheit (ISO 22000 & HACCP)', ar: 'السلامة الغذائية (ISO 22000 و HACCP)' },
    'qual.p1.desc': {
      fr: 'Notre système de management de la sécurité des denrées alimentaires couvre toute la chaîne : sélection des matières premières, maîtrise des points critiques HACCP lors de la cuisson au four, conditionnement et stockage.',
      en: 'Our food safety management system covers the entire chain: raw material selection, HACCP critical control points during oven baking, packaging, and storage.',
      de: 'Unser Managementsystem für Lebensmittelsicherheit deckt die gesamte Kette ab: Rohstoffauswahl, HACCP-Kontrollpunkte beim Backprozess, Verpackung und Lagerung.',
      ar: 'يغطي نظام إدارة سلامة الأغذية السلسلة كاملة: انتقاء المواد الأولية، نقاط التحكم الحرجة HACCP أثناء الخَبز في الفرن، التعبئة والتخزين.'
    },
    'qual.p1.b1': { fr: 'Management sécurité alimentaire ISO 22000', en: 'ISO 22000 food safety management', de: 'Lebensmittelsicherheits-Management nach ISO 22000', ar: 'إدارة السلامة الغذائية ISO 22000' },
    'qual.p1.b2': { fr: 'Maîtrise des points critiques HACCP', en: 'HACCP critical control points', de: 'Kontrolle kritischer Lenkungspunkte (HACCP)', ar: 'مراقبة نقاط التحكم الحرجة HACCP' },
    'qual.p1.b3': { fr: 'Contrôle matières premières & conditionnement', en: 'Raw materials & packaging inspection', de: 'Prüfung von Rohstoffen & Verpackung', ar: 'مراقبة المواد الأولية والتعبئة' },
    'qual.p2.tag': { fr: 'PILIER 02', en: 'PILLAR 02', de: 'SÄULE 02', ar: 'الركيزة 02' },
    'qual.p2.title': { fr: 'Traçabilité & Standards Internationaux (GS1 & INCO)', en: 'Traceability & International Standards (GS1 & INCO)', de: 'Rückverfolgbarkeit & Standards (GS1 & LMIV)', ar: 'التتبع والمعايير الدولية (GS1 و INCO)' },
    'qual.p2.desc': {
      fr: 'Identification unitaire et logistique par codes-barres GS1 / EAN-13 (ex. 3760458700156), suivi strict des numéros de lot et DLUO, et étiquetage nutritionnel et allergènes conforme au règlement européen INCO (UE) n° 1169/2011.',
      en: 'Unit and logistic identification via GS1 / EAN-13 barcodes (e.g. 3760458700156), strict batch & best-before (DLUO) tracking, and nutritional/allergen labeling compliant with EU Regulation 1169/2011 (INCO).',
      de: 'Eindeutige GS1 / EAN-13-Codierung (z. B. 3760458700156), lückenlose Chargenverfolgung und Mindesthaltbarkeitsdatum (MHD) sowie Deklaration nach EU-Verordnung 1169/2011 (LMIV/INCO).',
      ar: 'تعريف الوحدات والطرود عبر رموز GS1 / EAN-13 وتتبع صارم لأرقام الدفعات وتواريخ الصلاحية وفق لائحة INCO الأوروبية.'
    },
    'qual.tr1.l': { fr: 'Code EAN-13 / GTIN (Cheddar 150 g)', en: 'EAN-13 / GTIN Code (Cheddar 150 g)', de: 'EAN-13 / GTIN-Code (Cheddar 150 g)', ar: 'رمز EAN-13 / GTIN (شيدر 150 غ)' },
    'qual.tr2.l': { fr: 'Suivi de production & DLUO', en: 'Batch & Best-Before Tracking', de: 'Chargen- & MHD-Tracking', ar: 'تتبع الدفعات والصلاحية' },
    'qual.tr2.v': { fr: 'Numéro de lot & DLUO dédiés', en: 'Dedicated batch & best-before date', de: 'Lückenlose Chargennummer & MHD', ar: 'رقم دفعة وتاريخ صلاحية مخصص' },
    'qual.tr3.l': { fr: 'Réglementation européenne', en: 'European Regulation', de: 'EU-Lebensmittelrecht', ar: 'التشريع الأوروبي' },
    'qual.tr3.v': { fr: 'Règlement INCO (UE) n° 1169/2011', en: 'EU INCO Regulation 1169/2011', de: 'EU-LMIV Verordnung Nr. 1169/2011', ar: 'لائحة INCO الأوروبية 1169/2011' },
    'qual.tr4.l': { fr: 'Conditionnement & Palettisation', en: 'Carton & Pallet Logistics', de: 'Karton- & Palettenlogistik', ar: 'التعبئة والمنصات' },
    'qual.tr4.v': { fr: 'Karton 12×150 g (1,8 kg net) · Palette Euro', en: '12×150 g carton (1.8 kg net) · Euro Pallet', de: 'Karton 12×150 g (1,8 kg Nettogewicht) · Europalette', ar: 'كرتون 12×150 غ (1.8 كغ صافي) · منصة أوروبية' },
    'qual.p3.tag': { fr: 'PILIER 03', en: 'PILLAR 03', de: 'SÄULE 03', ar: 'الركيزة 03' },
    'qual.p3.title': { fr: 'Engagements Nutritionnels & Éthiques', en: 'Nutritional & Ethical Commitments', de: 'Nährwert- & Qualitätsversprechen', ar: 'الالتزامات الغذائية والأخلاقية' },
    'qual.p3.desc': {
      fr: 'Cuisson au four sans friture (Baked - Non Frits), formulation 100 % Vegan sans ingrédients d’origine animale et absence de conservateurs artificiels, pour une offre snacking moderne et transparente.',
      en: 'Oven-baked without frying (Baked - Non-Fried), 100% Vegan formulation with zero animal-derived ingredients and no artificial preservatives.',
      de: 'Schonend im Ofen gebacken statt frittiert, 100 % vegane Rezeptur ohne tierische Inhaltsstoffe und ohne künstliche Konservierungsstoffe.',
      ar: 'خَبز في الفرن بدون قلي، تركيبة نباتية 100% خالية من المكونات الحيوانية والمواد الحافظة الاصطناعية.'
    },
    'qual.p3.b1': { fr: 'Cuisson au four (Baked - Non Frits)', en: 'Oven-baked (Non-Fried)', de: 'Gebacken / Nicht frittiert', ar: 'مخبوز في الفرن (غير مقلي)' },
    'qual.p3.b2': { fr: 'Formulation 100 % Vegan', en: '100% Vegan formulation', de: '100 % vegane Rezeptur', ar: 'تركيبة نباتية 100%' },
    'qual.p3.b3': { fr: 'Sans conservateurs artificiels', en: 'No artificial preservatives', de: 'Ohne künstliche Konservierungsstoffe', ar: 'بدون مواد حافظة اصطناعية' },
    'qual.docs.eyebrow': { fr: 'DOCUMENTATION B2B & EXPORT', en: 'B2B & EXPORT DOCUMENTATION', de: 'B2B- & EXPORT-DOKUMENTATION', ar: 'وثائق B2B والتصدير' },
    'qual.docs.title': { fr: 'Dossier technique & documentation export', en: 'Technical sheets & export documentation', de: 'Technische Datenblätter & Exportdokumente', ar: 'الملف التقني ووثائق التصدير' },
    'qual.docs.desc': {
      fr: 'Recevez nos fiches techniques officielles CRUNCHIX, poids net/brut, DLUO, codes EAN-13 / HS Code, Certificat d’Origine et documents EUR.1.',
      en: 'Request our official CRUNCHIX technical sheets, net/gross weights, best-before specs, EAN-13 / HS Codes, Certificate of Origin, and EUR.1.',
      de: 'Fordern Sie unsere offiziellen CRUNCHIX-Datenblätter (Netto-/Bruttogewicht, MHD, EAN-13 / HS-Code, Ursprungszeugnis & EUR.1) an.',
      ar: 'احصلوا على البطاقات التقنية الرسمية ورموز EAN-13 / HS Code وشهادة المنشأ ووثائق EUR.1.'
    },
    'qual.docs.cta': { fr: 'Demander les fiches techniques', en: 'Request technical sheets', de: 'Datenblätter anfordern', ar: 'طلب البطاقات التقنية' },

    // --- PRODUCTS PAGE ---
    'prod.hero.desc': {
      fr: 'Des bâtonnets de maïs cuits au four, pensés pour les moments qui méritent plus de croquant.',
      en: 'Oven-baked corn sticks, designed for moments that deserve more crunch.',
      de: 'Im Ofen gebackene Maissticks – entwickelt für den Handel mit maximalem Crunch und 100 % veganer Rezeptur.',
      ar: 'أصابع ذرة مخبوزة في الفرن، مصممة للحظات التي تستحق قرمشة أكثر.'
    },
    'prod.spirit.title1': { fr: 'La vie mérite', en: 'Life deserves', de: 'Das Sortiment verdient', ar: 'الحياة تستحق' },
    'prod.spirit.title2': { fr: 'un peu plus', en: 'a little more', de: 'ein bisschen mehr', ar: 'القليل من' },
    'prod.spirit.title3': { fr: 'de crunch.', en: 'crunch.', de: 'Crunch.', ar: 'القرمشة الإضافية.' },
    'prod.spirit.desc': {
      fr: 'CRUNCHIX est né d’une idée simple : rendre les petits moments du quotidien plus savoureux, plus fun et plus mémorables.',
      en: 'CRUNCHIX was born from a simple idea: making everyday moments tastier, more fun, and more memorable.',
      de: 'CRUNCHIX entstand aus einer klaren Idee: moderne, gebackene Mais-Snacks mit starker Markenidentität und überzeugender Marge für den Handel.',
      ar: 'ولدت CRUNCHIX من فكرة بسيطة: جعل اللحظات اليومية الصغيرة أكثر لذة، أكثر متعة ولا تُنسى.'
    },
    'prod.spirit.closing': { fr: 'On ouvre. On croque. On profite.', en: 'Open. Crunch. Enjoy.', de: 'Öffnen. Knuspern. Genießen.', ar: 'نفتح. نقرمش. نستمتع.' },
    'prod.process.subtitle': {
      fr: 'Un produit simple. Une expérience nette.',
      en: 'A simple product. A clean experience.',
      de: 'Klare Rezeptur. Überzeugendes Geschmackserlebnis.',
      ar: 'منتج بسيط. تجربة واضحة.'
    },
    'prod.process.c1_title': { fr: 'MAÏS', en: 'CORN', de: 'MAIS', ar: 'ذرة' },
    'prod.process.c1_desc': { fr: 'Une base croustillante et familière.', en: 'A crispy and familiar base.', de: 'Eine knusprige und ausgewählte Maisbasis.', ar: 'قاعدة مقرمشة ومألوفة.' },
    'prod.process.c2_title': { fr: 'CUIT AU FOUR', en: 'OVEN-BAKED', de: 'IM OFEN GEBACKEN', ar: 'مخبوز في الفرن' },
    'prod.process.c2_desc': { fr: 'Une cuisson pensée pour garder le crunch.', en: 'Baked to lock in the crunch.', de: 'Nicht frittiert – schonend für den perfekten Crunch gebacken.', ar: 'طهي في الفرن للحفاظ على القرمشة.' },
    'prod.process.c3_title': { fr: 'ASSAISONNÉ', en: 'SEASONED', de: 'WÜRZUNG', ar: 'متبّل' },
    'prod.process.c3_desc': { fr: 'Des saveurs franches et reconnaissables.', en: 'Bold and recognizable flavors.', de: 'Intensive, unverwechselbare Geschmacksrichtungen.', ar: 'نكهات قوية ومميزة.' },
    'prod.process.c4_desc': { fr: 'Un snack qui a du caractère.', en: 'A snack with character.', de: 'Ein B2B-Snack mit starkem Charakter und hoher Drehung.', ar: 'وجبة خفيفة ذات طابع قوي.' },
    'prod.hot.tagline': { fr: 'Le croquant qui monte en température.', en: 'The crunch that turns up the heat.', de: 'Würziger Crunch mit intensiver Schärfe.', ar: 'القرمشة التي ترفع درجة الحرارة.' },
    'prod.hot.desc': {
      fr: 'Des bâtonnets de maïs cuits au four, croustillants et généreusement relevés, pour une expérience intense et pleine de caractère.',
      en: 'Oven-baked corn sticks, crispy and generously spiced, for an intense and bold experience.',
      de: 'Im Ofen gebackene Maissticks, knusprig und feurig gewürzt – 100 % vegan im 150-g-Beutel.',
      ar: 'أصابع ذرة مخبوزة في الفرن، مقرمشة ومتبلة بسخاء، لتجربة قوية ومليئة بالحماس.'
    },
    'prod.sweet.tagline': { fr: 'Une fraîcheur douce à chaque bouchée.', en: 'A sweet freshness in every bite.', de: 'Milde, aromatische Paprika-Note bei jedem Biss.', ar: 'انتعاش لطيف في كل قضمة.' },
    'prod.sweet.desc': {
      fr: 'Une saveur de poivron doux, équilibrée et colorée, avec le crunch signature de CRUNCHIX pour un snack facile à aimer et à partager.',
      en: 'A balanced and colorful sweet pepper flavor with the signature CRUNCHIX crunch, easy to love and share.',
      de: 'Ausgewogenes Paprika-Aroma kombiniert mit dem charakteristischen Crunch von CRUNCHIX – ideal für Familien und Impulseinkäufe.',
      ar: 'نكهة الفلفل الحلو المتوازنة والملونة، مع قرمشة CRUNCHIX المميزة لوجبة خفيفة يسهل حبها ومشاركتها.'
    },
    'prod.cheddar.tagline': { fr: 'Le plaisir du fromage à chaque bouchée.', en: 'The pleasure of cheese in every bite.', de: 'Kräftiger Cheddar-Geschmack – 100 % vegan & gebacken.', ar: 'متعة الجبن في كل قضمة.' },
    'prod.cheddar.desc': {
      fr: 'Une saveur généreuse, ronde et gourmande, avec le crunch signature de CRUNCHIX.',
      en: 'A generous, rich, and indulgent flavor with the signature CRUNCHIX crunch.',
      de: 'Vollmundiger, würziger Cheddar-Geschmack mit dem unverwechselbaren CRUNCHIX-Crunch (EAN 3760458700156).',
      ar: 'نكهة غنية، متكاملة وشهية، مع قرمشة CRUNCHIX المميزة.'
    },
    'prod.carton.badge': { fr: 'FORMAT CARTON', en: 'CARTON FORMAT', de: 'KARTON-GEBINDE', ar: 'حجم الكرتون' },
    'prod.carton.pro_badge': { fr: 'FORMAT PRO B2B', en: 'B2B PRO FORMAT', de: 'PROFI-HANDELSGEBINDE', ar: 'تعبئة B2B احترافية' },
    'prod.carton.title1': { fr: 'DU CRUNCH,', en: 'CRUNCH,', de: 'MAXIMALER CRUNCH,', ar: 'قرمشة،' },
    'prod.carton.title2': { fr: 'PAR CARTON.', en: 'BY THE CARTON.', de: 'IM KARTON.', ar: 'بالكرتون.' },
    'prod.carton.desc': {
      fr: '12 sachets de 150 g, réunis dans un même carton, prêts pour la palettisation Euro.',
      en: '12 bags of 150 g, packed in a single carton, ready for Euro palletization.',
      de: '12 Beutel à 150 g pro Karton (1,8 kg Nettogewicht / ca. 2,1 kg Bruttogewicht), optimal für Europaletten.',
      ar: '12 كيساً بوزن 150 غ، مجمعة في كرتون واحد وجاهزة للشحن.'
    },
    'prod.carton.per': { fr: 'PAR CARTON', en: 'PER CARTON', de: 'PRO KARTON', ar: 'لكل كرتون' },
    'prod.carton.weight': { fr: 'POIDS NET TOTAL', en: 'TOTAL NET WEIGHT', de: 'NETTOGEWICHT PRO KARTON', ar: 'الوزن الصافي الإجمالي' },
    'prod.lantico.badge': { fr: 'GAMME CAFÉ', en: 'COFFEE RANGE', de: 'KAFFEESORTIMENT', ar: 'تشكيلة القهوة' },
    'prod.lantico.title2': { fr: 'L’ESPRESSO ITALIEN.', en: 'THE ITALIAN ESPRESSO.', de: 'ITALIENISCHER ESPRESSO.', ar: 'الإسبريسو الإيطالي.' },
    'prod.lantico.tagline': {
      fr: 'L’intensité et le savoir-faire d’une torréfaction traditionnelle.',
      en: 'The intensity and craftsmanship of traditional roasting.',
      de: 'Die Intensität und Handwerkskunst traditioneller italienischer Röstung.',
      ar: 'قوة وخبرة التحميص التقليدي الأصيل.'
    },
    'prod.lantico.desc': {
      fr: 'Sélectionné et distribué par AMDAL FOOD, L’Antico propose des capsules et cafés d’exception pensés pour les professionnels, commerces et amateurs d’espresso authentique.',
      en: 'Selected and distributed by AMDAL FOOD, L’Antico offers exceptional capsules and coffees designed for professionals, retailers, and lovers of authentic espresso.',
      de: 'Ausgewählt und vertrieben von AMDAL FOOD: Caffè L’Antico bietet erstklassige Kaffeekapseln und ganze Bohnen für Handel, Gastronomie und B2B-Kunden.',
      ar: 'تم اختيارها وتوزيعها بواسطة AMDAL FOOD، تقدم L’Antico كبسولات وقهوة استثنائية مصممة للمحترفين، المتاجر وعشاق الإسبريسو الأصيل.'
    },
    'prod.lantico.spec1': { fr: 'ARÔME INTENSE', en: 'INTENSE AROMA', de: 'INTENSIVES AROMA', ar: 'نكهة قوية' },
    'prod.lantico.spec2': { fr: 'CONDITIONNEMENT ADAPTÉ', en: 'TAILORED PACKAGING', de: 'HANDELSGERECHTE VERPACKUNG', ar: 'تعبئة ملائمة' },
    'prod.lantico.btn': { fr: 'Référencer L’Antico', en: 'List L’Antico', de: 'L’Antico anfragen', ar: 'إدراج قهوة L’Antico' },
    'prod.lantico.intensity': { fr: 'Intensité', en: 'Intensity', de: 'Intensität', ar: 'الحدة' },
    'prod.lantico.var_all': { fr: 'Gamme complète', en: 'Full range', de: 'Gesamtsortiment', ar: 'التشكيلة الكاملة' },
    'prod.lantico.var_all_desc': {
      fr: 'Les trois capsules phares Red Premium, Gold Exclusive et Orange Arabica réunies pour vos rayons et CHR.',
      en: 'The three flagship Red Premium, Gold Exclusive, and Orange Arabica capsules for retail and HoReCa.',
      de: 'Die drei Topseller Red Premium, Gold Exclusive und Orange Arabica – ideal für Einzelhandel und HoReCa.',
      ar: 'الكبسولات الثلاث الرائدة Red Premium وGold Exclusive وOrange Arabica لمتاجركم والمقاهي.'
    },
    'prod.lantico.var_red_desc': {
      fr: 'Un espresso corsé à la crème veloutée, aux notes de cacao noir et de torréfaction intense.',
      en: 'A full-bodied espresso with velvety crema, dark cocoa notes, and intense roasting.',
      de: 'Kräftiger Espresso mit samtiger Crema, dunklen Kakaonoten und intensiver Röstung.',
      ar: 'إسبريسو قوي برغوة مخملية ونكهات الكاكاو الداكن والتحميص المكثف.'
    },
    'prod.lantico.var_gold_desc': {
      fr: 'L’équilibre parfait entre finesse aromatique et rondeur, idéal pour une dégustation quotidienne d’exception.',
      en: 'The perfect balance between aromatic finesse and smoothness for an exceptional daily espresso.',
      de: 'Ausgewogene Balance zwischen aromatischer Feinheit und samtiger Fülle für den täglichen Espresso-Genuss.',
      ar: 'توازن مثالي بين الرقة العطرية والنعومة لتجربة إسبريسو استثنائية يومياً.'
    },
    'prod.lantico.var_orange_desc': {
      fr: '100% Arabica sélectionné pour sa douceur florale, son acidité fine et sa finale délicate.',
      en: '100% Arabica selected for its floral sweetness, fine acidity, and delicate finish.',
      de: '100 % erlesene Arabica-Bohnen mit blumiger Milde, feiner Säure und elegantem Abgang.',
      ar: 'أرابيكا 100% مختارة لنعومتها الزهرية ونهايتها العطرية اللطيفة.'
    },
    'prod.lantico.var_beans': { fr: 'Grains Gold 1 kg', en: 'Gold Beans 1 kg', de: 'Ganze Bohnen Gold 1 kg', ar: 'حبوب Gold 1 كغ' },
    'prod.lantico.var_beans_desc': {
      fr: 'Format professionnel 1000 g en grains pour machines espresso, hôtels, restaurants et bureaux.',
      en: 'Professional 1000 g whole bean pack for espresso machines, hotels, restaurants, and offices.',
      de: 'Professionelle 1000-g-Packung ganze Bohnen für Siebträger, Vollautomaten, Hotellerie, Gastronomie und Büros.',
      ar: 'عبوة احترافية 1000 غ من الحبوب الكاملة لآلات الإسبريسو والفنادق والمطاعم والمكاتب.'
    },
    'prod.lantico.sub_caps': { fr: '10 capsules · Nespresso®', en: '10 capsules · Nespresso®', de: '10 Kapseln · Nespresso®-kompatibel', ar: '10 كبسولات · Nespresso®' },
    'prod.lantico.sub_beans': { fr: '1000 g · Grains', en: '1000 g · Whole Beans', de: '1000 g · Ganze Bohnen', ar: '1000 غ · حبوب كاملة' },
    'prod.tag.baked': { fr: 'Cuit au four', en: 'Oven-baked', de: 'Im Ofen gebacken', ar: 'مخبوز في الفرن' },
    'prod.tag.vegan': { fr: 'Vegan', en: 'Vegan', de: '100% Vegan', ar: 'نباتي' },
    'prod.tag.weight': { fr: '150 g net', en: '150 g net', de: '150 g Nettogewicht', ar: '150 غ صافي' },
    'prod.cta_quote': { fr: 'Demander un tarif pro', en: 'Request B2B pricing', de: 'B2B-Preis anfragen', ar: 'طلب تسعيرة مهنية' },

    // --- CONTACT PAGE ---
    'contact.breadcrumb': { fr: 'Accueil', en: 'Home', de: 'Startseite', ar: 'الرئيسية' },
    'contact.eyebrow': { fr: 'NOUS CONTACTER', en: 'CONTACT US', de: 'KONTAKT & B2B-ANFRAGE', ar: 'اتصل بنا' },
    'contact.title1': { fr: 'Échangeons sur', en: 'Let’s talk about', de: 'Sprechen wir über', ar: 'لنتناقش حول' },
    'contact.title2': { fr: 'votre marché.', en: 'your market.', de: 'Ihren Markt.', ar: 'سوقكم.' },
    'contact.subtitle': {
      fr: 'Vous souhaitez référencer CRUNCHIX ou L’Antico, distribuer nos produits ou développer une collaboration ? Présentez-nous votre besoin.',
      en: 'Want to list CRUNCHIX or L’Antico, distribute our products, or develop a collaboration? Tell us about your needs.',
      de: 'Sie möchten CRUNCHIX oder Caffè L’Antico listen, unsere Produkte vertreiben oder ein B2B-Angebot anfordern? Beschreiben Sie uns kurz Ihren Bedarf.',
      ar: 'هل ترغبون في إدراج CRUNCHIX أو L’Antico، توزيع منتجاتنا أو تطوير شراكة تجارية؟ اعرضوا علينا احتياجاتكم.'
    },
    'contact.aside.eyebrow1': { fr: 'UN ÉCHANGE PROFESSIONNEL', en: 'A PROFESSIONAL EXCHANGE', de: 'PERSÖNLICHER B2B-KONTAKT', ar: 'تواصل احترافي' },
    'contact.aside.title': {
      fr: 'Votre marché. Notre prochain échange.',
      en: 'Your market. Our next conversation.',
      de: 'Ihr Markt. Unser nächstes Gespräch.',
      ar: 'سوقكم. حوارنا القادم.'
    },
    'contact.aside.desc': {
      fr: 'Référencement, distribution ou partenariat : parlez-nous de votre activité et de vos besoins.',
      en: 'Product listing, distribution, or partnership: tell us about your business and needs.',
      de: 'Listung, Großhandel, Europaletten-Export oder Eigenmarken: Nennen Sie uns Ihre Anforderungen.',
      ar: 'الإدراج، التوزيع أو الشراكة: حدثونا عن نشاطكم واحتياجاتكم.'
    },
    'contact.aside.eyebrow2': { fr: 'VOTRE DEMANDE PEUT CONCERNER', en: 'YOUR INQUIRY MAY CONCERN', de: 'IHRE ANFRAGE KANN BETREFFEN', ar: 'قد يتعلق طلبكم بـ' },
    'contact.aside.li1': { fr: 'Le référencement de CRUNCHIX & L’Antico', en: 'Listing CRUNCHIX & L’Antico', de: 'Listung von CRUNCHIX & Caffè L’Antico', ar: 'إدراج منتجات CRUNCHIX و L’Antico' },
    'contact.aside.li2': { fr: 'La distribution de nos gammes (cartons & palettes Euro)', en: 'Distributing our ranges (cartons & Euro pallets)', de: 'Vertrieb unserer Produkte (Kartons & Europaletten)', ar: 'توزيع تشكيلاتنا الغذائية' },
    'contact.aside.li3': { fr: 'Fiches techniques, ISO 22000 & dossier export', en: 'Technical sheets, ISO 22000 & export docs', de: 'Datenblätter, ISO 22000 & Exportdokumente', ar: 'البطاقات التقنية وملف التصدير' },
    'contact.loc.eyebrow': { fr: 'NOTRE IMPLANTATION', en: 'OUR LOCATION', de: 'UNSER STANDORT', ar: 'موقعنا' },
    'contact.loc.desc': {
      fr: 'Une société française, ouverte aux échanges en France et à l’international.',
      en: 'A French company, open to business in France and internationally.',
      de: 'Ein französisches Unternehmen mit Fokus auf Frankreich, DACH, Europa und internationalen Export.',
      ar: 'شركة فرنسية، منفتحة على التبادل التجاري في فرنسا ودولياً.'
    },
    'contact.form.title': { fr: 'Présentez-nous votre besoin.', en: 'Tell us about your needs.', de: 'Schildern Sie uns Ihren Bedarf.', ar: 'اعرضوا علينا احتياجاتكم.' },
    'contact.form.required': {
      fr: 'Les champs marqués d’un astérisque sont obligatoires.',
      en: 'Fields marked with an asterisk are required.',
      de: 'Felder mit einem Sternchen (*) sind Pflichtfelder.',
      ar: 'الحقول التي تحمل علامة النجمة (*) إلزامية.'
    },
    'contact.form.name': { fr: 'Nom et prénom *', en: 'Full name *', de: 'Vor- und Nachname *', ar: 'الاسم الكامل *' },
    'contact.form.company': { fr: 'Entreprise *', en: 'Company *', de: 'Unternehmen *', ar: 'الشركة *' },
    'contact.form.country': { fr: 'Pays *', en: 'Country *', de: 'Land *', ar: 'الدولة *' },
    'contact.form.activity': { fr: 'Votre activité', en: 'Your business activity', de: 'Ihre Branche / Tätigkeit', ar: 'نشاطكم التجاري' },
    'contact.form.activity_ph': {
      fr: 'Ex. distributeur alimentaire, grossiste, enseigne...',
      en: 'e.g. food distributor, wholesaler, retail chain...',
      de: 'z. B. Lebensmittelgroßhandel, Distributor, Einzelhandelskette...',
      ar: 'مثال: موزع أغذية، تاجر جملة، سلسلة متاجر...'
    },
    'contact.form.legend': { fr: 'Comment vous contacter ? *', en: 'How can we contact you? *', de: 'Wie dürfen wir Sie kontaktieren? *', ar: 'كيف يمكننا التواصل معكم؟ *' },
    'contact.form.contact_help': {
      fr: 'Renseignez au moins un moyen de contact : e-mail ou téléphone.',
      en: 'Provide at least one contact method: email or phone.',
      de: 'Bitte geben Sie mindestens eine Kontaktmöglichkeit an: E-Mail oder Telefon.',
      ar: 'يرجى إدخال وسيلة تواصل واحدة على الأقل: البريد الإلكتروني أو الهاتف.'
    },
    'contact.form.email': { fr: 'E-mail professionnel', en: 'Business email', de: 'Geschäftliche E-Mail', ar: 'البريد الإلكتروني المهني' },
    'contact.form.phone': { fr: 'Téléphone', en: 'Phone', de: 'Telefon', ar: 'الهاتف' },
    'contact.form.phone_ph': { fr: 'Votre numéro', en: 'Your phone number', de: 'Ihre Telefonnummer', ar: 'رقم هاتفكم' },
    'contact.form.message': { fr: 'Votre message *', en: 'Your message *', de: 'Ihre Nachricht *', ar: 'رسالتكم *' },
    'contact.form.submit': { fr: 'Envoyer ma demande', en: 'Send my inquiry', de: 'Anfrage absenden', ar: 'إرسال طلبي' },
    'contact.form.success': {
      fr: 'Votre demande a bien été envoyée !',
      en: 'Your inquiry has been sent successfully!',
      de: 'Ihre Anfrage wurde erfolgreich übermittelt!',
      ar: 'تم إرسال طلبكم بنجاح!'
    },
    'contact.form.err_required': {
      fr: 'Veuillez remplir tous les champs obligatoires (*).',
      en: 'Please fill in all required fields (*).',
      de: 'Bitte füllen Sie alle Pflichtfelder (*) aus.',
      ar: 'يرجى ملء جميع الحقول الإلزامية (*).'
    },
    'contact.form.err_contact': {
      fr: 'Veuillez renseigner au moins un moyen de contact (e-mail ou téléphone).',
      en: 'Please provide at least one contact method (email or phone).',
      de: 'Bitte geben Sie mindestens eine Kontaktmöglichkeit (E-Mail oder Telefon) an.',
      ar: 'يرجى إدخال وسيلة تواصل واحدة على الأقل (البريد الإلكتروني أو الهاتف).'
    }
  };

  constructor() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en' || saved === 'de' || saved === 'ar') {
        this.applyLanguage(saved, false);
      }
    }
  }

  setLanguage(lang: Language | string): void {
    if (lang === 'fr' || lang === 'en' || lang === 'de' || lang === 'ar') {
      this.applyLanguage(lang, true);
    }
  }

  private applyLanguage(lang: Language, persist: boolean): void {
    this.currentLang = lang;
    if (persist && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  }

  getLanguage(): Language {
    return this.currentLang;
  }

  translate(key: string): string {
    return this.dictionary[key]?.[this.currentLang] || key;
  }
}
