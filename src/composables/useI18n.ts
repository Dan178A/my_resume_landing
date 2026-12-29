/* i18n ligero ES/EN sin dependencias */
import { computed, inject, ref, type InjectionKey, type Ref } from 'vue'

export type Lang = 'es' | 'en'

const STORAGE_KEY = 'portfolio-lang'

/* Por defecto inglés: la mayoría de clientes y reclutadores internacionales
   llegan en inglés. El español sigue disponible con el toggle y se respeta
   la preferencia guardada. */
/* El idioma lo manda la ruta (/ = en, /es = es): así cada versión se
   prerenderiza con su propio HTML, su propio lang y su propio canonical.

   Vive en un provide por instancia de app, no en un ref de módulo: vite-ssg
   renderiza las páginas en paralelo y un singleton haría que la última en
   fijarse pisara a las demás. */
export const LANG_KEY: InjectionKey<Ref<Lang>> = Symbol('lang')

export const createLangState = (l: Lang): Ref<Lang> => ref<Lang>(l)

/* Solo se usa si alguien monta un componente fuera de la app (tests). */
const fallbackLang = ref<Lang>('en')

export const savedLang = (): Lang | null => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === 'es' || saved === 'en') return saved
    } catch { /* SSR / modo privado */ }
    return null
}

export const rememberLang = (l: Lang): void => {
    try { localStorage.setItem(STORAGE_KEY, l) } catch { /* noop */ }
}

/* Tres páginas: el perfil (para reclutadores), /services (clientes freelance)
   y el catálogo online (demo local + oferta de producto). */
export type Page = 'home' | 'services' | 'catalog'
export const PAGE_KEY: InjectionKey<Ref<Page>> = Symbol('page')
export const createPageState = (p: Page): Ref<Page> => ref<Page>(p)
const fallbackPage = ref<Page>('home')
export const usePage = () => inject(PAGE_KEY, fallbackPage)
export const pageForPath = (path: string): Page => {
    const clean = path.replace(/^\/es/, '')
    if (clean.startsWith('/services')) return 'services'
    if (clean.startsWith('/online-catalog') || clean.startsWith('/catalogo-online')) return 'catalog'
    return 'home'
}

/* Ruta canónica de cada idioma (y página) */
export const pathForLang = (l: Lang, page: Page = 'home'): string => {
    if (page === 'services') return l === 'es' ? '/es/services' : '/services'
    if (page === 'catalog') return l === 'es' ? '/es/catalogo-online' : '/online-catalog'
    return l === 'es' ? '/es' : '/'
}
export const langForPath = (path: string): Lang => (path.startsWith('/es') ? 'es' : 'en')

const messages = {
    es: {
        nav: { home: 'Perfil', freelance: 'Servicios freelance', flagship: 'Caso destacado', impact: 'Impacto', systems: 'Sistemas', experience: 'Experiencia', services: 'Servicios', catalog: 'Catálogo online', specialties: 'Especialidades', projects: 'Proyectos', education: 'Formación', stack: 'Stack', contact: 'Contacto' },
        labels: {
            primaryNav: 'Principal',
            projectFilters: 'Filtrar proyectos',
            metrics: 'Métricas',
            stack: 'Stack',
            tech: 'Tecnologías',
            trackRecord: 'Trayectoria',
            avatarAlt: 'Daniel Silva, ingeniero de software',
        },
        faq: {
            title: 'Preguntas frecuentes',
            subtitle: 'Lo que suelen preguntar antes de contratar.',
        },
        about: {
            title: 'Sobre mí',
            subtitle: 'Ingeniería de sistemas en tiempo real, aplicada a operaciones reales.',
            paragraphs: [
                'Soy ingeniero de software y sistemas con cinco años enviando software industrial a producción. Trabajé como Lead Performance & Systems Engineer en Ea2technology (Canadá, remoto) entre julio de 2021 y septiembre de 2026 y, en paralelo, cursé la Licenciatura en Ciencias de la Computación en la Universidad del Zulia (LUZ), graduado en abril de 2025 con tesis 20/20 y Mención Publicación. Antes mantuve servidores Apache/Linux y redes Cisco en RenéDessés.',
                'Desde 2021 fundé y arquitecto DropAudio CCS, un e-commerce en producción sobre Nuxt 3 y Supabase: la operación diaria de ventas y entregas la lleva el equipo y yo me encargo de producto, arquitectura e infraestructura. Hoy estoy disponible para roles remotos a tiempo completo y tomo auditorías y sistemas a medida desde la página de servicios.',
            ],
        },
        hero: {
            role: 'Ingeniero Senior Backend y de Sistemas en Tiempo Real · TypeScript/Node · Python · Rust',
            h1Role: 'Ingeniero Senior Backend y de Sistemas en Tiempo Real',
            available: 'Disponible de inmediato para roles remotos a tiempo completo',
            availableFreelance: 'Disponible para proyectos freelance',
            wordsPrefix: 'Construyo',
            words: ['Sistemas en Tiempo Real', 'IoT Industrial', 'Arquitectura Offline-First', 'IA Aplicada'],
            tagline: 'Diseño y construyo el software del que dependen operaciones industriales: telemetría en tiempo real, control de hardware en red y sistemas que siguen funcionando cuando la red no. Cinco años, cuatro sistemas en producción, ~3.000 commits.',
            ctaProjects: 'Ver sistemas',
            ctaContact: 'Hablemos',
            ctaCV: 'Ver CV',
            cvTitle: 'Mi Currículum',
            cvDownload: 'Descargar PDF',
            cvClose: 'Cerrar',
            cvFallback: 'Si el visor no carga, descarga el PDF directamente.',
            cvProfile: 'Perfil',
            cvFullStack: 'Full Stack',
            cvBackend: 'Backend & IA',
            scroll: 'Desliza para explorar',
        },
        stats: {
            years: 'Años enviando a producción',
            systems: 'Sistemas en producción',
            commits: 'Commits en 5 años',
            remote: 'Remoto · LATAM ⇄ NA/UE',
        },
        impact: {
            title: '¿Por qué contratar a Daniel Silva?',
            subtitle: 'Resultados medibles en sistemas de producción, no demos.',
            items: [
                { icon: 'fa-solid fa-gauge-high', metric: '1–10 ms', label: 'Latencia en tiempo real', desc: 'Reemplacé polling HTTP por una arquitectura WebSocket full-duplex: de 200–500 ms a 1–10 ms y hasta −95% de ancho de banda.' },
                { icon: 'fa-solid fa-industry', metric: '5 años', label: 'Operando sin supervisión', desc: 'Sistema de control de hardware industrial en red, diseñado y mantenido como autor principal, en uso real en campo sin soporte técnico presente.' },
                { icon: 'fa-solid fa-plug-circle-xmark', metric: '100%', label: 'Operación offline', desc: 'Ecosistema offline-first con sincronización bidireccional nube↔local: la planta trabaja sin internet y reconcilia al volver.' },
                { icon: 'fa-solid fa-rocket', metric: '0 → prod', label: 'Producto de punta a punta', desc: 'Fundé y arquitecto DropAudio CCS, un e-commerce en producción: Nuxt 3 + Supabase/PostgreSQL, checkout multimoneda y 275 reseñas verificadas a diciembre de 2026 (52 Marketplace · 84 Google · 139 web).' },
            ],
        },
        systems: {
            title: 'Sistemas en producción',
            subtitle: 'Cuatro sistemas construidos en paralelo durante cinco años. Trabajo de cliente bajo confidencialidad: describo arquitectura y decisiones, nunca datos del negocio.',
            note: 'Repositorios privados (código de cliente / NDA). Puedo explicar arquitectura, decisiones y trade-offs en una llamada.',
            items: [
                {
                    name: 'Control de hardware IoT industrial',
                    period: '2022 — 2026 · 5 años',
                    role: 'Autor principal y arquitecto',
                    pitch: 'Aplicación de escritorio para controlar hardware industrial en red de forma coordinada, pensada para operar sin soporte técnico presente en campo.',
                    metrics: ['Autor principal', '5 años en uso real', 'Instalador versionado'],
                    bullets: [
                        'Arranque sin configuración manual del operador y recuperación ante cortes de red: pensado para operar sin supervisión.',
                        'Timeouts explícitos en toda frontera de red para que un equipo desconectado no congele la interfaz.',
                        'Visualización interactiva y fluida de datos en vivo embebida en la aplicación de escritorio.',
                        'De monolito a librería modular sin detener la entrega, con pruebas automatizadas e instalador versionado.',
                    ],
                    stack: ['Python', 'PyQt5', 'OpenCV', 'Socket.IO', 'matplotlib', 'pytest', 'PyInstaller'],
                },
                {
                    name: 'Plataforma web industrial',
                    period: '2022 — 2026 · 4 años',
                    role: 'Creador del repositorio · punto de integración',
                    pitch: 'Plataforma completa de inspección y analítica industrial: del "chasis" inicial del repositorio al producto en producción, integrando el trabajo de un equipo de ~14 personas.',
                    metrics: ['~2.000 commits', '~14 colaboradores integrados', '11+ ramas de integración'],
                    bullets: [
                        'Stack completo sin delegar: Nuxt/Vue en el frontend, Express/TypeScript en el backend, Sequelize/MySQL en datos y despliegue en AWS.',
                        'Motor analítico de fisuras y visualizaciones 2D/3D (Highcharts, D3, Three.js) sobre geometría de activos industriales.',
                        'Chatbot de voz en tiempo real: WebSocket, captura y síntesis de audio, detección de hablante y modo en vivo con auto-recuperación.',
                        'Responsable del ciclo feature→producción: versionado continuo, pruebas de rendimiento de consultas, build y despliegue.',
                    ],
                    stack: ['Nuxt/Vue', 'TypeScript', 'Express', 'MySQL', 'Three.js', 'WebSockets', 'AWS'],
                },
                {
                    name: 'Ecosistema offline-first',
                    period: '2023 — 2026 · 3 años',
                    role: 'Autor principal desde el origen',
                    pitch: 'Cliente de escritorio que opera 100% offline en planta y sincroniza de forma bidireccional con la nube cuando hay conectividad.',
                    metrics: ['~250 commits', '~845 archivos', 'Instaladores autocontenidos'],
                    bullets: [
                        'Sincronización nube↔local con estados por endpoint, detección de conectividad y reintentos: cero pérdida de trabajo en campo.',
                        'Orquestador en Python que levanta base de datos portable, servicios Node/TypeScript y API, todo empaquetado en un instalador que resuelve sus propias dependencias.',
                        'Pipeline propio de transcripción y síntesis de audio con IA (FastAPI/Uvicorn) integrado al producto.',
                        'CI/CD con GitHub Actions, tests con aislamiento de configuración y pooling de conexiones a base de datos.',
                    ],
                    stack: ['Python', 'FastAPI', 'Node/TS', 'MariaDB', 'S3', 'GitHub Actions', 'PyInstaller'],
                },
                {
                    name: 'Análisis de series de tiempo industriales',
                    period: '2024 — 2026 · 2 años',
                    role: 'Autor principal',
                    pitch: 'Herramienta que detecta automáticamente ciclos térmicos y puntos clave de gradiente en series de sensores, sustituyendo el análisis manual en hoja de cálculo.',
                    metrics: ['Pipeline parametrizable por CLI', 'Salidas JSON · Excel · PNG', 'Exploración de port a Rust'],
                    bullets: [
                        'Detección de picos y valles con SciPy sobre señal suavizada, e interpolación de datos defectuosos para que la detección no se rompa.',
                        'Procesamiento con Polars y adaptación del pipeline a dos cambios de formato de la fuente sin reescribirlo.',
                        'Salidas listas para ingeniería: JSON estructurado por ciclo, tabla Excel y gráfica marcada.',
                        'Exploración de reescritura en Rust (calamine + polars) documentada y archivada como referencia.',
                    ],
                    stack: ['Python', 'Polars', 'NumPy', 'SciPy', 'matplotlib', 'Rust'],
                },
            ],
        },
        services: {
            title: 'Trabajemos juntos',
            subtitle: 'Auditoría, sistema a medida o ingeniería fraccional: tres formas de resolver el problema de fondo, con una landing SEO/GEO/AEO como complemento de entrada. Alcance y precio claros desde la primera llamada.',
            rate: 'Por hora: $35–65 USD según el tipo de trabajo · También presupuesto cerrado por alcance · Pago por transferencia internacional o stablecoins',
            from: 'Desde',
            cta: 'Solicitar propuesta',
            items: [
                {
                    icon: 'fa-solid fa-magnifying-glass-chart',
                    name: 'Auditoría de rendimiento y arquitectura',
                    price: '$800 – $2.500 USD',
                    meta: '1 – 3 semanas, según el tamaño del sistema',
                    desc: 'Reviso tu sistema y te digo exactamente qué lo está frenando y en qué orden arreglarlo.',
                    points: ['Diagnóstico de latencia, fugas de memoria y concurrencia', 'Mapa de puntos únicos de fallo', 'Roadmap de refactor priorizado por impacto/costo', 'Sesión de traspaso con tu equipo'],
                    featured: false,
                },
                {
                    icon: 'fa-solid fa-cubes',
                    name: 'Sistema a medida, de cero a producción',
                    price: '$3.000+ USD',
                    meta: 'Por proyecto · 3 – 12 semanas, según el alcance',
                    desc: 'Diseño, construyo y entrego el sistema completo: integración de hardware, tiempo real, offline-first, instaladores y pruebas.',
                    points: ['Arquitectura y prototipo funcional en las primeras 2 semanas', 'Suite de pruebas y documentación técnica', 'Empaquetado y despliegue (escritorio o web)', 'Código y traspaso completo: sin dependencia de mí'],
                    featured: true,
                },
                {
                    icon: 'fa-solid fa-handshake-angle',
                    name: 'Ingeniero de sistemas fraccional',
                    price: '$1.800 – $3.500 USD/mes',
                    meta: 'De 10 a 20 h/semana · Mínimo 2 meses',
                    desc: 'Me hago cargo de un sistema tuyo de forma continua: features, releases y salud de la arquitectura.',
                    points: ['Ownership real, no tickets sueltos', 'Demo y reporte semanal', 'Horario solapado con América', 'Escalable a dedicación completa'],
                    featured: false,
                },
                {
                    icon: 'fa-solid fa-magnifying-glass',
                    name: 'Landing y posicionamiento SEO, GEO y AEO',
                    price: '$300+ USD',
                    meta: 'Complemento de entrada · 1 – 2 semanas',
                    desc: 'Una página rápida y bilingüe que Google encuentra, que las IAs citan y que convierte visitas en contactos.',
                    points: ['Landing a medida, rápida y adaptada a móvil', 'SEO técnico: metadatos, sitemap y Core Web Vitals', 'AEO: preguntas frecuentes y datos estructurados para aparecer en respuestas', 'GEO: contenido y llms.txt listos para que ChatGPT, Gemini y Perplexity te citen'],
                    featured: false,
                },
            ],
            howTitle: 'Cómo trabajo',
            how: ['Asíncrono por defecto, con una llamada semanal fija.', 'Entrego software que se ejecuta, no diapositivas.', 'Todo lo que construyo queda con pruebas y documentación.', 'Si el alcance cambia, se cotiza antes, no después.'],
        },
        catalogPromo: {
            eyebrow: 'Demo interactiva',
            title: '¿Buscas un catálogo online para tu negocio?',
            desc: 'Prueba una demo completa con búsqueda, carrito, pedidos y panel de administración — funciona en tu navegador. Te lo dejo listo desde $30/mes o como sistema a medida.',
            cta: 'Probar la demo de catálogo',
        },
        experience: {
            title: '¿Dónde ha trabajado Daniel Silva?',
            subtitle: 'Cinco años enviando software a producción para clientes industriales en Canadá y el sector marítimo/petrolero. Los contratos de consultoría se ejecutaron por horas, en paralelo a mi rol principal.',
            present: 'Presente',
            items: [
                {
                    role: 'Lead Performance & Systems Engineer', company: 'Ea2technology', location: 'Canadá · Remoto · Tiempo completo', period: 'Jul 2021 — Sep 2026', accent: 'cv',
                    bullets: [
                        'Diseñé y desplegué un Digital Twin industrial de telemetría para monitoreo estructural en tiempo real, procesando datos de sensores de alta frecuencia para anticipar fallos críticos.',
                        'Diseñé una arquitectura WebSocket full-duplex de baja latencia que reemplazó el polling HTTP: de 200–500 ms a 1–10 ms y hasta −95% de ancho de banda.',
                        'Construí una aplicación de escritorio para control remoto coordinado de hardware IoT industrial entre equipos en red, pensada para operar sin supervisión y con red poco fiable.',
                        'Levanté un ecosistema offline-first con sincronización bidireccional que permite operar 100% sin conexión y reconciliar automáticamente al restablecerse.',
                        'Integré un pipeline de transcripción y síntesis de audio con IA en la plataforma.',
                        'Lideré la migración de monolitos legacy a microservicios cloud-native en AWS, optimizando pipelines intensivos con C++ y Rust.',
                    ],
                    tags: ['Rust', 'C++', 'AWS', 'WebSockets', 'IoT', 'Offline-first'],
                },
                {
                    role: 'Senior Software Engineer (Contrato)', company: 'VIC · Vessel Inspection', location: 'Remoto · Marítimo / Oil & Gas · Por horas', period: 'Ene 2023 — Jul 2025', accent: 'ai',
                    bullets: [
                        'Construí y contenericé servicios backend con NestJS y Docker, con pipelines CI/CD en GitLab CI, GitHub Actions y AWS CodePipeline.',
                        'Auditoría de 4 stacks: detecté 3 fugas de memoria y cuellos de botella de concurrencia procesando nubes de hasta 1,2 M de puntos; un proceso secuencial bajó de 12–14 h a 5 h y la navegación de datos de ~1 s a 15–20 ms.',
                        'Motores de estabilización de video de alto rendimiento con optical flow e interpolación matricial (Python, NumPy, SciPy, OpenCV).',
                        'Estimación global de movimiento con FlowNet (arquitecturas profundas destiladas), combinando matemática clásica con machine learning.',
                        'Pipelines de series de tiempo para detectar ciclos y puntos de inflexión en datos de sensores industriales (Polars, SciPy), parametrizables por CLI.',
                    ],
                    tags: ['NestJS', 'Docker', 'Python', 'OpenCV', 'PyTorch', 'Rust'],
                },
                {
                    role: 'Especialista de Soporte IT', company: 'RenéDessés de Venezuela', location: 'Caracas, Venezuela · Tiempo completo', period: 'Ene — Sep 2021', accent: 'api',
                    bullets: [
                        'Mantuve equipos, software y servidores Apache/Linux.',
                        'Instalé y administré redes empresariales, incluyendo infraestructura Cisco.',
                    ],
                    tags: ['Linux', 'Apache', 'Cisco'],
                },
            ],
        },
        education: {
            title: 'Formación & Certificaciones',
            subtitle: 'Título universitario cursado en paralelo a la experiencia profesional.',
            degreesTitle: 'Educación',
            degrees: [
                { title: 'Licenciatura en Ciencias de la Computación (B.Sc.)', school: 'LUZ-IUTA · Universidad del Zulia', period: 'Graduación Abr 2025', note: 'Tesis 20/20 · Mención Publicación' },
                { title: 'TSU en Informática', school: 'LUZ-IUTA · Universidad del Zulia', period: '2018 — 2021', note: '' },
            ],
            certsTitle: 'Certificaciones',
            certs: [
                'Introducción a la IA Generativa — Duke University / Coursera (2025)',
                'Curso de Python: NumPy y Pandas para Análisis de Datos — Platzi (2024)',
                'Curso de Optimización Web — Platzi (2024)',
                'Curso de Programación Orientada a Objetos con C++ — Platzi (2024)',
                'Prueba Técnica: Patrones de Diseño con JavaScript — Platzi (2024)',
                'Python: De Cero a Experto — Platzi (2024)',
                'Curso de Asincronismo con JavaScript — Platzi (2024)',
                'Curso de Clean Code y Buenas Prácticas con JavaScript — Platzi (2024)',
                'Curso de Backend con Node.js: Autenticación con Passport.js y JWT — Platzi (2024)',
                'Introducción a Ciberseguridad: Prevención de Ataques Informáticos — Platzi (2024)',
                'Curso de Python: Comprehensions, Funciones y Manejo de Errores — Platzi (2024)',
                'Curso de Visualización de Datos con Matplotlib y Seaborn — Platzi (2024)',
                'Curso Profesional de Vue.js 2 — Platzi (2024)',
                'Curso de TypeScript: Tipos Avanzados y Funciones — Platzi (2024)',
                'Curso de Fundamentos de TypeScript — Platzi (2024)',
                'Curso de TypeScript: Programación Orientada a Objetos y Asincronismo — Platzi (2023)',
                'Curso de Server Side Rendering con Nuxt 2 — Platzi (2023)',
                'Curso de Rust: Fundamentos, Variables, Ciclos y Funciones — Platzi (2023)',
            ],
            langTitle: 'Idiomas',
            languages: 'Español (nativo) · Inglés B2 profesional',
        },
        specialties: {
            title: '¿En qué se especializa Daniel Silva?',
            subtitle: 'Cuatro frentes, un mismo estándar de ingeniería.',
            cv: {
                title: 'Visión Industrial & OCR',
                desc: 'Estabilización de video con deep learning y optical flow (tesis de grado), OCR industrial para lectura de paneles en planta y extracción de documentos con pipelines de doble motor.',
            },
            ai: {
                title: 'Tiempo Real & IA Aplicada',
                desc: 'Agentes de voz de IA sobre Twilio ConversationRelay (Python), asistentes de voz conversacionales (Rust + Python), transcripción y síntesis en streaming, WebSockets full-duplex y detección de eventos sobre datos de sensores.',
            },
            web: {
                title: 'Backend, Tiempo Real & Plataformas',
                desc: 'Productos completos con Vue 3 y Nuxt 3: e-commerce con panel de administración, plataformas industriales con visualización 2D/3D y despliegues en AWS, Vercel y edge.',
            },
            api: {
                title: 'Backend, APIs & Datos',
                desc: 'Microservicios con FastAPI y gRPC, pipelines de datos con Polars/pandas, sincronización offline-first, Redis y APIs públicas consumidas por terceros.',
            },
            oss: {
                title: 'Open Source',
                desc: 'Ocho sistemas públicos con CI en verde: aislamiento multi-tenant, compiladores deterministas, offline-first, evidencia georreferenciada, seguridad de metadatos y agentes de voz sobre Twilio ConversationRelay.',
            },
        },
        projects: {
            title: '¿Qué proyectos ha construido Daniel Silva?',
            subtitle: 'Selección curada de mi trabajo en GitHub.',
            all: 'Todos',
            loading: 'Cargando innovación...',
            fallback: 'Explora el código fuente y la arquitectura de este proyecto directamente en GitHub.',
            viewRepo: 'Ver repositorio',
            detail: 'Ver detalle',
        },
        detail: {
            whatThis: 'Qué es',
            stack: 'Stack',
            language: 'Lenguaje',
            runtime: 'Framework / runtime',
            libs: 'Librerías notables',
            structure: 'Cómo está organizado',
            howItFits: 'Cómo encaja todo',
            practice: 'Qué hace en la práctica',
            components: 'Componentes principales',
            run: 'Cómo ejecutarlo',
            requirements: 'Requisitos',
            oneLiner: 'En una frase',
            ask: 'Prueba a preguntar',
            pending: 'El desglose completo de este proyecto está en preparación. Mientras tanto, aquí va el resumen y el enlace al repositorio.',
            close: 'Cerrar',
        },
        stack: {
            title: '¿Con qué tecnologías trabaja Daniel Silva?',
            subtitle: 'Herramientas que uso a diario.',
        },
        contact: {
            title: '¿Contratando un ingeniero backend y de tiempo real?',
            subtitle: 'Respondo en menos de 24 horas. Con gusto hago una prueba técnica o recorro cualquiera de estos sistemas en una llamada.',
            titleFreelance: '¿Tienes un sistema que arreglar o construir?',
            subtitleFreelance: 'Respondo en menos de 24 horas. Primera llamada de 30 minutos sin costo para revisar tu caso.',
            whatsapp: 'WhatsApp',
            email: 'Correo',
        },
        form: {
            title: 'Cuéntame qué necesitas',
            subtitle: 'Responde en menos de 24 horas. Si prefieres, escríbeme directo por WhatsApp.',
            name: 'Nombre',
            namePh: 'Tu nombre',
            email: 'Correo',
            emailPh: 'tucorreo@empresa.com',
            company: 'Empresa (opcional)',
            companyPh: 'Nombre de tu empresa',
            service: 'Qué necesitas',
            servicePh: 'Elige una opción',
            other: 'Otra cosa / todavía no lo sé',
            budget: 'Presupuesto (opcional)',
            budgetPh: 'Prefiero conversarlo',
            budgets: ['Menos de $1.000', '$1.000 – $3.000', '$3.000 – $10.000', 'Más de $10.000', 'Retainer mensual'],
            message: 'Cuéntame del proyecto',
            messagePh: 'Qué sistema tienes o quieres construir, en qué estado está y para cuándo lo necesitas.',
            send: 'Enviar solicitud',
            sending: 'Enviando…',
            sent: '¡Listo! Recibí tu mensaje y te respondo en menos de 24 horas.',
            error: 'No se pudo enviar. Escríbeme directo a dsrglrm@gmail.com o por WhatsApp.',
            required: 'Este campo es obligatorio',
            invalidEmail: 'Escribe un correo válido',
            tooShort: 'Cuéntame un poco más (mínimo 20 caracteres)',
            whatsapp: 'Prefiero WhatsApp',
            privacy: 'Tus datos solo se usan para responderte. Nada de listas de correo.',
        },
        footer: 'Diseñado y construido por Daniel Silva',
    },
    en: {
        nav: { home: 'Profile', freelance: 'Freelance services', flagship: 'Case study', impact: 'Impact', systems: 'Systems', experience: 'Experience', services: 'Services', catalog: 'Online catalog', specialties: 'Specialties', projects: 'Projects', education: 'Education', stack: 'Stack', contact: 'Contact' },
        labels: {
            primaryNav: 'Primary',
            projectFilters: 'Filter projects',
            metrics: 'Metrics',
            stack: 'Stack',
            tech: 'Technologies',
            trackRecord: 'Track record',
            avatarAlt: 'Daniel Silva, software engineer',
        },
        faq: {
            title: 'Frequently asked questions',
            subtitle: 'What clients usually ask before hiring.',
        },
        about: {
            title: 'About',
            subtitle: 'Real-time systems engineering applied to real operations.',
            paragraphs: [
                'I am a software and systems engineer with five years shipping industrial software to production. I worked as Lead Performance & Systems Engineer at Ea2technology (Canada, remote) from July 2021 to September 2026 and, in parallel, earned my B.Sc. in Computer Science at the University of Zulia (LUZ), graduating in April 2025 with a 20/20 thesis and a Publication Mention. Before that I maintained Apache/Linux servers and Cisco networks at RenéDessés.',
                'Since 2021 I have founded and architected DropAudio CCS, a production e-commerce platform on Nuxt 3 and Supabase: the team handles daily sales and deliveries while I own product, architecture and infrastructure. Today I am available for full-time remote roles and take on audits and custom systems through the services page.',
            ],
        },
        hero: {
            role: 'Senior Backend & Real-Time Systems Engineer · TypeScript/Node · Python · Rust',
            h1Role: 'Senior Backend & Real-Time Systems Engineer',
            available: 'Available now for full-time remote roles',
            availableFreelance: 'Available for freelance projects',
            wordsPrefix: 'I build',
            words: ['Real-Time Systems', 'Industrial IoT', 'Offline-First Architecture', 'Applied AI'],
            tagline: 'I design and ship the software industrial operations depend on: real-time telemetry, networked hardware control, and systems that keep working when the network does not. Five years, four production systems, ~3,000 commits.',
            ctaProjects: 'See the systems',
            ctaContact: "Let's talk",
            ctaCV: 'View Resume',
            cvTitle: 'My Resume',
            cvDownload: 'Download PDF',
            cvClose: 'Close',
            cvFallback: "If the viewer doesn't load, download the PDF directly.",
            cvProfile: 'Profile',
            cvFullStack: 'Full Stack',
            cvBackend: 'Backend & AI',
            scroll: 'Scroll to explore',
        },
        stats: {
            years: 'Years shipping to production',
            systems: 'Systems in production',
            commits: 'Commits over 5 years',
            remote: 'Remote · LATAM ⇄ NA/EU',
        },
        impact: {
            title: 'Why hire Daniel Silva?',
            subtitle: 'Measurable results in production systems, not demos.',
            items: [
                { icon: 'fa-solid fa-gauge-high', metric: '1–10 ms', label: 'Real-time latency', desc: 'Replaced HTTP polling with a full-duplex WebSocket architecture: from 200–500 ms down to 1–10 ms and up to −95% bandwidth.' },
                { icon: 'fa-solid fa-industry', metric: '5 yrs', label: 'Running unattended', desc: 'A networked industrial hardware-control system, designed and maintained as principal author, in real field use with no technical support on site.' },
                { icon: 'fa-solid fa-plug-circle-xmark', metric: '100%', label: 'Offline operation', desc: 'Offline-first ecosystem with bidirectional cloud↔local sync: the plant works with no internet and reconciles when it returns.' },
                { icon: 'fa-solid fa-rocket', metric: '0 → prod', label: 'End-to-end product', desc: 'Founded and architect DropAudio CCS, a live e-commerce platform: Nuxt 3 + Supabase/PostgreSQL, multi-currency checkout and 275 verified reviews as of December 2026 (52 Marketplace · 84 Google · 139 web).' },
            ],
        },
        systems: {
            title: 'Systems in production',
            subtitle: 'Four systems built in parallel over five years. Client work under confidentiality: I describe architecture and decisions, never business data.',
            note: 'Private repositories (client code / NDA). I can walk through architecture, decisions and trade-offs on a call.',
            items: [
                {
                    name: 'Industrial IoT hardware control',
                    period: '2022 — 2026 · 5 years',
                    role: 'Principal author and architect',
                    pitch: 'Desktop application for coordinated control of networked industrial hardware, built to run with no technical support present in the field.',
                    metrics: ['Principal author', '5 years in real use', 'Versioned installer'],
                    bullets: [
                        'Zero manual setup by the operator and recovery from network drops: built to run unattended.',
                        'Explicit timeouts at every network boundary so a disconnected machine never freezes the UI.',
                        'Smooth, interactive visualization of live data embedded in the desktop app.',
                        'Refactored from monolith to modular library without stopping delivery, with automated tests and a versioned installer.',
                    ],
                    stack: ['Python', 'PyQt5', 'OpenCV', 'Socket.IO', 'matplotlib', 'pytest', 'PyInstaller'],
                },
                {
                    name: 'Industrial web platform',
                    period: '2022 — 2026 · 4 years',
                    role: 'Created the repository · integration lead',
                    pitch: 'Full inspection and analytics platform for industrial assets: from the initial repository "chassis" to a product in production, integrating the work of a ~14-person team.',
                    metrics: ['~2,000 commits', '~14 contributors integrated', '11+ integration branches'],
                    bullets: [
                        'Owned the entire stack: Nuxt/Vue frontend, Express/TypeScript backend, Sequelize/MySQL data layer and AWS deployment.',
                        'Crack-analytics engine and 2D/3D visualization (Highcharts, D3, Three.js) over industrial asset geometry.',
                        'Real-time voice chatbot: WebSocket, audio capture and synthesis, speaker detection and live mode with auto-recovery.',
                        'Owned the feature→production cycle: continuous versioning, query performance testing, build and deploy.',
                    ],
                    stack: ['Nuxt/Vue', 'TypeScript', 'Express', 'MySQL', 'Three.js', 'WebSockets', 'AWS'],
                },
                {
                    name: 'Offline-first ecosystem',
                    period: '2023 — 2026 · 3 years',
                    role: 'Principal author since day one',
                    pitch: 'Desktop client that runs 100% offline on plant floors and syncs bidirectionally with the cloud whenever connectivity returns.',
                    metrics: ['~250 commits', '~845 files', 'Self-contained installers'],
                    bullets: [
                        'Cloud↔local sync with per-endpoint state, connectivity detection and retries: zero lost work in the field.',
                        'Python orchestrator that brings up a portable database, Node/TypeScript services and the API, all packaged in an installer that resolves its own dependencies.',
                        'Custom AI audio transcription and synthesis pipeline (FastAPI/Uvicorn) integrated into the product.',
                        'CI/CD with GitHub Actions, tests with configuration isolation and database connection pooling.',
                    ],
                    stack: ['Python', 'FastAPI', 'Node/TS', 'MariaDB', 'S3', 'GitHub Actions', 'PyInstaller'],
                },
                {
                    name: 'Industrial time-series analysis',
                    period: '2024 — 2026 · 2 years',
                    role: 'Principal author',
                    pitch: 'Tool that automatically detects thermal cycles and key gradient points in sensor series, replacing manual spreadsheet analysis.',
                    metrics: ['CLI-parameterized pipeline', 'JSON · Excel · PNG outputs', 'Rust port exploration'],
                    bullets: [
                        'Peak and valley detection with SciPy over a smoothed signal, plus interpolation of faulty readings so detection never breaks.',
                        'Polars-based processing, with the pipeline adapted to two source-format changes without a rewrite.',
                        'Engineering-ready outputs: structured JSON per cycle, an Excel table and an annotated plot.',
                        'Documented Rust rewrite exploration (calamine + polars), archived as reference.',
                    ],
                    stack: ['Python', 'Polars', 'NumPy', 'SciPy', 'matplotlib', 'Rust'],
                },
            ],
        },
        services: {
            title: 'Work with me',
            subtitle: 'An audit, a custom system or fractional engineering: three ways to fix the underlying problem, with a SEO/GEO/AEO landing page as an entry add-on. Clear scope and price from the first call.',
            rate: 'Hourly: $35–65 USD depending on the work · Fixed-scope quotes available · Paid by international transfer or stablecoins',
            from: 'From',
            cta: 'Request a proposal',
            items: [
                {
                    icon: 'fa-solid fa-magnifying-glass-chart',
                    name: 'Performance & architecture audit',
                    price: '$800 – $2,500 USD',
                    meta: '1 – 3 weeks, depending on system size',
                    desc: 'I review your system and tell you exactly what is slowing it down and in what order to fix it.',
                    points: ['Latency, memory-leak and concurrency diagnosis', 'Map of single points of failure', 'Refactor roadmap prioritized by impact/cost', 'Handover session with your team'],
                    featured: false,
                },
                {
                    icon: 'fa-solid fa-cubes',
                    name: 'Custom system, zero to production',
                    price: '$3,000+ USD',
                    meta: 'Per project · 3 – 12 weeks, depending on scope',
                    desc: 'I design, build and deliver the whole system: hardware integration, real-time, offline-first, installers and tests.',
                    points: ['Architecture and working prototype in the first 2 weeks', 'Test suite and technical documentation', 'Packaging and deployment (desktop or web)', 'Full code handover: no lock-in to me'],
                    featured: true,
                },
                {
                    icon: 'fa-solid fa-handshake-angle',
                    name: 'Fractional systems engineer',
                    price: '$1,800 – $3,500 USD/mo',
                    meta: '10 to 20 h/week · 2-month minimum',
                    desc: 'I take ongoing ownership of one of your systems: features, releases and architectural health.',
                    points: ['Real ownership, not scattered tickets', 'Weekly demo and written report', 'Overlapping hours with the Americas', 'Scalable to full-time'],
                    featured: false,
                },
                {
                    icon: 'fa-solid fa-magnifying-glass',
                    name: 'Landing page and SEO, GEO & AEO',
                    price: '$300+ USD',
                    meta: 'Entry add-on · 1 – 2 weeks',
                    desc: 'A fast, bilingual page that Google finds, AI assistants cite and that turns visits into leads.',
                    points: ['Custom landing page, fast and mobile-first', 'Technical SEO: metadata, sitemap and Core Web Vitals', 'AEO: FAQs and structured data to show up in answers', 'GEO: content and llms.txt ready for ChatGPT, Gemini and Perplexity to cite you'],
                    featured: false,
                },
            ],
            howTitle: 'How I work',
            how: ['Async by default, with one fixed weekly call.', 'I deliver software that runs, not slides.', 'Everything I build ships with tests and documentation.', 'If scope changes, it gets quoted before, not after.'],
        },
        catalogPromo: {
            eyebrow: 'Interactive demo',
            title: 'Looking for an online catalog for your business?',
            desc: 'Try a complete demo with search, cart, orders and an admin panel — it runs in your browser. I can set it up from $30/month or as a custom system.',
            cta: 'Try the catalog demo',
        },
        experience: {
            title: 'Where has Daniel Silva worked?',
            subtitle: 'Five years shipping software to production for industrial clients in Canada and the maritime/oil sector. Consulting contracts ran part-time, in parallel with my main role.',
            present: 'Present',
            items: [
                {
                    role: 'Lead Performance & Systems Engineer', company: 'Ea2technology', location: 'Canada · Remote · Full-time', period: 'Jul 2021 — Sep 2026', accent: 'cv',
                    bullets: [
                        'Designed and deployed an industrial Digital Twin telemetry system for real-time structural monitoring, processing high-frequency sensor data to anticipate critical failures.',
                        'Designed a low-latency, full-duplex WebSocket architecture that replaced HTTP polling: from 200–500 ms to 1–10 ms and up to −95% bandwidth.',
                        'Built a desktop application for coordinated remote control of industrial IoT hardware across networked machines, designed for zero-supervision operation under unreliable networks.',
                        'Built an offline-first ecosystem with bidirectional sync, enabling 100%-offline operation and automatic reconciliation once connectivity is restored.',
                        'Integrated an AI-based audio transcription and synthesis pipeline into the platform.',
                        'Led the migration of legacy monoliths to cloud-native microservices on AWS, optimizing compute-intensive pipelines with C++ and Rust.',
                    ],
                    tags: ['Rust', 'C++', 'AWS', 'WebSockets', 'IoT', 'Offline-first'],
                },
                {
                    role: 'Senior Software Engineer (Contract)', company: 'VIC · Vessel Inspection', location: 'Remote · Maritime / Oil & Gas · Part-time', period: 'Jan 2023 — Jul 2025', accent: 'ai',
                    bullets: [
                        'Built and containerized backend services with NestJS and Docker, with CI/CD pipelines on GitLab CI, GitHub Actions and AWS CodePipeline.',
                        'Audited 4 stacks and found 3 memory leaks and concurrency bottlenecks in point-cloud processing (up to 1.2M points): a sequential job went from 12–14 h to 5 h and data navigation from ~1 s to 15–20 ms.',
                        'High-performance video stabilization engines with optical flow and matrix interpolation (Python, NumPy, SciPy, OpenCV).',
                        'Global motion estimation with FlowNet (distilled deep architectures), combining classical math with machine learning.',
                        'Time-series pipelines that detect cycles and inflection points in industrial sensor data (Polars, SciPy), configurable via CLI.',
                    ],
                    tags: ['NestJS', 'Docker', 'Python', 'OpenCV', 'PyTorch', 'Rust'],
                },
                {
                    role: 'IT Support Specialist', company: 'RenéDessés de Venezuela', location: 'Caracas, Venezuela · Full-time', period: 'Jan — Sep 2021', accent: 'api',
                    bullets: [
                        'Maintained equipment, software and Apache/Linux servers.',
                        'Installed and administered enterprise networks, including Cisco infrastructure.',
                    ],
                    tags: ['Linux', 'Apache', 'Cisco'],
                },
            ],
        },
        education: {
            title: 'Education & Certifications',
            subtitle: 'University degree completed in parallel with professional experience.',
            degreesTitle: 'Education',
            degrees: [
                { title: 'Bachelor\'s Degree in Computer Science', school: 'LUZ-IUTA · University of Zulia', period: 'Graduated Apr 2025', note: 'Thesis 20/20 · Publication Mention' },
                { title: 'Associate Degree (TSU) in IT', school: 'LUZ-IUTA · University of Zulia', period: '2018 — 2021', note: '' },
            ],
            certsTitle: 'Certifications',
            certs: [
                'Introduction to Generative AI — Duke University / Coursera (2025)',
                'Python: NumPy and Pandas for Data Analysis — Platzi (2024)',
                'Web Optimization — Platzi (2024)',
                'Object-Oriented Programming with C++ — Platzi (2024)',
                'Technical Test: Design Patterns with JavaScript — Platzi (2024)',
                'Python: From Zero to Expert — Platzi (2024)',
                'Asynchronism with JavaScript — Platzi (2024)',
                'Clean Code and Best Practices with JavaScript — Platzi (2024)',
                'Backend with Node.js: Authentication with Passport.js and JWT — Platzi (2024)',
                'Introduction to Cybersecurity: Preventing Cyberattacks — Platzi (2024)',
                'Python: Comprehensions, Functions and Error Handling — Platzi (2024)',
                'Data Visualization with Matplotlib and Seaborn — Platzi (2024)',
                'Professional Vue.js 2 — Platzi (2024)',
                'TypeScript: Advanced Types and Functions — Platzi (2024)',
                'TypeScript Fundamentals — Platzi (2024)',
                'TypeScript: Object-Oriented Programming and Asynchronism — Platzi (2023)',
                'Server Side Rendering with Nuxt 2 — Platzi (2023)',
                'Rust: Fundamentals, Variables, Loops and Functions — Platzi (2023)',
            ],
            langTitle: 'Languages',
            languages: 'Spanish (native) · English B2 professional',
        },
        specialties: {
            title: 'What does Daniel Silva specialize in?',
            subtitle: 'Four fronts, one engineering standard.',
            cv: {
                title: 'Industrial Vision & OCR',
                desc: 'Video stabilization with deep learning and optical flow (undergraduate thesis), industrial OCR for reading plant panels, and document extraction with dual-engine pipelines.',
            },
            ai: {
                title: 'Real-Time & Applied AI',
                desc: 'AI voice agents on Twilio ConversationRelay (Python), conversational voice assistants (Rust + Python), streaming transcription and synthesis, full-duplex WebSockets and event detection over sensor data.',
            },
            web: {
                title: 'Backend, Real-Time & Platforms',
                desc: 'Complete products with Vue 3 and Nuxt 3: e-commerce with admin panel, industrial platforms with 2D/3D visualization, and deployments on AWS, Vercel and the edge.',
            },
            api: {
                title: 'Backend, APIs & Data',
                desc: 'Microservices with FastAPI and gRPC, data pipelines with Polars/pandas, offline-first synchronization, Redis and public APIs consumed by third parties.',
            },
            oss: {
                title: 'Open Source',
                desc: 'Eight public systems with passing CI: multi-tenant isolation, deterministic compilers, offline-first, georeferenced evidence, metadata security and voice agents on Twilio ConversationRelay.',
            },
        },
        projects: {
            title: 'What has Daniel Silva built?',
            subtitle: 'A curated selection of my work on GitHub.',
            all: 'All',
            loading: 'Loading innovation...',
            fallback: 'Explore the source code and architecture of this project directly on GitHub.',
            viewRepo: 'View repository',
            detail: 'View detail',
        },
        detail: {
            whatThis: 'What this is',
            stack: 'Stack',
            language: 'Language',
            runtime: 'Framework / runtime',
            libs: 'Notable libraries',
            structure: "How it's organized",
            howItFits: 'How it fits together',
            practice: 'What it does in practice',
            components: 'Main components',
            run: 'How to run it',
            requirements: 'Requirements',
            oneLiner: 'In one sentence',
            ask: 'Try asking',
            pending: "A full breakdown of this project is in progress. Meanwhile, here is the summary and a link to the repository.",
            close: 'Close',
        },
        stack: {
            title: 'Which technologies does Daniel Silva work with?',
            subtitle: 'Tools I use every day.',
        },
        contact: {
            title: 'Hiring a backend and real-time engineer?',
            subtitle: "I reply within 24 hours. Happy to do a technical screen or walk you through any of these systems on a call.",
            titleFreelance: 'Got a system to fix or build?',
            subtitleFreelance: 'I reply within 24 hours. First 30-minute call is free to review your case.',
            whatsapp: 'WhatsApp',
            email: 'Email',
        },
        form: {
            title: 'Tell me what you need',
            subtitle: 'I reply within 24 hours. If you prefer, message me directly on WhatsApp.',
            name: 'Name',
            namePh: 'Your name',
            email: 'Email',
            emailPh: 'you@company.com',
            company: 'Company (optional)',
            companyPh: 'Your company name',
            service: 'What you need',
            servicePh: 'Pick an option',
            other: 'Something else / not sure yet',
            budget: 'Budget (optional)',
            budgetPh: "I'd rather discuss it",
            budgets: ['Under $1,000', '$1,000 – $3,000', '$3,000 – $10,000', 'Over $10,000', 'Monthly retainer'],
            message: 'Tell me about the project',
            messagePh: 'What system you have or want to build, where it stands and when you need it.',
            send: 'Send request',
            sending: 'Sending…',
            sent: 'Got it! Your message reached me and I reply within 24 hours.',
            error: "Couldn't send. Email me at dsrglrm@gmail.com or reach out on WhatsApp.",
            required: 'This field is required',
            invalidEmail: 'Enter a valid email',
            tooShort: 'Tell me a bit more (20 characters minimum)',
            whatsapp: 'I prefer WhatsApp',
            privacy: 'Your details are only used to reply to you. No mailing lists.',
        },
        footer: 'Designed and built by Daniel Silva',
    },
} as const

export function useI18n() {
    const lang = inject(LANG_KEY, fallbackLang)
    const t = computed(() => messages[lang.value])
    return { lang, t }
}
