/**
 * ============================================================================
 * FICHIER CENTRAL DES DONNÉES DU CV — BOUBACAR BAH
 * ============================================================================
 * Modifiez uniquement ce fichier pour mettre à jour votre CV (textes, photo,
 * compétences, projets, formations, langues, coordonnées et réseaux sociaux).
 * Aucune modification des composants React n'est nécessaire.
 * ============================================================================
 */

export const cvData = {
  // --------------------------------------------------------------------------
  // 1. IDENTITÉ & COORDONNÉES
  // --------------------------------------------------------------------------
  identity: {
    firstName: 'Boubacar',
    lastName: 'Bah',
    fullName: 'Boubacar Bah',
    initials: 'BB',

    // Ajoutez le chemin ou l'URL de votre photo professionnelle ici.
    // Exemple : '/photo-boubacar.jpg' (placez l'image dans le dossier public/)
    // Laissez null pour afficher l'emplacement élégant avec votre monogramme BB.
    photoUrl: null,

    email: 'neymarbah2024@gmail.com',
    phoneDisplay: '+224 613 40 47 55',
    // Numéro sans espaces ni '+' pour le lien WhatsApp direct
    whatsappNumber: '224613404755',

    // Clé Web3Forms optionnelle pour recevoir les messages du formulaire directement par e-mail.
    // Obtenez une clé gratuite sur https://web3forms.com avec votre email neymarbah2024@gmail.com
    // Tant que la clé vaut null, le formulaire propose l'envoi direct via votre client mail.
    web3formsAccessKey: null,

    location: {
      fr: 'Conakry, Guinée',
      en: 'Conakry, Guinea',
    },

    title: {
      fr: "Développeur d'applications & Entrepreneur Tech",
      en: 'Application Developer & Tech Entrepreneur',
    },

    availabilityBadge: {
      fr: 'Ouvert aux collaborations, mentors & opportunités tech',
      en: 'Open to collaborations, mentorship & tech opportunities',
    },

    // Accroche principale (les 3 dimensions de votre profil)
    tagline: {
      fr: "Construire des solutions numériques concrètes pour l'Afrique grâce à l'intelligence artificielle, au développement d'applications et aux logiciels SaaS.",
      en: 'Building practical digital solutions for Africa through artificial intelligence, application development, and SaaS software.',
    },

    pillars: {
      fr: [
        'Intelligence Artificielle',
        "Développement d'Applications & SaaS",
        'Entrepreneuriat en Afrique',
      ],
      en: [
        'Artificial Intelligence',
        'App & SaaS Development',
        'Entrepreneurship in Africa',
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 2. RÉSEAUX SOCIAUX (Modifiez les URLs dès que vos profils sont prêts)
  // --------------------------------------------------------------------------
  socialLinks: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: '', // Exemple : 'https://www.linkedin.com/in/boubacar-bah'
      placeholder: {
        fr: 'Profil LinkedIn (à venir)',
        en: 'LinkedIn Profile (coming soon)',
      },
    },
    {
      id: 'github',
      name: 'GitHub',
      url: '', // Exemple : 'https://github.com/boubacar-bah'
      placeholder: {
        fr: 'Profil GitHub (à venir)',
        en: 'GitHub Profile (coming soon)',
      },
    },
    {
      id: 'twitter',
      name: 'X / Twitter',
      url: '', // Exemple : 'https://x.com/boubacar_bah'
      placeholder: {
        fr: 'Profil X / Twitter (à venir)',
        en: 'X / Twitter Profile (coming soon)',
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 3. À PROPOS & PARCOURS D'ÉVOLUTION
  // --------------------------------------------------------------------------
  about: {
    fr: {
      heading: 'Mon Parcours & Ma Vision',
      subheading:
        "Une démarche honnête, ambitieuse et tournée vers l'impact réel en Guinée.",
      story: [
        "Je suis Boubacar Bah, jeune passionné de technologie basé à Conakry, en Guinée. Actuellement élève en préparation du brevet, je consacre mon temps libre à apprendre de manière autonome le développement d'applications, la conception de logiciels SaaS et l'exploitation avancée de l'intelligence artificielle.",
        "Je crois profondément que les outils modernes d'IA et de développement assisté permettent à une nouvelle génération de bâtisseurs africains de concevoir des solutions locales de classe mondiale. Mon objectif est transparent : progresser chaque jour avec rigueur, transformer des problèmes concrets du quotidien en logiciels utiles (santé, éducation, services aux entreprises) et bâtir des projets technologiques durables.",
      ],
      timelineTitle: 'Évolution & Cap',
      timeline: [
        {
          period: 'Présent',
          title: 'Apprentissage actif & Vibe Coding',
          description:
            "Formation scolaire (préparation du brevet) combinée à une pratique quotidienne des assistants IA (ChatGPT, Claude, Gemini, Antigravity, Claude Code) et à l'architecture de projets SaaS.",
        },
        {
          period: 'En cours',
          title: 'Structuration de projets à impact local',
          description:
            'Analyse des besoins réels des cliniques et des établissements scolaires en Guinée afin de concevoir des prototypes numériques adaptés au terrain.',
        },
        {
          period: 'Objectif',
          title: 'Entrepreneuriat Tech & Lancement SaaS',
          description:
            'Déployer des applications fiables, collaborer avec des partenaires, mentors et investisseurs, et contribuer à la transformation numérique en Afrique.',
        },
      ],
    },
    en: {
      heading: 'My Journey & Vision',
      subheading:
        'An honest, ambitious path focused on real-world impact in Guinea.',
      story: [
        'I am Boubacar Bah, a young technology enthusiast based in Conakry, Guinea. Currently a middle-school student preparing for my national certificate (Brevet), I dedicate my free time to self-taught application development, SaaS software design, and advanced artificial intelligence workflows.',
        'I strongly believe that modern AI and AI-assisted development tools empower a new generation of African builders to create world-class local solutions. My goal is transparent: improve every day with discipline, turn concrete everyday challenges into useful software (healthcare, education, business services), and build sustainable tech ventures.',
      ],
      timelineTitle: 'Growth & Direction',
      timeline: [
        {
          period: 'Present',
          title: 'Active Learning & Vibe Coding',
          description:
            'Academic studies (Brevet preparation) combined with daily practice of AI assistants (ChatGPT, Claude, Gemini, Antigravity, Claude Code) and SaaS project architecture.',
        },
        {
          period: 'Ongoing',
          title: 'Structuring Local-Impact Projects',
          description:
            'Researching real operational needs of clinics and schools in Guinea to design digital prototypes tailored to local realities.',
        },
        {
          period: 'Goal',
          title: 'Tech Entrepreneurship & SaaS Launch',
          description:
            'Ship reliable applications, collaborate with partners, mentors, and investors, and contribute to digital transformation across Africa.',
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 4. COMPÉTENCES (3 CATÉGORIES STRICTES + QUALITÉS PERSONNELLES)
  // --------------------------------------------------------------------------
  skills: {
    // Catégorie 1 : Maîtrisé
    mastered: {
      fr: [
        'Utilisation quotidienne des assistants IA',
        'Apprentissage autonome & veille technologique',
        'Identification de besoins utilisateurs locaux',
      ],
      en: [
        'Daily use of AI assistants',
        'Self-directed learning & tech watch',
        'Identifying local user needs',
      ],
    },
    // Catégorie 2 : En pratique (outils et méthodes utilisés régulièrement)
    practicing: {
      fr: [
        'ChatGPT',
        'Claude',
        'Gemini',
        'Antigravity',
        'Claude Code',
        'Vibe Coding',
        'Conception de solutions numériques',
        'Recherche et analyse des besoins',
      ],
      en: [
        'ChatGPT',
        'Claude',
        'Gemini',
        'Antigravity',
        'Claude Code',
        'Vibe Coding',
        'Digital solution design',
        'User needs research & analysis',
      ],
    },
    // Catégorie 3 : En apprentissage
    learning: {
      fr: [
        "Création d'applications web",
        'Conception de logiciels SaaS',
        'Développement assisté par IA (avancé)',
      ],
      en: [
        'Web application development',
        'SaaS software architecture',
        'Advanced AI-assisted development',
      ],
    },
    // Qualités personnelles (Soft skills)
    softSkills: {
      fr: [
        'Vision entrepreneuriale',
        "Esprit d'initiative",
        'Apprentissage autonome',
        'Créativité et innovation',
        'Persévérance',
        'Curiosité technologique',
        'Résolution de problèmes',
        "Esprit d'analyse",
        'Ambition',
        'Détection d’opportunités commerciales',
      ],
      en: [
        'Entrepreneurial vision',
        'Initiative & drive',
        'Self-directed learning',
        'Creativity & innovation',
        'Perseverance',
        'Tech curiosity',
        'Problem solving',
        'Analytical thinking',
        'Ambition',
        'Spotting business opportunities',
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 5. PROJETS & INITIATIVES
  // Statuts possibles : 'thinking' (En réflexion), 'in_progress' (En développement), 'published' (Publié)
  // --------------------------------------------------------------------------
  projects: [
    {
      id: 'saas-clinique',
      status: 'thinking', // Changez en 'in_progress' ou 'published' selon votre avancement
      category: {
        fr: 'Santé & SaaS',
        en: 'Healthcare & SaaS',
      },
      title: {
        fr: 'SaaS de gestion de clinique',
        en: 'Clinic Management SaaS',
      },
      description: {
        fr: 'Projet de plateforme logicielle destinée aux cliniques pour fluidifier le suivi des patients, la gestion des consultations, la prise de rendez-vous, la facturation et les opérations administratives.',
        en: 'Software platform concept designed for clinics to streamline patient records, consultations, appointment scheduling, billing, and administrative workflows.',
      },
      tags: ['SaaS', 'HealthTech', 'Conception', 'UX Métier'],
      impact: {
        fr: 'Réduire les erreurs administratives et moderniser l’accueil des patients.',
        en: 'Reduce administrative friction and modernize patient care workflows.',
      },
    },
    {
      id: 'saas-scolaire',
      status: 'thinking',
      category: {
        fr: 'Éducation & Guinée',
        en: 'Education & Guinea',
      },
      title: {
        fr: 'SaaS de gestion scolaire en Guinée',
        en: 'School Management SaaS in Guinea',
      },
      description: {
        fr: 'Projet visant à moderniser l’administration des établissements scolaires guinéens grâce à un outil numérique adapté aux réalités locales : suivi des élèves, scolarité et communication.',
        en: 'Initiative aimed at modernizing school administration in Guinea with a digital solution tailored to local realities: student tracking, tuition, and communication.',
      },
      tags: ['EdTech', 'Guinée', 'SaaS', 'Impact Local'],
      impact: {
        fr: 'Digitaliser la gestion des écoles avec une interface simple et accessible.',
        en: 'Digitize school management with a simple, accessible interface.',
      },
    },
    {
      id: 'solutions-afrique',
      status: 'in_progress',
      category: {
        fr: 'Apps & IA',
        en: 'Apps & AI',
      },
      title: {
        fr: "Création d'applications & solutions numériques",
        en: 'Apps & Digital Solutions for Africa',
      },
      description: {
        fr: 'Démarche continue de conception et de prototypage d’applications répondant aux défis concrets des entreprises et particuliers en Afrique, en s’appuyant sur le développement assisté par IA.',
        en: 'Ongoing initiative designing and prototyping applications that solve concrete challenges for businesses and individuals across Africa using AI-assisted development.',
      },
      tags: ['Vibe Coding', 'IA', 'Web Apps', 'Prototypage'],
      impact: {
        fr: 'Transformer des problèmes du terrain en outils numériques utiles.',
        en: 'Turn everyday field problems into practical digital tools.',
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 6. FORMATION, CERTIFICATIONS & LANGUES
  // --------------------------------------------------------------------------
  education: [
    {
      id: 'brevet',
      status: {
        fr: 'En cours',
        en: 'In progress',
      },
      title: {
        fr: "Préparation du Brevet (BEPC)",
        en: 'Middle School Certificate Preparation (Brevet)',
      },
      institution: {
        fr: 'Établissement scolaire — Conakry, Guinée',
        en: 'Secondary School — Conakry, Guinea',
      },
      description: {
        fr: "Parcours scolaire général en cours, mené avec sérieux en parallèle d'un investissement personnel quotidien dans les technologies numériques.",
        en: 'General academic curriculum currently in progress, pursued alongside daily self-directed learning in digital technologies.',
      },
    },
    {
      id: 'self-learning',
      status: {
        fr: 'Continu',
        en: 'Ongoing',
      },
      title: {
        fr: "Formation autonome en IA, Apps & SaaS",
        en: 'Self-Taught AI, App & SaaS Development',
      },
      institution: {
        fr: 'Apprentissage indépendant & pratique assistée par IA',
        en: 'Independent Learning & AI-Assisted Practice',
      },
      description: {
        fr: "Exploration pratique du développement web, de l'ingénierie de prompts, du Vibe Coding et de l'entrepreneuriat numérique.",
        en: 'Hands-on exploration of web development, prompt engineering, Vibe Coding, and digital entrepreneurship.',
      },
    },
  ],

  // Ajoutez vos futures certifications ici lorsque vous les obtiendrez :
  // Exemple : { title: { fr: '...', en: '...' }, issuer: '...', year: '2027' }
  certifications: [],

  // Langues parlées (ajoutez ou modifiez les niveaux librement)
  languages: [
    {
      name: {
        fr: 'Français',
        en: 'French',
      },
      level: {
        fr: 'Langue d’études et de communication',
        en: 'Academic & everyday communication',
      },
    },
    // Décommentez et adaptez selon vos besoins :
    // {
    //   name: { fr: 'Anglais', en: 'English' },
    //   level: { fr: 'En progression / Technique', en: 'Developing / Technical' },
    // },
  ],
};

// ----------------------------------------------------------------------------
// TEXTES D'INTERFACE (UI) EN FRANÇAIS ET ANGLAIS
// ----------------------------------------------------------------------------
export const uiTranslations = {
  fr: {
    nav: {
      about: 'Parcours',
      skills: 'Compétences',
      projects: 'Projets',
      education: 'Formation',
      contact: 'Contact',
      downloadPdf: 'Télécharger PDF',
    },
    hero: {
      ctaProjects: 'Découvrir mes projets',
      ctaContact: 'Me contacter',
      ctaWhatsapp: 'WhatsApp',
      photoPlaceholderTitle: 'Photo professionnelle',
      photoPlaceholderHint: 'Emplacement prêt dans cvData.js',
    },
    skills: {
      heading: 'Compétences & Outils',
      subheading:
        'Une présentation transparente qui distingue clairement mes acquis, ma pratique quotidienne et mes apprentissages actuels.',
      categories: {
        mastered: {
          title: 'Maîtrisé',
          subtitle: 'Compétences consolidées',
        },
        practicing: {
          title: 'En pratique',
          subtitle: 'Outils & méthodes utilisés régulièrement',
        },
        learning: {
          title: 'En apprentissage',
          subtitle: 'Technologies en cours d’acquisition',
        },
      },
      softSkillsTitle: 'Qualités personnelles & État d’esprit',
    },
    projects: {
      heading: 'Projets & Initiatives',
      subheading:
        'Chaque projet affiche honnêtement son état d’avancement réel : en réflexion, en développement ou publié.',
      statusLabels: {
        thinking: 'En réflexion',
        in_progress: 'En développement',
        published: 'Publié',
      },
      impactLabel: 'Objectif :',
    },
    education: {
      heading: 'Formation, Certifications & Langues',
      subheading:
        'Un parcours transparent, sans diplôme inventé, prêt à accueillir mes futures réalisations.',
      eduTitle: 'Parcours de formation',
      certTitle: 'Certifications & Diplômes',
      certEmpty:
        'Préparation actuelle du brevet. Aucune certification non obtenue n’est affichée — cette section est prête pour mes prochains diplômes et attestations.',
      langTitle: 'Langues',
      langHint: 'Section extensible pour ajouter d’autres langues et niveaux.',
    },
    contact: {
      heading: 'Travaillons ensemble',
      subheading:
        'Entreprises, clients, partenaires, mentors ou investisseurs : échangeons sur vos besoins ou mes projets.',
      directTitle: 'Contact direct',
      whatsappLabel: 'Discuter sur WhatsApp',
      emailLabel: 'Envoyer un e-mail',
      socialTitle: 'Réseaux professionnels',
      qrTitle: 'Partager ce CV',
      qrSubtitle: 'Scannez ce QR Code pour ouvrir mon CV en ligne sur mobile.',
      qrDownload: 'Afficher en grand',
      formTitle: 'Envoyer un message',
      namePlaceholder: 'Votre nom ou entreprise',
      emailPlaceholder: 'Votre adresse e-mail',
      subjectPlaceholder: 'Sujet (Collaboration, Projet, Recrutement...)',
      messagePlaceholder: 'Décrivez votre message ou opportunité...',
      sendButton: 'Envoyer le message',
      sending: 'Envoi en cours...',
      sentSuccess:
        'Message envoyé avec succès ! Je vous répondrai dès que possible.',
      mailtoNotice:
        'Votre messagerie par défaut va s’ouvrir pour envoyer le message directement à neymarbah2024@gmail.com.',
    },
    footer: {
      builtWith: 'Identité numérique professionnelle',
      rights: 'Tous droits réservés.',
    },
  },
  en: {
    nav: {
      about: 'Journey',
      skills: 'Skills',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
      downloadPdf: 'Download PDF',
    },
    hero: {
      ctaProjects: 'Explore my projects',
      ctaContact: 'Contact me',
      ctaWhatsapp: 'WhatsApp',
      photoPlaceholderTitle: 'Professional Photo',
      photoPlaceholderHint: 'Slot ready in cvData.js',
    },
    skills: {
      heading: 'Skills & Tools',
      subheading:
        'A transparent breakdown separating what I master, what I practice regularly, and what I am actively learning.',
      categories: {
        mastered: {
          title: 'Mastered',
          subtitle: 'Consolidated foundations',
        },
        practicing: {
          title: 'In Practice',
          subtitle: 'Tools & methods used regularly',
        },
        learning: {
          title: 'Learning',
          subtitle: 'Technologies currently in progress',
        },
      },
      softSkillsTitle: 'Personal Qualities & Mindset',
    },
    projects: {
      heading: 'Projects & Initiatives',
      subheading:
        'Every project honestly displays its current stage: in conception, in development, or published.',
      statusLabels: {
        thinking: 'In Conception',
        in_progress: 'In Development',
        published: 'Published',
      },
      impactLabel: 'Goal:',
    },
    education: {
      heading: 'Education, Certifications & Languages',
      subheading:
        'A transparent record with no invented credentials, ready to grow with future milestones.',
      eduTitle: 'Education & Learning',
      certTitle: 'Certifications & Degrees',
      certEmpty:
        'Currently preparing for the Brevet certificate. No unobtained credentials are listed — this section is ready for upcoming diplomas and certifications.',
      langTitle: 'Languages',
      langHint: 'Extensible section to add more languages and proficiency levels.',
    },
    contact: {
      heading: "Let's Connect",
      subheading:
        'Tech companies, clients, partners, mentors, or investors: let us discuss your needs or my upcoming projects.',
      directTitle: 'Direct Contact',
      whatsappLabel: 'Chat on WhatsApp',
      emailLabel: 'Send an Email',
      socialTitle: 'Professional Profiles',
      qrTitle: 'Share this CV',
      qrSubtitle: 'Scan this QR Code to open my online CV on mobile.',
      qrDownload: 'Enlarge QR Code',
      formTitle: 'Send a Message',
      namePlaceholder: 'Your name or company',
      emailPlaceholder: 'Your email address',
      subjectPlaceholder: 'Subject (Collaboration, Project, Opportunity...)',
      messagePlaceholder: 'Write your message or inquiry...',
      sendButton: 'Send Message',
      sending: 'Sending...',
      sentSuccess: 'Message sent successfully! I will get back to you soon.',
      mailtoNotice:
        'Your default email app will open to send your message directly to neymarbah2024@gmail.com.',
    },
    footer: {
      builtWith: 'Professional Digital Identity',
      rights: 'All rights reserved.',
    },
  },
};
