/**
 * BBS i18n — lightweight internationalisation
 * All text is tagged with data-i18n="key" in HTML.
 * Add a locale by extending the `locales` object.
 */

const locales = {
  en: {
    // Navigation
    "nav.services":          "Services",
    "nav.industrial":        "Industrial Maintenance",
    "nav.it":                "IT & Software",
    "nav.about":             "About",
    "nav.why":               "Why BBS",
    "nav.contact":           "Contact",
    "nav.contact_cta":       "Get in Touch",

    // Hero
    "hero.eyebrow":          "Consulting · Engineering · Technology",
    "hero.title_1":          "Bridging Industry",
    "hero.title_2":          "and Innovation",
    "hero.subtitle":         "Best Bridge Services connects deep industrial engineering expertise with cutting-edge technology solutions — delivering measurable results for manufacturers, plant operators, and forward-thinking businesses across Italy, Europe, Latin America, and beyond.",
    "hero.cta_primary":      "Explore Our Services",
    "hero.cta_secondary":    "Contact Us",
    "hero.scroll":           "Scroll",

    // Services section (home)
    "services.eyebrow":      "What We Do",
    "services.title":        "Two Pillars, One Bridge",
    "services.subtitle":     "Our dual expertise in heavy industrial maintenance and modern software solutions is what sets BBS apart — and what makes us uniquely qualified to solve problems that span both worlds.",

    // Pillar 1 — Industrial
    "pillar1.label":         "Industrial Expertise",
    "pillar1.title":         "Industrial Maintenance Engineering",
    "pillar1.lead":          "Deep expertise in paper machinery, reliability engineering, and plant optimisation — keeping your production line running at peak efficiency.",
    "pillar1.li1":           "Preventive and predictive maintenance programs",
    "pillar1.li2":           "Paper machinery: refiners, headboxes, press sections, dryers",
    "pillar1.li3":           "Root-cause failure analysis and troubleshooting",
    "pillar1.li4":           "Spare parts management and critical inventory planning",
    "pillar1.li5":           "Downtime reduction and OEE optimisation",
    "pillar1.li6":           "Plant reliability audits and improvement roadmaps",
    "pillar1.cta":           "Full Industrial Services →",

    // Pillar 2 — IT
    "pillar2.label":         "Technology Solutions",
    "pillar2.title":         "IT & Software Solutions",
    "pillar2.lead":          "Custom digital tools — from corporate websites to AI-powered automation — built with engineering precision and a deep understanding of industrial business needs.",
    "pillar2.li1":           "Corporate and product websites, web applications",
    "pillar2.li2":           "AI & machine learning: prediction, classification, anomaly detection",
    "pillar2.li3":           "Industrial automation and data pipelines",
    "pillar2.li4":           "Dashboard and reporting tools for operations teams",
    "pillar2.li5":           "Custom software integrations and APIs",
    "pillar2.li6":           "Digital transformation consulting",
    "pillar2.cta":           "Full IT Services →",

    // Stats strip
    "stats.years":           "Years of Industrial Experience",
    "stats.machinery":       "Types of Paper Machinery Maintained",
    "stats.solutions":       "Software & AI Solutions Delivered",
    "stats.countries":       "Countries Served",

    // About teaser
    "about.eyebrow":         "Who We Are",
    "about.title":           "Founded on the Principle That the Best Solutions Come From Understanding Both Worlds",
    "about.body":            "Best Bridge Services was built to fill a gap that most consulting firms ignore: the space between heavy industrial operations and the technology needed to run them better. Our founders bring together plant-floor experience in paper manufacturing with modern software engineering — a combination that is rare, and that our clients rely on.",
    "about.cta":             "Our Full Story →",

    // Why BBS (home teaser)
    "why.eyebrow":           "Why Choose BBS",
    "why.title":             "The Advantage of the Bridge",
    "why.1.num":             "01",
    "why.1.title":           "Dual Expertise",
    "why.1.body":            "We hold both industrial and technology competencies in house — no hand-offs, no translation layer, no miscommunication between your plant and your IT team.",
    "why.2.num":             "02",
    "why.2.title":           "Engineering Precision",
    "why.2.body":            "Every recommendation is grounded in measurable data and real operating experience. We do not over-engineer, and we do not cut corners.",
    "why.3.num":             "03",
    "why.3.title":           "Practical Solutions",
    "why.3.body":            "Theory is cheap. We focus on implementations that fit your budget, your team, and your production schedule — and that produce visible results within weeks, not years.",
    "why.4.num":             "04",
    "why.4.title":           "Long-Term Partnership",
    "why.4.body":            "We measure success by your results, not our billable hours. BBS is built to grow with your operations and evolve your technology stack over time.",

    // CTA section
    "cta.title":             "Ready to Build the Bridge?",
    "cta.body":              "Whether you need a maintenance engineer on the floor or a software team building your next industrial platform, BBS is ready to talk.",
    "cta.primary":           "Contact Us",
    "cta.secondary":         "View All Services",

    // Footer
    "footer.tagline":        "Bridging heavy industry and modern technology across Italy, Europe, Latin America, and beyond.",
    "footer.services":       "Services",
    "footer.company":        "Company",
    "footer.contact_title":  "Contact",
    "footer.link.industrial": "Industrial Maintenance",
    "footer.link.it":         "IT & Software",
    "footer.link.about":      "About BBS",
    "footer.link.why":        "Why BBS",
    "footer.link.contact":    "Contact Us",
    "footer.link.guidelines": "Brand Guidelines",
    "footer.address":         "Via [Placeholder] 00, 00000 [City], Italy",
    "footer.email":           "info@bestbridgeservices.it",
    "footer.phone":           "+39 324 951 8188",
    "footer.copy":            "© 2024 Best Bridge Services S.r.l. All rights reserved.",
    "footer.privacy":         "Privacy Policy",
    "footer.legal":           "Legal Notice",

    // About page
    "about_page.title":      "About Best Bridge Services",
    "about_page.subtitle":   "We are engineers and technologists united by the belief that industry and innovation are not opposites — they are partners.",

    // Contact page
    "contact.title":         "Get in Touch",
    "contact.subtitle":      "Tell us about your project or challenge. We will get back to you within one business day.",
    "contact.name":          "Full Name",
    "contact.company":       "Company",
    "contact.email":         "Email Address",
    "contact.phone":         "Phone (optional)",
    "contact.service":       "Area of Interest",
    "contact.service_opt1":  "— Select a service —",
    "contact.service_opt2":  "Industrial Maintenance Engineering",
    "contact.service_opt3":  "IT & Software Solutions",
    "contact.service_opt4":  "Both / Not sure yet",
    "contact.message":       "Your Message",
    "contact.submit":        "Send Message",
    "contact.sending":       "Sending…",
  },

  it: {
    // Navigation
    "nav.services":          "Servizi",
    "nav.industrial":        "Manutenzione Industriale",
    "nav.it":                "IT & Software",
    "nav.about":             "Chi Siamo",
    "nav.why":               "Perché BBS",
    "nav.contact":           "Contatti",
    "nav.contact_cta":       "Contattaci",

    // Hero
    "hero.eyebrow":          "Consulenza · Ingegneria · Tecnologia",
    "hero.title_1":          "Connettere Industria",
    "hero.title_2":          "e Innovazione",
    "hero.subtitle":         "Best Bridge Services unisce decenni di esperienza nell'ingegneria industriale a soluzioni tecnologiche all'avanguardia — risultati misurabili per produttori, operatori di impianti e aziende innovative in Italia e in Europa.",
    "hero.cta_primary":      "I Nostri Servizi",
    "hero.cta_secondary":    "Contattaci",
    "hero.scroll":           "Scorri",

    // Services section (home)
    "services.eyebrow":      "Cosa Facciamo",
    "services.title":        "Due Pilastri, Un Ponte",
    "services.subtitle":     "La nostra doppia competenza in manutenzione industriale pesante e soluzioni software moderne è ciò che distingue BBS — e che ci rende in grado di risolvere problemi che attraversano entrambi i mondi.",

    // Pillar 1
    "pillar1.label":         "Competenza Industriale",
    "pillar1.title":         "Ingegneria di Manutenzione Industriale",
    "pillar1.lead":          "Decenni di esperienza pratica in macchinari per carta, ingegneria di affidabilità e ottimizzazione degli impianti — per mantenere la linea di produzione alla massima efficienza.",
    "pillar1.li1":           "Programmi di manutenzione preventiva e predittiva",
    "pillar1.li2":           "Macchine per carta: raffinatori, casse di afflusso, sezioni di pressatura, essiccatori",
    "pillar1.li3":           "Analisi delle cause di guasto e troubleshooting",
    "pillar1.li4":           "Gestione dei ricambi e pianificazione delle scorte critiche",
    "pillar1.li5":           "Riduzione dei fermi e ottimizzazione OEE",
    "pillar1.li6":           "Audit di affidabilità e roadmap di miglioramento",
    "pillar1.cta":           "Tutti i Servizi Industriali →",

    // Pillar 2
    "pillar2.label":         "Soluzioni Tecnologiche",
    "pillar2.title":         "Soluzioni IT & Software",
    "pillar2.lead":          "Strumenti digitali su misura — da siti web aziendali ad automazione con AI — realizzati con precisione ingegneristica e profonda comprensione delle esigenze industriali.",
    "pillar2.li1":           "Siti web aziendali e applicazioni web",
    "pillar2.li2":           "AI e machine learning: previsione, classificazione, rilevamento anomalie",
    "pillar2.li3":           "Automazione industriale e pipeline di dati",
    "pillar2.li4":           "Dashboard e strumenti di reporting per i team operativi",
    "pillar2.li5":           "Integrazioni software personalizzate e API",
    "pillar2.li6":           "Consulenza per la trasformazione digitale",
    "pillar2.cta":           "Tutti i Servizi IT →",

    // Stats
    "stats.years":           "Anni di Esperienza Industriale",
    "stats.machinery":       "Tipi di Macchinari per Carta Manutenuti",
    "stats.solutions":       "Soluzioni Software & AI Consegnate",
    "stats.countries":       "Paesi Serviti",

    // About teaser
    "about.eyebrow":         "Chi Siamo",
    "about.title":           "Fondati sul Principio che le Migliori Soluzioni Nascono dalla Comprensione di Entrambi i Mondi",
    "about.body":            "Best Bridge Services è nata per colmare un divario che la maggior parte delle società di consulenza ignora: lo spazio tra le operazioni industriali pesanti e la tecnologia necessaria per gestirle meglio.",
    "about.cta":             "La Nostra Storia →",

    // Why BBS
    "why.eyebrow":           "Perché Scegliere BBS",
    "why.title":             "Il Vantaggio del Ponte",
    "why.1.num":             "01",
    "why.1.title":           "Doppia Competenza",
    "why.1.body":            "Abbiamo sia competenze industriali che tecnologiche in casa — nessun passaggio di mano, nessun layer di traduzione, nessuna comunicazione errata.",
    "why.2.num":             "02",
    "why.2.title":           "Precisione Ingegneristica",
    "why.2.body":            "Ogni raccomandazione è fondata su dati misurabili e vera esperienza operativa. Non ingegnerizziamo eccessivamente, e non tagliamo gli angoli.",
    "why.3.num":             "03",
    "why.3.title":           "Soluzioni Pratiche",
    "why.3.body":            "La teoria è economica. Ci concentriamo su implementazioni che si adattano al tuo budget, al tuo team e alla tua programmazione produttiva.",
    "why.4.num":             "04",
    "why.4.title":           "Partnership a Lungo Termine",
    "why.4.body":            "Misuriamo il successo con i tuoi risultati. BBS è costruita per crescere con le tue operazioni.",

    // CTA
    "cta.title":             "Pronti a Costruire il Ponte?",
    "cta.body":              "Che tu abbia bisogno di un ingegnere di manutenzione in pianta o di un team software, BBS è pronta a parlare.",
    "cta.primary":           "Contattaci",
    "cta.secondary":         "Tutti i Servizi",

    // Footer
    "footer.tagline":        "Connettere industria pesante e tecnologia moderna in Italia e in Europa.",
    "footer.services":       "Servizi",
    "footer.company":        "Azienda",
    "footer.contact_title":  "Contatti",
    "footer.link.industrial": "Manutenzione Industriale",
    "footer.link.it":         "IT & Software",
    "footer.link.about":      "Chi Siamo",
    "footer.link.why":        "Perché BBS",
    "footer.link.contact":    "Contattaci",
    "footer.link.guidelines": "Brand Guidelines",
    "footer.address":         "Via [Placeholder] 00, 00000 [Città], Italia",
    "footer.email":           "info@bestbridgeservices.it",
    "footer.phone":           "+39 324 951 8188",
    "footer.copy":            "© 2024 Best Bridge Services S.r.l. Tutti i diritti riservati.",
    "footer.privacy":         "Privacy Policy",
    "footer.legal":           "Note Legali",

    // Contact
    "contact.title":         "Contattaci",
    "contact.subtitle":      "Raccontaci il tuo progetto o la tua sfida. Ti risponderemo entro un giorno lavorativo.",
    "contact.name":          "Nome e Cognome",
    "contact.company":       "Azienda",
    "contact.email":         "Indirizzo Email",
    "contact.phone":         "Telefono (opzionale)",
    "contact.service":       "Area di Interesse",
    "contact.service_opt1":  "— Seleziona un servizio —",
    "contact.service_opt2":  "Ingegneria di Manutenzione Industriale",
    "contact.service_opt3":  "Soluzioni IT & Software",
    "contact.service_opt4":  "Entrambi / Non sono sicuro",
    "contact.message":       "Il Tuo Messaggio",
    "contact.submit":        "Invia Messaggio",
    "contact.sending":       "Invio in corso…",
  }
};

const DEFAULT_LANG = 'en';

const i18n = {
  current: DEFAULT_LANG,

  t(key) {
    return (locales[this.current] && locales[this.current][key])
      || (locales[DEFAULT_LANG] && locales[DEFAULT_LANG][key])
      || key;
  },

  apply() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria')));
    });
    document.documentElement.lang = this.current;
    localStorage.setItem('bbs-lang', this.current);
  },

  setLang(lang) {
    if (!locales[lang]) return;
    this.current = lang;
    this.apply();
    // Update active state of lang buttons
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
    });
  },

  init() {
    const saved = localStorage.getItem('bbs-lang');
    const browser = navigator.language?.split('-')[0];
    const preferred = (saved && locales[saved]) ? saved
      : (browser && locales[browser]) ? browser
      : DEFAULT_LANG;
    this.current = preferred;
    this.apply();
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === this.current);
      btn.addEventListener('click', () => this.setLang(btn.getAttribute('data-lang-btn')));
    });
  }
};
