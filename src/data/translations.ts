import { ProjectCategory } from './tvcData';

export type Language = 'es' | 'en';

export interface LocalizedProjectCopy {
  genreLabel: string;
  categoryLabel: string;
  client: string;
  teamSizeOrHardware: string;
  summary: string;
  objective: string;
  development: string;
  highlights: string[];
  platformLabels?: Record<string, string>;
  screenshotCaptions: string[];
}

export interface LocalizedServiceCopy {
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  relatedProjectCode: string;
}

export const PROJECT_TRANSLATIONS_EN: Record<string, LocalizedProjectCopy> = {
  'en-el-nombre-de-la-ley': {
    genreLabel: 'Graphic Adventure · Edutainment',
    categoryLabel: 'Edutainments',
    client: 'Honorable Legislature of Tucumán',
    teamSizeOrHardware: '+15 professionals · Full voice acting',
    summary:
      'Educational graphic adventure developed to bring legislative work and the lawmaking process closer to high school students and the general public.',
    objective:
      'Create an educational tool designed first for high school students and later for every citizen to learn about legislative work and the processes through which laws are created.',
    development:
      'It was the largest production to date in the Tucumán region, bringing together more than 15 professionals in an interdisciplinary team including original acting and voice-over.',
    highlights: [
      'Record regional production with more than 15 local professionals',
      'Full voice acting and dubbing for characters and legislators',
      'Interactive debates on cultural, science, and technology bills',
      'Available for Android and iOS mobile devices',
    ],
    screenshotCaptions: [
      'Interactive dialogue with a legislator inside the 3D/2D environment of the Honorable Legislature.',
      'Analysis and selection of proposals for drafting a new audiovisual law.',
      'Classification mechanic distinguishing Fake News, Objective Information, and Citizen Opinion.',
      'Character Luna presenting bills that blend Tucumán folklore with contemporary storytelling.',
    ],
  },
  'edet-arcade': {
    genreLabel: 'Action · Arcade · Edutainment · Advergame',
    categoryLabel: 'Installations · Edutainment · Advergame',
    client: 'EDET (Tucumán Electric Distribution Company)',
    teamSizeOrHardware: 'Custom physical peripheral · 1 to 4 players',
    summary:
      'Cooperative arcade experience and physical installation featuring a custom control board built from real light switches and air conditioner remotes.',
    objective:
      'Develop a video game to raise awareness about energy saving and design an engaging experience that EDET can showcase at public events and exhibitions.',
    development:
      'We engineered a special custom peripheral featuring real household elements such as light switches and air conditioner remote controls. The hardware supports 1 to 4 simultaneous players and premiered to great family reception at EXPO Tucumán 2025.',
    highlights: [
      'Exclusive physical peripheral with real light switches and A/C controls',
      'Adaptable cooperative multiplayer for 1 to 4 simultaneous participants',
      'Official premiere with strong family turnout at EXPO Tucumán 2025',
      'Real-time energy efficiency indicator (A–G scale)',
    ],
    platformLabels: {
      'Arcade Custom': 'Custom Arcade',
      'Periférico Exclusivo': 'Exclusive Peripheral',
      '1 a 4 Jugadores': '1 to 4 Players',
    },
    screenshotCaptions: [
      'Visitors playing at EXPO Tucumán 2025 using the control board with real light switches and A/C remotes.',
      'Top-down home view: cooperative management of electricity consumption room by room.',
      'Engineering close-up of the custom peripheral with circuit breakers, switches, and infrared controls.',
      'Family playtest session on a giant screen during energy awareness events.',
    ],
  },
  vagabundo: {
    genreLabel: '3D Adventure · Cozy',
    categoryLabel: 'Original IP & Cultural',
    client: 'Original IP by TVC Games',
    teamSizeOrHardware: 'Good Design Seal 2025 · Image Campus & SpielFabrique',
    summary:
      'Contemplative, relaxing 3D adventure where players accompany a stray dog through biodiverse landscapes inspired by the Tucumán cloud forest (Yunga).',
    objective:
      'Offer a calm experience in which the player controls a friendly dog wandering and exploring natural landscapes inspired by the Tucumán Yungas.',
    development:
      'Original intellectual property by TVC Games in development since 2025. Vagabundo was selected for the incubation program jointly led by Image Campus (Argentina) and SpielFabrique (Germany), and received the Argentine Good Design Seal in 2025.',
    highlights: [
      'Awarded the Argentine Good Design Seal (Sello de Buen Diseño, 2025)',
      'Selected for the international Image Campus (AR) + SpielFabrique (GER) incubation program',
      'Cel-shaded art direction inspired by the native flora and fauna of Tucumán’s Yungas',
      'Available on PC via Steam',
    ],
    screenshotCaptions: [
      'Official key art of Vagabundo set across the Tucumán cloud forest landscapes.',
      'Native birds soaring over the valleys and ravines of the Tucumán Yungas.',
      'Free exploration crossing crystal-clear rivers and natural trails.',
      'Scent tracking and relaxed exploration among native 3D vegetation.',
    ],
  },
  'trivia-dia-de-las-infancias': {
    genreLabel: 'Competitive Trivia · Installation',
    categoryLabel: 'Installations & Hardware',
    client: 'Municipality of San Miguel de Tucumán',
    teamSizeOrHardware: '2 dedicated physical podiums · Live 1v1 duel',
    summary:
      'Competitive installation for large public events with two custom physical podiums where children and families test their knowledge of Tucumán culture.',
    objective:
      'Create a competitive trivia game with educational, cultural, and local identity questions about the province and city, rewarding participants with physical prizes.',
    development:
      'We designed and built two dedicated physical podiums with illuminated arcade buttons so two players can compete head-to-head in real time.',
    highlights: [
      'Design and fabrication of 2 standalone physical podiums with A/B/C/D arcade buttons',
      'Educational, historical, and cultural content about San Miguel de Tucumán',
      'Real-time 1v1 competitive gameplay with physical prize giveaways',
      'High-contrast UI engineered for public spaces and outdoor stages',
    ],
    platformLabels: {
      'Instalación Interactiva': 'Interactive Installation',
      '2 Atriles Físicos Dedicados': '2 Dedicated Physical Podiums',
    },
    screenshotCaptions: [
      'Participants competing from the two custom physical podiums produced for the Municipality of San Miguel de Tucumán.',
      'Question interface highlighting the culture and identity of San Miguel de Tucumán.',
    ],
  },
  'rnr-revenge': {
    genreLabel: 'Rail Shooter · Advergame',
    categoryLabel: 'Advergames & Brands',
    client: 'Rock Band "Burro The Arranque"',
    teamSizeOrHardware: 'Weekly leaderboard · Android & iOS (2026)',
    summary:
      'Supernatural western rail-shooter advergame with original rock/metal music and a weekly leaderboard to engage and reward fans.',
    objective:
      'Promote a local rock band through a weekly high-score leaderboard and prize giveaways to build loyalty with new listeners and boost releases.',
    development:
      'Built as a supernatural western rail shooter powered by the band’s original rock/metal soundtrack, boss battles, and high-replayability score chasing.',
    highlights: [
      'Competitive weekly leaderboard with real fan prize giveaways',
      'Original rock/metal soundtrack synced to rail-shooter action',
      'Supernatural western art style featuring "Burro The Arranque" brand identity',
      'Optimized for fast, high-replayability mobile sessions on iOS and Android',
    ],
    screenshotCaptions: [
      'Showcase of the "Burro The Arranque" protagonist in the supernatural western desert.',
      'Fast-paced rail-shooting action in the western town with score multipliers.',
      'Colossal boss battle set to original rock/metal riffs for the top weekly ranking spot.',
    ],
  },
};

export const SERVICES_TRANSLATIONS_EN: Record<string, LocalizedServiceCopy> = {
  educativos: {
    title: 'Educational Video Games (Edutainment)',
    shortTitle: 'Educational',
    description:
      'We transform curricula, civic processes, and institutional content into memorable interactive experiences for students and citizens.',
    deliverables: [
      'Graphic adventures with branching narratives and full voice acting',
      'Civic simulators and tools for schools and public institutions',
      'Integrated teaching guides for classroom and mobile use',
    ],
    relatedProjectCode: 'En el Nombre de la Ley',
  },
  publicitarios: {
    title: 'Advertising Video Games (Advergames)',
    shortTitle: 'Advergames',
    description:
      'We craft custom games for brands, bands, and campaigns seeking to connect with audiences through challenges, weekly rankings, and real rewards.',
    deliverables: [
      'High-score systems and weekly competitive leaderboards',
      'Integration of sonic identity, brand aesthetics, and product launches',
      'Turnkey publishing on App Store, Google Play, and Web',
    ],
    relatedProjectCode: 'RNR Revenge',
  },
  culturales: {
    title: 'Cultural Projects & Original IP',
    shortTitle: 'Cultural & IP',
    description:
      'We embrace video games as a cultural medium, building original worlds inspired by the heritage, landscapes, and identity of Tucumán and Latin America.',
    deliverables: [
      'Full-cycle original IP development for PC (Steam) and Smart TV',
      'Art direction with regional identity and international appeal',
      'Collaboration with cultural funds and global incubators',
    ],
    relatedProjectCode: 'Vagabundo',
  },
  inmersivas: {
    title: 'Immersive Experiences, VR/AR & Custom Installations',
    shortTitle: 'Installations & VR/AR',
    description:
      'We design and assemble custom interactive hardware, bespoke peripherals, and physical podiums for trade shows, museums, exhibitions, and live activations.',
    deliverables: [
      'Custom electronic peripherals (real switches, sensors, arcade controls)',
      'Competitive multiplayer podiums for public events and booths',
      'Virtual Reality (VR) and Augmented Reality (AR) experiences',
    ],
    relatedProjectCode: 'EDET Arcade · Children’s Day Trivia',
  },
  codev: {
    title: 'Co-Development Services for Game Studios',
    shortTitle: 'Co-Development',
    description:
      'We integrate collaboratively and flexibly with national and international studios to strengthen productions across technical and artistic stages.',
    deliverables: [
      'Gameplay programming, UI/UX, and modern engine integration',
      '2D/3D art, animation, narrative design, and localization',
      'Multiplatform porting (Mobile, PC, Android TV, iOS TV)',
    ],
    relatedProjectCode: 'International Partnerships & Co-Production',
  },
};

export const CATEGORY_LABELS: Record<Language, Record<ProjectCategory, string>> = {
  es: {
    all: 'Todos los Proyectos',
    educativo: 'Edutainments',
    instalaciones: 'Instalaciones & Hardware',
    'ip-original': 'IP Original & Cultural',
    advergame: 'Advergames & Marcas',
  },
  en: {
    all: 'All Projects',
    educativo: 'Edutainments',
    instalaciones: 'Installations & Hardware',
    'ip-original': 'Original IP & Cultural',
    advergame: 'Advergames & Brands',
  },
};

export const METRICS_TRANSLATIONS_EN = [
  {
    value: '05',
    unit: 'Key Productions',
    context: 'Released and in development between 2025 and 2026 (Mobile, PC, TV & Installations)',
  },
  {
    value: '+15',
    unit: 'Professionals in Network',
    context: 'Regional production record in Tucumán featuring acting and voice-over',
  },
  {
    value: '08',
    unit: 'Target Platforms',
    context:
      'Android / iOS / PC / Custom Arcade / Nintendo Switch 1 & 2 / Xbox Series X|S / Xbox One / Play Station 4 & 5',
  },
  {
    value: '2025',
    unit: 'Good Design Seal',
    context: 'Official Argentine distinction + Image Campus (AR) & SpielFabrique (GER) Incubation',
  },
];

export const DIFFERENTIATORS_TRANSLATIONS_EN = [
  {
    number: '05.1',
    title: 'Versatility of genres, technologies, and aesthetics',
    detail:
      'We adapt seamlessly from 2D/3D educational graphic adventures with voice acting to rail shooters, cozy 3D adventures, and custom electronic hardware.',
  },
  {
    number: '05.2',
    title: 'Video games as a cultural language',
    detail:
      'We conceive every work as a medium capable of conveying identity, heritage, and community values without sacrificing gameplay depth.',
  },
  {
    number: '05.3',
    title: 'Proven experience in education and advertising',
    detail:
      'We align pedagogical and institutional goals (Legislature, Municipality, EDET) as well as commercial fan-engagement objectives with clear mechanics.',
  },
  {
    number: '05.4',
    title: 'Cooperative work in constant dialogue',
    detail:
      'We build every project by exchanging ideas, refining design decisions, and walking alongside each institution or brand throughout the journey.',
  },
  {
    number: '05.5',
    title: 'Projects built for long-term impact',
    detail:
      'We engineer scalable architectures and experiences crafted to endure in schools, traveling exhibitions, and digital storefronts.',
  },
  {
    number: '05.6',
    title: 'From Tucumán, Latin America, looking toward the world',
    detail:
      'We drive the regional game industry with international standards, participating in incubation programs between Argentina and Europe.',
  },
];

export const UI_COPY = {
  es: {
    pageTitle: 'TVC Games — Desarrollo de Videojuegos & Experiencias Interactivas',
    nav: {
      projects: 'Proyectos',
      services: 'Servicios',
      studio: 'Estudio',
      contact: 'Contacto',
      projectsMobile: 'Proyectos & Catálogo',
      servicesMobile: 'Servicios & Capacidades',
      studioMobile: 'Sobre el Estudio & Filosofía',
      contactMobile: 'Contacto Comercial',
      startProject: 'Iniciar Proyecto',
      darkMode: 'Modo Oscuro',
      lightMode: 'Modo Claro',
      switchToDark: 'Cambiar a modo oscuro',
      switchToLight: 'Cambiar a modo claro',
      openMobileMenu: 'Abrir menú móvil',
      closeMobileMenu: 'Cerrar menú móvil',
      languageSwitchLabel: 'Switch language to English',
      languageCode: 'EN',
    },
    hero: {
      kicker: 'Desarrollo de Videojuegos & Experiencias Interactivas',
      headline:
        'EXPERIENCIAS QUE NO SOLO SE JUEGAN: ENSEÑAN, COMUNICAN Y GENERAN IMPACTO.',
      leadBefore: 'En ',
      leadBrand: 'TVC Games',
      leadAfter:
        ' desarrollamos videojuegos educativos, advergames publicitarios, proyectos culturales e instalaciones con hardware a medida como parte de un proceso de creación compartido.',
      ctaCatalog: 'Explorar Catálogo 2026',
      ctaServices: 'Ver Servicios & Capacidades',
      spotlightLabel: 'Juegos',
      viewSheet: 'Ver Ficha',
      viewSheetAria: 'Ver ficha completa de',
    },
    projectsSection: {
      titleLines: ['NUESTROS', 'TRABAJOS'],
      subtitle: 'Catálogo Oficial 2025–2026',
      filterAria: 'Filtrar proyectos por categoría',
      emptyTitle: 'No se encontraron proyectos con ese criterio',
      emptyBody:
        'Probá limpiando el filtro de búsqueda o seleccionando todas las categorías.',
      showAll: 'Mostrar todos los proyectos',
      viewSheet: 'Ver Ficha',
    },
    servicesSection: {
      titleLines: ['QUÉ', 'HACEMOS'],
      subtitle: 'Servicios & Capacidades',
      lead: 'Desarrollamos experiencias interactivas adaptadas a distintos objetivos. Trabajamos con instituciones, marcas y equipos que buscan explorar el potencial del videojuego como herramienta de comunicación, aprendizaje o expresión.',
      casePrefix: 'Caso:',
      inquire: 'Consultar →',
    },
    studioSection: {
      whoTitleLines: ['QUIENES', 'SOMOS'],
      whoSubtitle: 'Filosofía Cooperativa',
      whoP1Before: 'En ',
      whoP1Brand: 'TVC Games',
      whoP1After:
        ' desarrollamos videojuegos y experiencias interactivas como parte de un proceso de creación compartido.',
      whoP2Before: 'Trabajamos en ',
      whoP2Strong: 'proyectos educativos, culturales y de entretenimiento',
      whoP2After:
        ', con una mirada atenta al impacto que puede tener el juego en distintos contextos.',
      whoP3:
        'Construimos cada proyecto en diálogo: intercambiando ideas, ajustando y encontrando la mejor forma de transformar una intención en una experiencia jugable.',
      whoP4:
        'Creamos experiencias que no solo se juegan, sino que también enseñan, comunican y generan impacto.',
      stageAlt:
        'Integrantes de Tucumán Videojuego Cooperativa presentando en escenario',
      stageCaption:
        'Presentación oficial y articulación con la comunidad de desarrollo en Tucumán.',
      howTitleLines: ['CÓMO', 'TRABAJAMOS'],
      howSubtitle: 'Metodología en Diálogo',
      howP1Strong1: 'Adaptamos',
      howP1Mid: ' los proyectos a las necesidades de cada producción: su ',
      howP1Strong2: 'finalidad, público objetivo, estética y experiencia completa',
      howP1End: '.',
      howP2Before: 'Trabajamos de manera ',
      howP2Strong1: 'colaborativa',
      howP2Mid: ', manteniendo un ',
      howP2Strong2: 'diálogo constante',
      howP2End: ' con quienes forman parte del proyecto.',
      howP3Before: 'Nos interesa que cada decisión de diseño responda a una ',
      howP3Strong: 'experiencia concreta',
      howP3End: ' que queremos generar.',
      playtestAlt:
        'Familia jugando una experiencia interactiva de TVC en pantalla gigante',
      diffTitleLines: ['QUÉ NOS', 'DIFERENCIA'],
      diffSubtitle: 'Valor Diferencial TVC',
      posterAlt:
        'Póster ilustrado de En el Nombre de la Ley — Honorable Legislatura de Tucumán',
      posterCaption: 'Arte original · En el Nombre de la Ley (2025)',
    },
    modal: {
      closeAria: 'Cerrar detalle de proyecto',
      prevShotAria: 'Captura anterior',
      nextShotAria: 'Siguiente captura',
      viewShotAria: 'Ver captura',
      clientLabel: 'Comitente / Propiedad',
      platformsLabel: 'Plataformas & Distribución',
      scaleLabel: 'Escala / Hardware',
      genreYearLabel: 'Género & Año',
      officialSheet: 'Ficha Oficial · Portfolio TVC 2026',
      objectiveHeading: 'Objetivo del Proyecto',
      developmentHeading: 'Proceso de Desarrollo',
      highlightsHeading: 'Hitos & Características Clave',
      quoteCta: 'Cotizar un proyecto similar',
      backCta: 'Volver al catálogo',
    },
    contact: {
      badge: 'Contacto Comercial & Alianzas',
      heading: 'CONSTRUYAMOS TU PRÓXIMA EXPERIENCIA',
      lead: 'Trabajamos en diálogo con instituciones públicas, escuelas, empresas, bandas y estudios que buscan transformar una intención en una experiencia jugable con impacto real.',
      emailLabel: 'Correo Electrónico Oficial',
      location:
        'San Miguel de Tucumán, Tucumán, Argentina · Proyección Internacional',
      socialHeading: 'Nuestras Redes Oficiales',
      formHeading: 'SOLICITAR PROPUESTA O REUNIÓN',
      formLeadBefore: 'Tu consulta será enviada directamente a ',
      refPrefix: 'Ref:',
      confirmTitle: '¡Consulta preparada y enviada a',
      confirmThanks: 'Gracias',
      confirmAbout: 'Tu solicitud sobre',
      confirmDirectedTo: 'fue dirigida a',
      confirmReopen: 'Abrir nuevamente en tu cliente de correo',
      nameLabel: 'Nombre y Apellido *',
      namePlaceholder: 'Ej. Rosario Paz',
      orgLabel: 'Institución / Marca / Estudio *',
      orgPlaceholder: 'Ej. Secretaría de Cultura / Empresa',
      emailInputLabel: 'Correo Electrónico *',
      emailPlaceholder: 'contacto@organizacion.com',
      phoneLabel: 'Teléfono / WhatsApp (Opcional)',
      phonePlaceholder: '+54 381 ...',
      projectTypeLabel: 'Línea de Desarrollo *',
      customProjectTypeLabel: 'Especificá la línea de desarrollo *',
      customProjectTypePlaceholder:
        'Ej. Gamificación interna, experiencia museográfica, etc.',
      budgetLabel: 'Escala / Plataforma Objetivo',
      customBudgetLabel: 'Especificá la plataforma o escala *',
      customBudgetPlaceholder:
        'Ej. WebGL, Nintendo Switch, tótem táctil, etc.',
      messageLabel: 'Objetivo y Contexto del Proyecto *',
      messagePlaceholder:
        'Contanos qué experiencia querés generar, a qué público está dirigida y fechas estimadas...',
      requiredNote:
        '* Campos obligatorios. Respuesta directa del equipo de TVC.',
      submitCta: 'Enviar Propuesta',
      sessionLogTitle: 'Solicitudes enviadas en esta sesión',
      preselectedTemplate: (title: string) =>
        `Hola equipo de TVC Games, nos interesa conversar sobre un desarrollo inspirado en "${title}" para nuestra organización.`,
      projectTypeOptions: [
        'Videojuego Educativo (Edutainment)',
        'Videojuego Publicitario (Advergame)',
        'Proyecto Cultural Interactivo',
        'Instalación Física / Hardware Custom / VR-AR',
        'Servicios de Desarrollo para Estudios (Co-Dev)',
        'Simulación de Capacitación',
        'Otro',
      ],
      budgetOptions: [
        'Institucional / A cotizar',
        'Mobile (Android & iOS)',
        'Evento en Vivo / Periférico Físico',
        'PC / Steam / Smart TV',
        'Otro',
      ],
    },
    footer: {
      projects: 'Proyectos',
      services: 'Servicios',
      whoWeAre: 'Quiénes Somos',
      contact: 'Contacto',
      rights: '© 2025–2026 TVC Games. Todos los derechos reservados.',
    },
  },
  en: {
    pageTitle: 'TVC Games — Video Game & Interactive Experience Development',
    nav: {
      projects: 'Projects',
      services: 'Services',
      studio: 'Studio',
      contact: 'Contact',
      projectsMobile: 'Projects & Catalog',
      servicesMobile: 'Services & Capabilities',
      studioMobile: 'About the Studio & Philosophy',
      contactMobile: 'Commercial Contact',
      startProject: 'Start Project',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      openMobileMenu: 'Open mobile menu',
      closeMobileMenu: 'Close mobile menu',
      languageSwitchLabel: 'Cambiar idioma a Español',
      languageCode: 'ES',
    },
    hero: {
      kicker: 'Video Game & Interactive Experience Development',
      headline:
        "EXPERIENCES THAT AREN'T JUST PLAYED: THEY TEACH, COMMUNICATE, AND CREATE IMPACT.",
      leadBefore: 'At ',
      leadBrand: 'TVC Games',
      leadAfter:
        ' we develop educational video games, advertising advergames, cultural projects, and custom-hardware installations as part of a shared creation process.',
      ctaCatalog: 'Explore 2026 Catalog',
      ctaServices: 'View Services & Capabilities',
      spotlightLabel: 'Games',
      viewSheet: 'View Details',
      viewSheetAria: 'View full fact sheet for',
    },
    projectsSection: {
      titleLines: ['OUR', 'WORK'],
      subtitle: 'Official Catalog 2025–2026',
      filterAria: 'Filter projects by category',
      emptyTitle: 'No projects matched that filter',
      emptyBody:
        'Try clearing the search query or selecting all categories.',
      showAll: 'Show all projects',
      viewSheet: 'View Details',
    },
    servicesSection: {
      titleLines: ['WHAT', 'WE DO'],
      subtitle: 'Services & Capabilities',
      lead: 'We build interactive experiences tailored to different goals. We partner with institutions, brands, and teams looking to explore video games as a tool for communication, learning, or expression.',
      casePrefix: 'Case:',
      inquire: 'Inquire →',
    },
    studioSection: {
      whoTitleLines: ['WHO', 'WE ARE'],
      whoSubtitle: 'Cooperative Philosophy',
      whoP1Before: 'At ',
      whoP1Brand: 'TVC Games',
      whoP1After:
        ' we develop video games and interactive experiences as part of a shared creative process.',
      whoP2Before: 'We work across ',
      whoP2Strong: 'educational, cultural, and entertainment projects',
      whoP2After:
        ', keeping a close eye on the positive impact games can generate in diverse contexts.',
      whoP3:
        'We build every project in dialogue: exchanging ideas, iterating together, and finding the best way to turn an intention into a playable experience.',
      whoP4:
        'We craft experiences that are not just played—they also teach, communicate, and make an impact.',
      stageAlt:
        'Members of Tucumán Videojuego Cooperativa presenting on stage',
      stageCaption:
        'Official presentation and collaboration with the local game development community in Tucumán.',
      howTitleLines: ['HOW', 'WE WORK'],
      howSubtitle: 'Methodology in Dialogue',
      howP1Strong1: 'We tailor',
      howP1Mid: ' each project to the specific needs of every production: its ',
      howP1Strong2: 'purpose, target audience, art direction, and end-to-end experience',
      howP1End: '.',
      howP2Before: 'We work ',
      howP2Strong1: 'collaboratively',
      howP2Mid: ', maintaining ',
      howP2Strong2: 'constant dialogue',
      howP2End: ' with everyone involved in the project.',
      howP3Before: 'Every design decision is guided by a ',
      howP3Strong: 'concrete experience',
      howP3End: ' we want players to feel.',
      playtestAlt:
        'Family playing a TVC interactive experience on a giant screen',
      diffTitleLines: ['WHAT SETS', 'US APART'],
      diffSubtitle: 'TVC Differential Value',
      posterAlt:
        'Illustrated poster for En el Nombre de la Ley — Honorable Legislature of Tucumán',
      posterCaption: 'Original artwork · En el Nombre de la Ley (2025)',
    },
    modal: {
      closeAria: 'Close project details',
      prevShotAria: 'Previous screenshot',
      nextShotAria: 'Next screenshot',
      viewShotAria: 'View screenshot',
      clientLabel: 'Client / IP',
      platformsLabel: 'Platforms & Distribution',
      scaleLabel: 'Scale / Hardware',
      genreYearLabel: 'Genre & Year',
      officialSheet: 'Official Fact Sheet · TVC Portfolio 2026',
      objectiveHeading: 'Project Objective',
      developmentHeading: 'Development Process',
      highlightsHeading: 'Key Milestones & Features',
      quoteCta: 'Request a similar project',
      backCta: 'Back to catalog',
    },
    contact: {
      badge: 'Commercial Contact & Partnerships',
      heading: "LET'S BUILD YOUR NEXT EXPERIENCE",
      lead: 'We work in close dialogue with public institutions, schools, companies, bands, and studios seeking to transform an idea into a playable experience with real impact.',
      emailLabel: 'Official Email Address',
      location:
        'San Miguel de Tucumán, Tucumán, Argentina · International Reach',
      socialHeading: 'Official Social Channels',
      formHeading: 'REQUEST A PROPOSAL OR MEETING',
      formLeadBefore: 'Your inquiry will be sent directly to ',
      refPrefix: 'Ref:',
      confirmTitle: 'Inquiry prepared and addressed to',
      confirmThanks: 'Thank you',
      confirmAbout: 'Your request regarding',
      confirmDirectedTo: 'was directed to',
      confirmReopen: 'Open again in your email client',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Rosario Paz',
      orgLabel: 'Institution / Brand / Studio *',
      orgPlaceholder: 'e.g. Ministry of Culture / Company',
      emailInputLabel: 'Email Address *',
      emailPlaceholder: 'contact@organization.com',
      phoneLabel: 'Phone / WhatsApp (Optional)',
      phonePlaceholder: '+54 381 ...',
      projectTypeLabel: 'Development Line *',
      customProjectTypeLabel: 'Specify development line *',
      customProjectTypePlaceholder:
        'e.g. Internal gamification, museum installation, etc.',
      budgetLabel: 'Scale / Target Platform',
      customBudgetLabel: 'Specify platform or scale *',
      customBudgetPlaceholder:
        'e.g. WebGL, Nintendo Switch, interactive kiosk, etc.',
      messageLabel: 'Project Objective & Context *',
      messagePlaceholder:
        'Tell us what experience you want to create, your target audience, and estimated timeline...',
      requiredNote:
        '* Required fields. Direct reply from the TVC Games team.',
      submitCta: 'Send Proposal',
      sessionLogTitle: 'Inquiries submitted in this session',
      preselectedTemplate: (title: string) =>
        `Hello TVC Games team, we would like to discuss building an experience inspired by "${title}" for our organization.`,
      projectTypeOptions: [
        'Educational Video Game (Edutainment)',
        'Advertising Video Game (Advergame)',
        'Interactive Cultural Project',
        'Physical Installation / Custom Hardware / VR-AR',
        'Development Services for Studios (Co-Dev)',
        'Training Simulation',
        'Other',
      ],
      budgetOptions: [
        'Institutional / Quote on request',
        'Mobile (Android & iOS)',
        'Live Event / Physical Peripheral',
        'PC / Steam / Smart TV',
        'Other',
      ],
    },
    footer: {
      projects: 'Projects',
      services: 'Services',
      whoWeAre: 'Who We Are',
      contact: 'Contact',
      rights: '© 2025–2026 TVC Games. All rights reserved.',
    },
  },
} as const;
