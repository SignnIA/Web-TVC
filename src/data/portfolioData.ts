export type ProjectCategory =
  | 'all'
  | 'tvc-propios'
  | 'pc-consolas'
  | 'moviles'
  | 'educativos';

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  origin: 'Desarrollo Actual TVC' | 'Publicado por Integrantes TVC';
  categories: ProjectCategory[];
  platforms: string[];
  genre: string;
  clientOrPartner: string;
  shortSummary: string;
  fullDescription: string;
  highlights: string[];
  rolesCovered: string[];
  images: {
    src: string;
    caption: string;
  }[];
  ctaLabel: string;
  ctaType: 'demo' | 'playstore' | 'steam' | 'shorts';
  ctaUrl: string;
  featured?: boolean;
  accentHex: string;
}

export interface ServiceCapability {
  index: string;
  id: string;
  title: string;
  roleName: string;
  summary: string;
  deliverables: string;
  iconName:
    | 'Compass'
    | 'Gamepad2'
    | 'Feather'
    | 'Palette'
    | 'Box'
    | 'Layout'
    | 'Volume2'
    | 'Cpu'
    | 'Sparkles';
  featuredSpan?: boolean;
}

export interface BrandColorSpec {
  name: string;
  hex: string;
  rgb: string;
  cmyk: string;
  role: 'Cromática Principal' | 'Cromática Secundaria' | 'Acento Editorial';
  usageNote: string;
}

export const TVC_PROJECTS: ProjectItem[] = [
  {
    id: 'por-el-campo',
    title: 'Por el Campo',
    year: '2024 · En desarrollo',
    origin: 'Desarrollo Actual TVC',
    categories: ['tvc-propios', 'pc-consolas'],
    platforms: ['PC', 'Consolas'],
    genre: 'Aventura Cozy 3D · Exploración',
    clientOrPartner: 'IP Propia · Incubado por IC Cube',
    shortSummary:
      'Videojuego estilo cozy apuntado a PC y consolas. IP propia inspirada en locaciones naturales de Tucumán, actualmente incubado por IC Cube.',
    fullDescription:
      'Por el Campo es uno de los desarrollos insignia actuales de Tucumán Videojuegos Cooperativa. Se trata de una propiedad intelectual (IP) original de estilo cozy pensada para PC y consolas, cuyos paisajes, flora, fauna y atmósfera están directamente inspirados en las locaciones naturales de la provincia de Tucumán. El proyecto se encuentra actualmente siendo incubado por IC Cube y cuenta con una demo jugable.',
    highlights: [
      'Videojuego estilo cozy apuntado a PC y consolas',
      'IP propia inspirada en locaciones naturales de Tucumán',
      'Actualmente siendo incubado internacionalmente por IC Cube',
      'Demo jugable disponible para pruebas y publishers'
    ],
    rolesCovered: [
      'Producción',
      'Diseño Lúdico',
      'Arte 3D',
      'Arte Técnico',
      'Diseño Sonoro',
      'Diseño UI'
    ],
    images: [
      {
        src: '/assets/projects/por_el_campo_1.png',
        caption: 'Por el Campo — Escenario natural tucumano y personaje principal'
      }
    ],
    ctaLabel: 'Solicitar Demo Jugable',
    ctaType: 'demo',
    ctaUrl: '#contacto?proyecto=Por%20el%20Campo',
    featured: true,
    accentHex: '#06BE0D'
  },
  {
    id: 'en-el-nombre-de-la-ley',
    title: 'En el Nombre de la Ley',
    year: '2024 · En desarrollo',
    origin: 'Desarrollo Actual TVC',
    categories: ['tvc-propios', 'moviles', 'educativos'],
    platforms: ['Android', 'iOS / Móviles'],
    genre: 'Educativo · Simulación Cívica',
    clientOrPartner: 'Honorable Legislatura de Tucumán',
    shortSummary:
      'Videojuego educativo apuntado a dispositivos móviles por encargo de la Honorable Legislatura de Tucumán, con más de una decena de profesionales y actores de voz.',
    fullDescription:
      'Desarrollado por encargo institucional de la Honorable Legislatura de Tucumán, En el Nombre de la Ley acerca el funcionamiento del poder legislativo y la participación ciudadana a través de una experiencia interactiva accesible en dispositivos móviles. El proyecto reúne a más de una decena de profesionales locales en su producción integral, incluyendo actuación de voz original para sus personajes.',
    highlights: [
      'Videojuego educativo apuntado a dispositivos móviles',
      'Encargo oficial de la Honorable Legislatura de Tucumán',
      'Más de una decena de profesionales involucradxs en desarrollo',
      'Incluye dirección y grabación con actores de voz'
    ],
    rolesCovered: [
      'Producción',
      'Guionado',
      'Diseño Lúdico',
      'Arte 2D',
      'Arte 3D',
      'Diseño UI',
      'Diseño Sonoro'
    ],
    images: [
      {
        src: '/assets/projects/en_el_nombre_de_la_ley_1.png',
        caption: 'En el Nombre de la Ley — Diálogo interactivo con Legisladora en entorno 3D'
      }
    ],
    ctaLabel: 'Ver Caso Institucional',
    ctaType: 'demo',
    ctaUrl: '#contacto?proyecto=En%20el%20Nombre%20de%20la%20Ley',
    featured: true,
    accentHex: '#03B16C'
  },
  {
    id: 'dont-panik',
    title: "Don't Panik",
    year: '2024',
    origin: 'Publicado por Integrantes TVC',
    categories: ['pc-consolas'],
    platforms: ['Steam', 'PC'],
    genre: 'Plataformas 2D / 2.5D · Voxel & Pixel Art',
    clientOrPartner: 'Lanzamiento en Steam',
    shortSummary:
      'Plataformas 2D que mezcla arte voxel y pixel con perspectivas 2.5D. El jugador controla dos personajes a la vez en pantalla partida con gravedad invertida.',
    fullDescription:
      "Don't Panik es un videojuego de plataformas 2D publicado en Steam en 2024 que combina estética de arte voxel y pixel art con perspectivas 2.5D e iluminación atmosférica. El jugador controla simultáneamente a dos personajes en una pantalla partida donde la gravedad está invertida en cada mitad. Esta dualidad mecánica y visual refleja profundamente los desórdenes de ansiedad del personaje protagónico.",
    highlights: [
      'Mezcla única de arte voxel y pixel art con cámara en perspectiva 2.5D',
      'Control simultáneo de dos personajes en pantalla partida con gravedad invertida',
      'Narrativa visual que explora los desórdenes de ansiedad',
      'Publicado comercialmente en Steam (2024)'
    ],
    rolesCovered: ['Diseño Lúdico', 'Arte 2D', 'Arte 3D', 'Arte Técnico', 'Diseño Sonoro'],
    images: [
      {
        src: '/assets/projects/dont_panik_1.png',
        caption: "Don't Panik — Arte principal en pixel art"
      },
      {
        src: '/assets/projects/dont_panik_2.png',
        caption: 'Jugabilidad en pantalla partida con gravedad invertida en caverna'
      },
      {
        src: '/assets/projects/dont_panik_3.png',
        caption: 'Contraste de mundos simultáneos en perspectiva 2.5D'
      }
    ],
    ctaLabel: 'Link a Steam',
    ctaType: 'steam',
    ctaUrl: 'https://store.steampowered.com/search/?term=Don%27t+Panik',
    accentHex: '#5D117B'
  },
  {
    id: 'froogs',
    title: 'Froogs',
    year: '2023–2024',
    origin: 'Publicado por Integrantes TVC',
    categories: ['pc-consolas'],
    platforms: ['PC', 'Transmedia'],
    genre: 'Multijugador Competitivo 3D · Animación',
    clientOrPartner: 'Proyecto Transmedia Propio',
    shortSummary:
      'Proyecto transmedia conformado por un videojuego multijugador competitivo en 3D y una serie de cortos animados protagonizados por caricaturescas ranas.',
    fullDescription:
      'Froogs (2023-2024) expande las fronteras del desarrollo tradicional mediante una propuesta transmedia integral: combina un frenético videojuego multijugador competitivo en entornos 3D detallados con una serie de cortos animados de comedia física protagonizados por carismáticas ranas.',
    highlights: [
      'Universo transmedia: videojuego + serie de cortos animados 3D',
      'Mecánicas de multijugador competitivo en escenarios naturales y ruinas',
      'Diseño y animación 3D de personajes caricaturescos originales'
    ],
    rolesCovered: ['Producción', 'Arte 3D', 'Diseño Lúdico', 'Arte Técnico', 'Diseño Sonoro'],
    images: [
      {
        src: '/assets/projects/froogs_1.png',
        caption: 'Froogs — Cortos animados 3D protagonizados por caricaturescas ranas'
      },
      {
        src: '/assets/projects/froogs_2.png',
        caption: 'Partida multijugador en entorno de río y vegetación'
      },
      {
        src: '/assets/projects/froogs_3.png',
        caption: 'Exploración y plataformas 3D sobre puente colgante'
      }
    ],
    ctaLabel: 'Link a Cortos Animados',
    ctaType: 'shorts',
    ctaUrl: 'https://www.instagram.com/tvc.coop/',
    accentHex: '#07C845'
  },
  {
    id: 'lola-y-choko',
    title: 'Lola y Choko',
    year: '2022',
    origin: 'Publicado por Integrantes TVC',
    categories: ['moviles', 'educativos'],
    platforms: ['Android'],
    genre: 'Aventura Gráfica · Historia Argentina',
    clientOrPartner: 'Museo Casa Histórica de la Independencia',
    shortSummary:
      'Aventura gráfica ambientada a principios del siglo XIX durante la Batalla de Tucumán junto a Belgrano y Milagros de Escalada, para el Museo Casa Histórica.',
    fullDescription:
      'Desarrollado especialmente para el Museo Casa Histórica de la Independencia y basado en el dibujo animado homónimo, Lola y Choko es una aventura gráfica para dispositivos Android. La historia transporta a lxs jugadorxs a principios del siglo XIX, donde una niña y su perrito se ven involucradxs en la histórica Batalla de Tucumán, interactuando con figuras clave como Manuel Belgrano y Milagros de Escalada.',
    highlights: [
      'Desarrollado para el Museo Casa Histórica de la Independencia',
      'Basado en la serie de dibujos animados homónima',
      'Rescate histórico de la Batalla de Tucumán, Manuel Belgrano y Milagros de Escalada',
      'Publicado para dispositivos Android en Google Play Store'
    ],
    rolesCovered: ['Guionado', 'Diseño Lúdico', 'Arte 2D', 'Arte 3D', 'Diseño UI'],
    images: [
      {
        src: '/assets/projects/lola_y_choko_1.png',
        caption: 'Lola y Choko — Identidad visual inspirada en el paisaje tucumano'
      },
      {
        src: '/assets/projects/lola_y_choko_2.png',
        caption: 'Sistema de diálogo interactivo dentro de la época colonial'
      },
      {
        src: '/assets/projects/lola_y_choko_3.png',
        caption: 'Exploración junto a Choko en escenarios históricos'
      }
    ],
    ctaLabel: 'Link a Playstore',
    ctaType: 'playstore',
    ctaUrl: 'https://play.google.com/store/search?q=Lola%20y%20Choko&c=apps',
    accentHex: '#C5A678'
  },
  {
    id: 'shikita',
    title: 'Shikita',
    year: '2022',
    origin: 'Publicado por Integrantes TVC',
    categories: ['moviles', 'educativos'],
    platforms: ['Android'],
    genre: 'Plataformas 2D · Salud & Concientización',
    clientOrPartner: 'Proyecto de Impacto en Salud',
    shortSummary:
      'Colorida aventura de plataformas 2D desarrollada para concientizar sobre la Diabetes tipo 2, combinando acción y alimentación consciente.',
    fullDescription:
      'Shikita es una colorida aventura de plataformas 2D para Android diseñada con el propósito de concientizar de forma lúdica sobre la Diabetes tipo 2. A lo largo de los niveles urbanos y escolares, Shikita debe sortear obstáculos acrobáticos mientras gestiona una alimentación consciente e hidratación para equilibrar sus valores vitales.',
    highlights: [
      'Serious game enfocado en la prevención y concientización sobre Diabetes tipo 2',
      'Mecánica integrada de control glucémico y elección de alimentos saludables',
      'Diseño de niveles de plataformas 2D dinámico y accesible para todas las edades'
    ],
    rolesCovered: ['Diseño Lúdico', 'Arte 2D', 'Diseño UI', 'Diseño Sonoro'],
    images: [
      {
        src: '/assets/projects/shikita_1.png',
        caption: 'Shikita — Nivel de plataformas 2D y acrobacias'
      },
      {
        src: '/assets/projects/shikita_2.png',
        caption: 'Interfaz de monitoreo de valores vitales y nutrición saludable'
      },
      {
        src: '/assets/projects/shikita_3.png',
        caption: 'Recorrido vertical sorteando obstáculos urbanos'
      }
    ],
    ctaLabel: 'Link a Playstore',
    ctaType: 'playstore',
    ctaUrl: 'https://play.google.com/store/search?q=Shikita&c=apps',
    accentHex: '#07C8B2'
  },
  {
    id: 'barrial-fc',
    title: 'Barrial F.C.',
    year: '2021',
    origin: 'Publicado por Integrantes TVC',
    categories: ['moviles'],
    platforms: ['Android'],
    genre: 'Acción · Deportes Arcade',
    clientOrPartner: 'Publicación en Google Play',
    shortSummary:
      'Acción y deportes en partidos inclusivos donde esquivás contrincantes y hacés goles desde el potrero del barrio hasta un estadio mundialista.',
    fullDescription:
      'Barrial F.C. celebra la cultura del fútbol de potrero con una mirada inclusiva y arcade. Lxs jugadorxs personalizan a su futbolista y avanzan esquivando rivales y definiendo al arco a través de canchas de tierra barriales hasta consagrarse en un estadio mundialista.',
    highlights: [
      'Partidos inclusivos con narrativa y personajes carismáticos como la Entrenadora Romi',
      'Progresión desde el potrero de tierra hasta un estadio mundialista',
      'Selector de personajes y camisetas personalizables'
    ],
    rolesCovered: ['Diseño Lúdico', 'Arte 2D', 'Diseño UI', 'Guionado'],
    images: [
      {
        src: '/assets/projects/barrial_fc_1.png',
        caption: 'Barrial F.C. — Entrenadora Romi en el picadito de práctica'
      },
      {
        src: '/assets/projects/barrial_fc_2.png',
        caption: 'Acción en cancha esquivando rivales rumbo al gol'
      },
      {
        src: '/assets/projects/barrial_fc_3.png',
        caption: 'Pantalla de selección de personaje e indumentaria'
      }
    ],
    ctaLabel: 'Link a Playstore',
    ctaType: 'playstore',
    ctaUrl: 'https://play.google.com/store/search?q=Barrial%20F.C.&c=apps',
    accentHex: '#06BE0D'
  }
];

export const TVC_CAPABILITIES: ServiceCapability[] = [
  {
    index: '01',
    id: 'produccion',
    title: 'Producción Integral & Gestión de Proyectos',
    roleName: 'Producción',
    summary:
      'Coordinación de equipos multidisciplinarios de más de una decena de profesionales para desarrollos propios, co-desarrollos y encargos de organismos públicos o privados.',
    deliverables: 'Planificación de hitos · Presupuestos · Gestión ágil · Publicación en tiendas',
    iconName: 'Compass',
    featuredSpan: true
  },
  {
    index: '02',
    id: 'diseno-ludico',
    title: 'Diseño Lúdico & Sistemas de Juego',
    roleName: 'Diseño Lúdico',
    summary:
      'Conceptualización de mecánicas, balance de niveles y diseño de experiencias educativas (serious games), aventuras cozy, plataformas 2.5D y multijugador.',
    deliverables: 'Game Design Documents (GDD) · Prototipado rápido · Diseño de niveles',
    iconName: 'Gamepad2',
    featuredSpan: true
  },
  {
    index: '03',
    id: 'guionado',
    title: 'Guionado & Narrativa Interactiva',
    roleName: 'Guionado',
    summary:
      'Construcción de mundos con identidad regional, diálogos ramificados, rigor histórico y dirección de actores de voz.',
    deliverables: 'Guiones interactivos · Construcción de personajes · Dirección actoral',
    iconName: 'Feather'
  },
  {
    index: '04',
    id: 'arte-2d',
    title: 'Arte 2D, Ilustración & Pixel Art',
    roleName: 'Arte 2D',
    summary:
      'Desarrollo visual desde concept art e ilustración editorial hasta animación 2D cuadro a cuadro y pixel art de alta expresividad.',
    deliverables: 'Concept Art · Spritesheets · Retratos de diálogo · Fondos ilustrados',
    iconName: 'Palette'
  },
  {
    index: '05',
    id: 'arte-3d',
    title: 'Arte 3D, Voxel & Animación',
    roleName: 'Arte 3D',
    summary:
      'Modelado orgánico y arquitectónico, texturizado estilizado, rigging y animación tanto para motores en tiempo real como para cortos animados.',
    deliverables: 'Modelos low/mid-poly · Escenarios 3D · Cortos animados · Arte Voxel',
    iconName: 'Box'
  },
  {
    index: '06',
    id: 'diseno-ui',
    title: 'Diseño UI / UX para Videojuegos',
    roleName: 'Diseño UI',
    summary:
      'Interfaces intuitivas adaptadas a pantallas táctiles móviles, PC y consolas con foco en accesibilidad y claridad visual.',
    deliverables: 'Sistemas de HUD · Menús interactivos · Flujos de usuario · Iconografía',
    iconName: 'Layout'
  },
  {
    index: '07',
    id: 'diseno-sonoro',
    title: 'Diseño Sonoro, Música & Voces',
    roleName: 'Diseño Sonoro',
    summary:
      'Composición musical original, efectos de sonido (SFX) reactivos e integración de doblaje profesional con talento local.',
    deliverables: 'Bandas sonoras · Paisajes sonoros · Grabación de voces · Audio middleware',
    iconName: 'Volume2'
  },
  {
    index: '08',
    id: 'arte-tecnico',
    title: 'Arte Técnico, Shaders & Optimización',
    roleName: 'Arte Técnico',
    summary:
      'Puente entre el arte y la programación: shaders estilizados (cel-shading, iluminación 2.5D), sistemas de partículas y optimización para móviles y PC.',
    deliverables: 'Shaders a medida · VFX en motor · Optimización de rendimiento',
    iconName: 'Cpu'
  },
  {
    index: '09',
    id: 'arte-ia',
    title: 'Arte IA & Flujos de Preproducción',
    roleName: 'Arte IA',
    summary:
      'Exploración conceptual asistida y herramientas de flujo de trabajo para acelerar iteraciones tempranas de moodboards y referencias.',
    deliverables: 'Exploración de estilo · Iteración rápida de referencias · Pipelines híbridos',
    iconName: 'Sparkles'
  }
];

export const TVC_BRAND_COLORS: BrandColorSpec[] = [
  {
    name: 'Verde Cardón Vibrante',
    hex: '#06BE0D',
    rgb: 'R: 6 · G: 190 · B: 13',
    cmyk: 'C: 74% · M: 0% · Y: 100% · K: 0%',
    role: 'Cromática Principal',
    usageNote: 'Energía principal de marca, fondos de alto impacto e hitos destacados.'
  },
  {
    name: 'Esmeralda TVC',
    hex: '#07C845',
    rgb: 'R: 7 · G: 200 · B: 69',
    cmyk: 'C: 71% · M: 0% · Y: 90% · K: 0%',
    role: 'Cromática Principal',
    usageNote: 'Transiciones cromáticas, estados activos e indicadores interactivos.'
  },
  {
    name: 'Verde Institucional TVC',
    hex: '#03B16C',
    rgb: 'R: 3 · G: 177 · B: 108',
    cmyk: 'C: 76% · M: 0% · Y: 70% · K: 0%',
    role: 'Cromática Principal',
    usageNote: 'Color oficial del isotipo del cardón, botones primarios y área segura.'
  },
  {
    name: 'Turquesa Digital',
    hex: '#07C8B2',
    rgb: 'R: 7 · G: 200 · B: 178',
    cmyk: 'C: 69% · M: 0% · Y: 41% · K: 0%',
    role: 'Cromática Principal',
    usageNote: 'Acentos tecnológicos, destacados de comunidad ("Sobre Nosotros") y enlaces.'
  },
  {
    name: 'Púrpura Contraste',
    hex: '#5D117B',
    rgb: 'R: 93 · G: 17 · B: 123',
    cmyk: 'C: 75% · M: 98% · Y: 0% · K: 12%',
    role: 'Cromática Secundaria',
    usageNote: 'Acento complementario oficial para contraste, socios e identidad secundaria.'
  },
  {
    name: 'Arena Editorial',
    hex: '#C5A678',
    rgb: 'R: 197 · G: 166 · B: 120',
    cmyk: 'C: 23% · M: 34% · Y: 58% · K: 3%',
    role: 'Acento Editorial',
    usageNote: 'Color de marcos y bloques editoriales presente en el Portfolio oficial de TVC.'
  }
];
