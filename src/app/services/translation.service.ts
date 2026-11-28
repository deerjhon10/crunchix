import { Injectable } from '@angular/core';

export type Language = 'fr' | 'en' | 'de';

const STORAGE_KEY = 'amdal_lang';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  public currentLang: Language = 'fr';

  private dictionary: Record<string, Record<Language, string>> = {
    // --- NAVIGATION (2 ONGLETS UNIQUEMENT) ---
    'nav.about': {
      fr: 'À propos de nous',
      en: 'About Us',
      de: 'Über uns'
    },
    'nav.contact': {
      fr: 'Contact',
      en: 'Contact',
      de: 'Kontakt'
    },
    'topbar.notice': {
      fr: 'Portail B2B en mise à jour · Activité commerciale active',
      en: 'B2B portal updating · Commercial operations active',
      de: 'B2B-Portal im Aufbau · Geschäftsbetrieb läuft normal'
    },

    // --- BANNIÈRE PRINCIPALE EN CONSTRUCTION ---
    'uc.badge': {
      fr: 'PORTAIL B2B · MAINTENANCE & MISE À JOUR',
      en: 'B2B PORTAL · MAINTENANCE & UPDATE',
      de: 'B2B-PORTAL · WARTUNG & AKTUALISIERUNG'
    },
    'uc.title1': {
      fr: 'SITE',
      en: 'WEBSITE',
      de: 'WEBSITE'
    },
    'uc.title2': {
      fr: 'EN CONSTRUCTION',
      en: 'UNDER CONSTRUCTION',
      de: 'IM AUFBAU'
    },
    'uc.subtitle': {
      fr: 'Notre nouveau portail B2B est en cours de finalisation',
      en: 'Our new B2B portal is currently being finalized',
      de: 'Unser neues B2B-Portal wird derzeit fertiggestellt'
    },
    'uc.reassure': {
      fr: 'L’activité commerciale, le développement et la distribution d’AMDAL FOOD continuent normalement en France et à l’international. Nos équipes restent pleinement disponibles pour vos demandes de partenariats, de distribution et de fiches techniques.',
      en: 'AMDAL FOOD’s commercial operations, product development, and distribution continue as normal in France and internationally. Our teams remain fully available for partnerships, distribution inquiries, and technical documentation.',
      de: 'Der Geschäftsbetrieb, die Produktentwicklung und der B2B-Vertrieb von AMDAL FOOD laufen in Frankreich und international uneingeschränkt weiter. Unser Team steht Ihnen jederzeit für Anfragen, Partnerschaften und technische Datenblätter zur Verfügung.'
    },
    'uc.cta_contact': {
      fr: 'Contacter notre équipe B2B',
      en: 'Contact our B2B team',
      de: 'B2B-Team kontaktieren'
    },
    'uc.cta_about': {
      fr: 'Découvrir AMDAL FOOD',
      en: 'Discover AMDAL FOOD',
      de: 'Über AMDAL FOOD erfahren'
    },

    // --- ONGLET 1 : À PROPOS DE NOUS ---
    'about.eyebrow': {
      fr: 'PRÉSENTATION CORPORATE',
      en: 'CORPORATE PROFILE',
      de: 'UNTERNEHMENSPROFIL'
    },
    'about.title1': {
      fr: 'Qui',
      en: 'Who',
      de: 'Wer'
    },
    'about.title2': {
      fr: 'sommes-nous ?',
      en: 'we are',
      de: 'wir sind'
    },
    'about.lead': {
      fr: 'Société française basée en Île-de-France, AMDAL FOOD développe, formule et distribue des solutions alimentaires innovantes pour les professionnels en France et à l’international.',
      en: 'A French company based in Île-de-France, AMDAL FOOD develops, formulates, and distributes innovative food solutions for professionals in France and internationally.',
      de: 'Als französisches Unternehmen mit Sitz in der Île-de-France entwickelt, konzipiert und vertreibt AMDAL FOOD innovative Lebensmittelkonzepte für Geschäftskunden in Frankreich und weltweit.'
    },
    'about.body': {
      fr: 'Nous accompagnons les centrales d’achat, enseignes, distributeurs, grossistes, détaillants et franchisés avec une offre B2B claire, une traçabilité rigoureuse et des relations commerciales durables, incluant des solutions sur mesure et marques distributeurs (MDD).',
      en: 'We support buying groups, retail chains, distributors, wholesalers, retailers, and franchisees with a clear B2B offer, strict traceability, and lasting commercial partnerships, including custom private-label (MDD) solutions.',
      de: 'Wir betreuen Einkaufszentralen, Einzelhandelsketten, Distributoren, Großhändler, Fachhändler und Franchisenehmer mit klaren B2B-Strukturen, lückenloser Rückverfolgbarkeit und nachhaltigen Partnerschaften inklusive Private-Label-Lösungen.'
    },
    'about.meta.hq_label': { fr: 'Siège social', en: 'Headquarters', de: 'Unternehmenssitz' },
    'about.meta.hq_val': { fr: 'Île-de-France, France', en: 'Île-de-France, France', de: 'Île-de-France, Frankreich' },
    'about.meta.scope_label': { fr: 'Zone d’activité', en: 'Coverage', de: 'Absatzmärkte' },
    'about.meta.scope_val': { fr: 'France, Europe & International', en: 'France, Europe & International', de: 'Frankreich, Europa & International' },
    'about.meta.model_label': { fr: 'Positionnement', en: 'Positioning', de: 'Geschäftsmodell' },
    'about.meta.model_val': { fr: 'Développeur & Distributeur B2B / MDD', en: 'B2B Brand Developer & Distributor', de: 'B2B-Markenentwickler & Distributor' },

    'about.pillars.eyebrow': {
      fr: 'EXPERTISE & ENGAGEMENTS',
      en: 'EXPERTISE & COMMITMENTS',
      de: 'KOMPETENZEN & STANDARDS'
    },
    'about.pillars.t1': {
      fr: 'Nos piliers',
      en: 'Our pillars',
      de: 'Unsere Säulen'
    },
    'about.pillars.t2': {
      fr: '& services',
      en: '& services',
      de: '& Leistungen'
    },
    'about.p1.tag': { fr: '01 · R&D & RECETTES', en: '01 · R&D & RECIPES', de: '01 · ENTWICKLUNG' },
    'about.p1.title': { fr: 'Développement & Innovation', en: 'Development & Innovation', de: 'Entwicklung & Innovation' },
    'about.p1.desc': {
      fr: 'Conception et formulation de recettes modernes et équilibrées, élaborées avec des matières premières sélectionnées et un profil nutritionnel maîtrisé.',
      en: 'Design and formulation of modern, balanced recipes crafted from carefully selected raw materials with a controlled nutritional profile.',
      de: 'Konzeption und Entwicklung moderner, ausgewogener Rezepturen aus ausgewählten Rohstoffen mit kontrolliertem Nährwertprofil.'
    },
    'about.p2.tag': { fr: '02 · B2B & MDD', en: '02 · B2B & PRIVATE LABEL', de: '02 · B2B & PRIVATE LABEL' },
    'about.p2.title': { fr: 'Distribution & Marques Propres (MDD)', en: 'Distribution & Private Label (MDD)', de: 'Vertrieb & Eigenmarken (Private Label)' },
    'about.p2.desc': {
      fr: 'Commercialisation directe et développement de gammes sous marque propre ou marque distributeur (MDD), avec un conditionnement pensé pour les grossistes, distributeurs et enseignes.',
      en: 'Direct marketing and development of own-brand or private-label ranges tailored to the operational needs of wholesalers, distributors, and retail chains.',
      de: 'Direktvertrieb sowie Entwicklung maßgeschneiderter Eigenmarkenkonzepte (Private Label), abgestimmt auf Großhändler, Distributoren und Handelsketten.'
    },
    'about.p3.tag': { fr: '03 · CONFORMITÉ UE', en: '03 · EU COMPLIANCE', de: '03 · KONFORMITÄT' },
    'about.p3.title': { fr: 'Qualité & Conformité', en: 'Quality & Compliance', de: 'Qualität & Konformität' },
    'about.p3.desc': {
      fr: 'Système rigoureux de sécurité alimentaire, traçabilité complète par lot et conformité stricte aux réglementations européennes en vigueur.',
      en: 'Strict food safety management, complete batch traceability, and full compliance with applicable European regulations.',
      de: 'Strenges Lebensmittelsicherheits-Management, lückenlose Chargenrückverfolgbarkeit und vollständige Einhaltung der geltenden EU-Vorschriften.'
    },
    'about.p4.tag': { fr: '04 · FLUX EXPORT', en: '04 · EXPORT FLOWS', de: '04 · EXPORTLOGISTIK' },
    'about.p4.title': { fr: 'Export & Logistique Internationale', en: 'Export & International Logistics', de: 'Export & Internationale Logistik' },
    'about.p4.desc': {
      fr: 'Expédition maîtrisée depuis la France vers l’Europe et l’international (palettes Euro), accompagnée d’un dossier douanier complet : Certificat d’Origine, EUR.1, HS Code et fiches techniques.',
      en: 'Streamlined shipping from France to Europe and worldwide (Euro pallets), supported by complete export documentation: Certificate of Origin, EUR.1, HS Code, and technical sheets.',
      de: 'Zuverlässiger Versand ab Frankreich nach Europa und weltweit (Europaletten) inklusive kompletter Exportdokumentation: Ursprungszeugnis, EUR.1, HS-Code und Datenblätter.'
    },

    'about.circuits.title': {
      fr: 'Partenaires & circuits servis',
      en: 'Partners & distribution channels',
      de: 'Unsere Handelspartner & Vertriebskanäle'
    },
    'about.c1': { fr: 'Centrales d’achat', en: 'Buying groups', de: 'Einkaufszentralen' },
    'about.c2': { fr: 'Enseignes retail', en: 'Retail chains', de: 'Einzelhandelsketten' },
    'about.c3': { fr: 'Distributeurs', en: 'Distributors', de: 'Distributoren' },
    'about.c4': { fr: 'Grossistes', en: 'Wholesalers', de: 'Großhändler' },
    'about.c5': { fr: 'Importateurs', en: 'Importers', de: 'Importeure' },
    'about.c6': { fr: 'Franchisés', en: 'Franchisees', de: 'Franchisenehmer' },

    // --- ONGLET 2 : CONTACT ---
    'contact.eyebrow': { fr: 'CONTACT DIRECT B2B', en: 'DIRECT B2B CONTACT', de: 'DIREKTER B2B-KONTAKT' },
    'contact.title1': {
      fr: 'Échangeons sur',
      en: 'Let’s talk about',
      de: 'Sprechen wir über'
    },
    'contact.title2': {
      fr: 'votre marché.',
      en: 'your market.',
      de: 'Ihren Markt.'
    },
    'contact.subtitle': {
      fr: 'Demande commerciale, partenariat de distribution ou envoi de notre documentation par e-mail : contactez directement notre équipe.',
      en: 'Commercial inquiries, distribution partnerships, or documentation requests by email: reach our team directly.',
      de: 'Geschäftliche Anfragen, Vertriebspartnerschaften oder Anforderung unserer Unterlagen per E-Mail: Kontaktieren Sie uns direkt.'
    },
    'contact.card.title': { fr: 'Coordonnées directes B2B', en: 'Direct B2B Contact Details', de: 'Direkte B2B-Kontaktdaten' },
    'contact.card.phone': { fr: 'Téléphone', en: 'Phone', de: 'Telefon' },
    'contact.card.email': { fr: 'Adresse Gmail / E-mail', en: 'Gmail / Email Address', de: 'Gmail- / E-Mail-Adresse' },
    'contact.card.service_email': { fr: 'Service Client', en: 'Customer Service', de: 'Kundenservice' },
    'contact.card.location': { fr: 'Localisation & Zone d’activité', en: 'Location & Coverage', de: 'Standort & Absatzgebiet' },
    'contact.card.location_val': {
      fr: 'Île-de-France, France — France & International',
      en: 'Île-de-France, France — France & International',
      de: 'Île-de-France, Frankreich — Frankreich & International'
    },
    'contact.card.wa_btn': {
      fr: 'Discuter sur WhatsApp Business',
      en: 'Chat on WhatsApp Business',
      de: 'Über WhatsApp Business schreiben'
    },

    'contact.form.title': {
      fr: 'Formulaire de contact rapide B2B',
      en: 'Quick B2B Contact Form',
      de: 'Schnelles B2B-Kontaktformular'
    },
    'contact.form.desc': {
      fr: 'Envoyez une demande commerciale ou demandez notre documentation complète par e-mail.',
      en: 'Send a commercial inquiry or request our full presentation and documentation by email.',
      de: 'Senden Sie eine geschäftliche Anfrage oder fordern Sie unsere Unterlagen per E-Mail an.'
    },
    'contact.form.name': { fr: 'Nom complet *', en: 'Full name *', de: 'Vollständiger Name *' },
    'contact.form.company': { fr: 'Société *', en: 'Company *', de: 'Unternehmen *' },
    'contact.form.email': { fr: 'Email professionnel *', en: 'Business email *', de: 'Geschäftliche E-Mail *' },
    'contact.form.email_ph': { fr: 'nom@entreprise.com', en: 'name@company.com', de: 'name@firma.de' },
    'contact.form.phone': { fr: 'Téléphone *', en: 'Phone *', de: 'Telefon *' },
    'contact.form.phone_ph': { fr: '+33 6 12 34 56 78', en: '+33 6 12 34 56 78', de: '+49 170 1234567' },
    'contact.form.message': { fr: 'Message *', en: 'Message *', de: 'Nachricht *' },
    'contact.form.message_ph': {
      fr: 'Précisez votre demande (partenariat, distribution, documentation)...',
      en: 'Describe your inquiry (partnership, distribution, documentation)...',
      de: 'Beschreiben Sie kurz Ihr Anliegen (Partnerschaft, Vertrieb, Unterlagen)...'
    },
    'contact.form.submit': { fr: 'Envoyer', en: 'Send', de: 'Senden' },
    'contact.form.sending': { fr: 'Envoi en cours...', en: 'Sending...', de: 'Wird gesendet...' },
    'contact.form.err_field_required': {
      fr: 'Ce champ est obligatoire.',
      en: 'This field is required.',
      de: 'Dieses Feld ist erforderlich.'
    },
    'contact.form.err_email': {
      fr: 'Veuillez saisir une adresse email valide (ex: nom@entreprise.com).',
      en: 'Please enter a valid email address (e.g., name@company.com).',
      de: 'Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. name@firma.de).'
    },
    'contact.form.err_phone': {
      fr: 'Veuillez saisir un numéro de téléphone valide (chiffres et indicatif +33, +49...).',
      en: 'Please enter a valid phone number (digits and country code +33, +49...).',
      de: 'Bitte geben Sie eine gültige Telefonnummer ein (Ziffern und Vorwahl +49, +33...).'
    },
    'contact.form.err_form_summary': {
      fr: 'Veuillez corriger les champs signalés en rouge avant d’envoyer votre demande.',
      en: 'Please correct the highlighted fields before submitting your inquiry.',
      de: 'Bitte korrigieren Sie die markierten Felder vor dem Absenden Ihrer Anfrage.'
    },
    'contact.success.title1': {
      fr: 'Message envoyé',
      en: 'Message sent',
      de: 'Nachricht'
    },
    'contact.success.title2': {
      fr: 'avec succès !',
      en: 'successfully!',
      de: 'erfolgreich gesendet!'
    },
    'contact.success.desc': {
      fr: 'Merci pour votre demande. L’équipe commerciale B2B d’AMDAL FOOD a bien reçu votre message et vous répondra sous 24 à 48 heures ouvrées.',
      en: 'Thank you for reaching out. The AMDAL FOOD B2B sales team has received your inquiry and will get back to you within 24 to 48 business hours.',
      de: 'Vielen Dank für Ihre Anfrage. Das B2B-Vertriebsteam von AMDAL FOOD hat Ihre Nachricht erhalten und wird sich innerhalb von 24 bis 48 Werktagen bei Ihnen melden.'
    },
    'contact.success.another': {
      fr: 'Envoyer un autre message',
      en: 'Send another message',
      de: 'Weitere Nachricht senden'
    },

    // --- FOOTER ---
    'footer.desc': {
      fr: 'Développement et distribution alimentaire B2B — France & International.',
      en: 'B2B food development and distribution — France & International.',
      de: 'B2B-Lebensmittelentwicklung und -vertrieb — Frankreich & International.'
    },
    'footer.nav': { fr: 'NAVIGATION', en: 'NAVIGATION', de: 'NAVIGATION' },
    'footer.contact': { fr: 'CONTACT', en: 'CONTACT', de: 'KONTAKT' },
    'footer.rights': {
      fr: '© 2026 AMDAL FOOD. Tous droits réservés.',
      en: '© 2026 AMDAL FOOD. All rights reserved.',
      de: '© 2026 AMDAL FOOD. Alle Rechte vorbehalten.'
    }
  };

  constructor() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en' || saved === 'de') {
        this.applyLanguage(saved, false);
      }
    }
  }

  setLanguage(lang: Language | string): void {
    if (lang === 'fr' || lang === 'en' || lang === 'de') {
      this.applyLanguage(lang, true);
    }
  }

  private applyLanguage(lang: Language, persist: boolean): void {
    this.currentLang = lang;
    if (persist && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage quota errors
      }
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = 'ltr';
    }
  }

  getLanguage(): Language {
    return this.currentLang;
  }

  translate(key: string): string {
    return this.dictionary[key]?.[this.currentLang] || key;
  }
}
